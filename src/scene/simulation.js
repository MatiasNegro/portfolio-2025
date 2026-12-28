import { PATHS, SERVICE_SLOTS, WALK, WORKER_SLOTS, pointAt, reversed } from './layout.js';
import { createBroker, laneOffset } from './broker.js';
import { createLine } from './line.js';

/**
 * Simulazione a eventi del sistema, senza nulla di grafico: bilanciamento sul
 * meno carico, autoscaling, ripristino delle istanze cadute, coda che assorbe
 * i picchi. Le letture della linea passano da Kafka all'analisi.
 *
 * Un'anomalia ha conseguenze: la pressa si scalda, rovina un pezzo e la linea
 * si ferma. Riparte solo quando l'analisi se n'è accorta, l'ERP ha aperto
 * l'intervento, l'app ha avvisato il tecnico e il tecnico ha riparato.
 */
const SPEED = 4.2; // unità al secondo
const SERVICE_TIME = 0.55;
const WORKER_TIME = 0.42;
const PER_INSTANCE = 1.3; // richieste/s che l'autoscaler affida a un'istanza
const HEAL_AFTER = 3.5;
const telemetryRate = (t) => 2.5 + 1.9 * Math.sin(t * 0.45); // a ondate
const IDLE_RATE = 1.2; // letture/s a linea ferma
const PREFETCH = 3; // messaggi che un worker prende in carico insieme
const WALK_SPEED = 2.2;
const REPAIR_TIME = 2.2;
const THINK_TIME = 1.4; // quanto l'LLM elabora una richiesta
const EPILOGUE = 7; // secondi in cui l'esito dell'intervento resta visibile
const WINDOW = 3; // secondi su cui si misurano le frequenze
const TOLERANCE = 8; // °C oltre la temperatura abituale: è un'anomalia
export const SAMPLES = 10; // letture mostrate dal cruscotto
export const MIN_RATE = 1;
export const MAX_RATE = 8;

const instance = (up) => ({ state: up ? 'up' : 'off', level: 0, queue: 0, work: 0, timer: 0 });

const ENTER = 0.3; // tratto in cui un messaggio esce da un nodo o ci entra
const MERGE = 0.6; // tratto in cui si sposta dalla corsia di Kafka al centro
const ROAD = 0.24;
const TROUGH = 0.32; // il fondo di Kafka è un po' più alto

/** Dove si trova un messaggio e quanto è grande: { x, y, z, size }. */
export function placeOf({ path, d, from = 0, to = 0 }) {
  if (d < 0) return null; // deve ancora partire
  const left = path.length - d;
  const near = (gap) => Math.max(1 - gap / MERGE, 0);
  const [x, z] = pointAt(path, d);
  const high = Math.max(path.open[0] ? near(d) : 0, path.open[1] ? near(left) : 0);
  return {
    x: x + from * near(d) + to * near(left),
    y: ROAD + (TROUGH - ROAD) * high,
    z,
    size: Math.min(path.open[0] ? 1 : d / ENTER, path.open[1] ? 1 : left / ENTER, 1),
  };
}

export function createSimulation() {
  const sim = {
    rate: 3,
    packets: [],
    services: SERVICE_SLOTS.map((_, i) => instance(i < 3)),
    workers: WORKER_SLOTS.map(() => ({ ...instance(true), items: [], pull: 0 })),
    waiting: 0, // richieste ferme al gateway perché nessuna istanza risponde
    broker: createBroker(), // messaggi { value } oppure { stock }
    samples: [], // ultime letture arrivate all'analisi: { value, alert }
    erp: { records: 0, jobs: 0, stock: 16 },
    incident: null, // { stop, detected, job, notified, repaired }: quando è successo cosa
    technician: { d: 0, state: 'idle' }, // idle | going | repairing | back
    pulse: { sql: 0, gateway: 0, orders: 0, stock: 0 }, // lampi di attività, 1 → 0
    thinking: 0,
  };
  sim.line = createLine({
    onStop: () => {
      if (sim.incident) sim.incident.stop = time;
    },
    // Ogni pallet a scaffale (o spedito) diventa un messaggio, come le letture
    onStored: (stock) => send(PATHS.telemetry, () => sim.broker.push({ stock }), 'telemetry'),
  });
  let time = 0;
  let nextRequest = 0;
  let nextTelemetry = 0;
  let served = 0;
  let stored = 0;
  let wanted = 3;
  let usual = 60; // temperatura abituale, appresa dalle letture
  const events = { web: [], mobile: [], sql: [], llm: 0 };

  const mark = (id) => events[id].push(time);
  const perSecond = (id) => {
    while (events[id][0] < time - WINDOW) events[id].shift();
    return events[id].length / Math.min(WINDOW, time || 1);
  };

  /** `extra`: `d` di partenza, e scostamento laterale `from` / `to` ai due capi. */
  const send = (path, onArrive, kind = 'request', extra) => sim.packets.push({ path, d: 0, onArrive, kind, ...extra });
  const inFlight = (path) => sim.packets.reduce((n, p) => n + (p.path === path ? 1 : 0), 0);
  const load = (i) => sim.services[i].queue + inFlight(PATHS.toService[i]);

  /* ---------- Richieste ---------- */
  const route = () => {
    sim.pulse.gateway = 1;
    const up = sim.services.map((s, i) => i).filter((i) => sim.services[i].state === 'up');
    if (!up.length) {
      sim.waiting += 1;
      return;
    }
    const i = up.reduce((best, j) => (load(j) < load(best) ? j : best));
    send(PATHS.toService[i], () => {
      if (sim.services[i].state === 'up') sim.services[i].queue += 1;
      else send(reversed(PATHS.toService[i]), route); // istanza caduta: si torna al gateway
    });
  };

  const store = () => {
    mark('sql');
    sim.pulse.sql = 1;
    stored += 1;
    if (stored % 3) return;
    send(PATHS.toErp, () => {
      sim.erp.records += 1;
      sim.pulse.orders = 1;
    });
  };

  const finish = (i) => {
    served += 1;
    if (served % 5) {
      send(PATHS.toSql[i], store);
      return;
    }
    send(PATHS.toLlm[i], () => {
      sim.thinking = THINK_TIME;
    });
  };

  /* ---------- Letture dalle macchine ---------- */
  const kindOf = ({ value = 0 }) => (value > 60 + TOLERANCE + 4 ? 'alert' : 'telemetry');
  sim.kindOf = kindOf;

  const read = () => {
    const message = { value: sim.line.temp + (Math.random() - 0.5) * 3 };
    send(PATHS.telemetry, () => sim.broker.push(message), kindOf(message), { message });
  };

  const analyse = ({ value }) => {
    // Il riferimento impara solo dalle letture buone: non si abitua mai al guasto
    const alert = value > usual + TOLERANCE;
    if (!alert) usual += (value - usual) * 0.1;
    sim.samples = [...sim.samples, { value, alert }].slice(-SAMPLES);
    // Un solo intervento per volta, anche se le letture fuori scala sono tante
    if (!alert || !sim.incident || sim.incident.detected) return;
    sim.incident.detected = time;
    send(PATHS.analyticsToErp, openJob, 'alert');
  };

  const openJob = () => {
    sim.incident.job = time;
    sim.erp.jobs += 1;
    send(
      PATHS.erpToGateway,
      () =>
        send(
          reversed(PATHS.mobile),
          () => {
            sim.incident.notified = time;
            sim.technician.state = 'going';
          },
          'alert'
        ),
      'alert'
    );
  };

  const deliver = (message) => {
    mark('sql');
    sim.pulse.sql = 1;
    if (message.stock === undefined) {
      send(PATHS.toAnalytics, () => analyse(message), kindOf(message));
      return;
    }
    send(PATHS.toErp, () => {
      sim.erp.stock += message.stock;
      sim.pulse.stock = 1;
    });
  };

  const stepTechnician = (dt) => {
    const p = sim.technician;
    if (p.state === 'going') {
      p.d = Math.min(p.d + WALK_SPEED * dt, WALK.length);
      // Aspetta che la linea sia davvero ferma prima di metterci le mani
      if (p.d === WALK.length && sim.line.status === 'stopped') {
        p.state = 'repairing';
        p.timer = REPAIR_TIME;
      }
    } else if (p.state === 'repairing') {
      p.timer -= dt;
      if (p.timer > 0) return;
      sim.line.restart();
      sim.incident.repaired = time;
      p.state = 'back';
    } else if (p.state === 'back') {
      p.d = Math.max(p.d - WALK_SPEED * dt, 0);
      if (!p.d) p.state = 'idle';
    }
    if (sim.incident?.repaired && time - sim.incident.repaired > EPILOGUE && p.state === 'idle') sim.incident = null;
  };

  /* ---------- Istanze ---------- */
  const work = (node, dt, duration, done) => {
    if (node.state !== 'up' || !node.queue) return;
    node.work += dt;
    if (node.work < duration) return;
    node.work = 0;
    node.queue -= 1;
    done();
  };

  const lifecycle = (node, dt) => {
    if (node.state === 'down') {
      node.timer -= dt;
      if (node.timer <= 0) node.state = 'starting';
    }
    const goal = node.state === 'up' || node.state === 'starting' ? 1 : node.state === 'down' ? 0.18 : 0;
    node.level += (goal - node.level) * Math.min(1, dt * 5);
    if (node.state === 'starting' && node.level > 0.97) node.state = 'up';
  };

  /** Messaggio non confermato: rifà la strada al contrario e torna in Kafka. */
  const giveBack = (worker, message, place = 0) =>
    send(reversed(PATHS.toWorker[worker]), () => sim.broker.requeue(message), kindOf(message), {
      d: -place * 0.5,
      to: laneOffset(message),
      message,
    });

  sim.kill = (node) => {
    if (node.state !== 'up') return false;
    node.state = 'down';
    node.timer = HEAL_AFTER;
    node.work = 0;
    if (node.items) {
      node.items.forEach((message, i) => giveBack(sim.workers.indexOf(node), message, i));
      node.items = [];
    } else for (let n = node.queue; n > 0; n -= 1) route();
    node.queue = 0;
    return true;
  };

  /** Spegne l'istanza più carica: è il caso più istruttivo. */
  sim.killBusiest = () => {
    const up = sim.services.filter((s) => s.state === 'up');
    if (up.length) sim.kill(up.reduce((a, b) => (b.queue > a.queue ? b : a)));
  };

  /** La pressa comincia a surriscaldarsi. Un guasto per volta. */
  sim.triggerAnomaly = () => {
    if (sim.incident) return;
    sim.incident = { start: time };
    sim.line.fault = true;
  };

  /* ---------- Un passo ---------- */
  sim.step = (dt) => {
    time += dt;
    Object.keys(sim.pulse).forEach((k) => (sim.pulse[k] = Math.max(0, sim.pulse[k] - dt * 2.5)));
    sim.line.step(dt);
    stepTechnician(dt);
    if (sim.thinking > 0) {
      sim.thinking -= dt;
      if (sim.thinking <= 0) {
        events.llm += 1;
        send(PATHS.llmToSql, store);
      }
    }

    nextRequest -= dt;
    if (nextRequest <= 0) {
      nextRequest += 1 / sim.rate;
      const client = Math.random() < 0.6 ? 'web' : 'mobile';
      mark(client);
      send(PATHS[client], route);
    }
    nextTelemetry -= dt;
    if (nextTelemetry <= 0) {
      nextTelemetry += 1 / (sim.line.status === 'run' ? telemetryRate(time) : IDLE_RATE);
      read();
    }

    // Autoscaling: accende gli slot liberi, spegne gli ultimi quando sono scarichi
    wanted = Math.min(SERVICE_SLOTS.length, Math.max(2, Math.ceil(sim.rate / PER_INSTANCE)));
    sim.services.forEach((s, i) => {
      if (i < wanted && s.state === 'off') s.state = 'starting';
      if (i >= wanted && s.state === 'up' && !load(i)) s.state = 'off';
      lifecycle(s, dt);
      work(s, dt, SERVICE_TIME, () => finish(i));
    });

    if (sim.waiting && sim.services.some((s) => s.state === 'up')) {
      sim.waiting -= 1;
      route();
    }

    sim.broker.step(dt);
    sim.workers.forEach((w, i) => {
      lifecycle(w, dt);
      w.pull = Math.max(w.pull - dt, 0); // un messaggio alla volta, non tutti nello stesso punto
      const ready = w.state === 'up' && !w.pull && w.queue + inFlight(PATHS.toWorker[i]) < PREFETCH;
      const message = ready ? sim.broker.take() : null;
      if (message) {
        w.pull = WORKER_TIME;
        send(
          PATHS.toWorker[i],
          () => {
            if (w.state !== 'up') {
              giveBack(i, message);
              return;
            }
            w.items.push(message);
            w.queue += 1;
          },
          kindOf(message),
          { from: laneOffset(message), message }
        );
      }
      work(w, dt, WORKER_TIME, () => {
        const done = w.items.shift();
        send(PATHS.fromWorker[i], () => deliver(done), kindOf(done));
      });
    });

    const arrived = [];
    sim.packets = sim.packets.filter((p) => {
      p.d += (p.kind === 'alert' ? SPEED * 1.25 : SPEED) * dt;
      if (p.d < p.path.length) return true;
      arrived.push(p);
      return false;
    });
    arrived.forEach((p) => p.onArrive());
  };

  /**
   * Stato di ogni nodo per gli indicatori: `value` è il numero da mostrare,
   * `of` il totale quando ha senso, `status` è ok | alert.
   */
  sim.stats = () => {
    const { incident, line } = sim;
    const open = incident && !incident.repaired;
    const down = incident?.stop ? (incident.repaired ?? time) - incident.stop : 0;
    const active = sim.services.filter((s) => s.state === 'up').length;
    const workers = sim.workers.filter((w) => w.state === 'up').length;
    const queued = sim.waiting + sim.services.reduce((n, s) => n + s.queue, 0);
    const status = (bad) => (bad ? 'alert' : 'ok');
    return {
      web: { value: perSecond('web'), status: 'ok' },
mobile: { value: perSecond('mobile'), status: status(open && incident.notified) },
      gateway: { value: queued, status: status(!active) },
      services: { value: active, of: Math.max(wanted, active), status: status(active < wanted) },
      kafka: { value: sim.broker.messages.length, status: status(sim.broker.messages.length > 15) },
      workers: { value: workers, of: sim.workers.length, status: status(workers < sim.workers.length) },
      sql: { value: perSecond('sql'), status: 'ok' },
      llm: { value: events.llm, status: 'ok' },
      plc: { value: line.good, scrap: line.scrap, down, stopped: line.status !== 'run', status: status(open) },
      analytics: { value: sim.samples.at(-1)?.value ?? 0, status: status(open && incident.detected) },
      erp: { value: sim.erp.stock, down, closed: Boolean(incident?.repaired), status: status(open && incident.job) },
      warehouse: { value: line.rack.filter(Boolean).length, status: 'ok' },
      incident: incident && { ...incident, down },
    };
  };

  return sim;
}
