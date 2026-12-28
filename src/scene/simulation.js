import { PATHS, SERVICE_SLOTS, WORKER_SLOTS, reversed } from './layout.js';

/**
 * Simulazione a eventi del sistema, senza nulla di grafico: bilanciamento sul
 * meno carico, autoscaling, ripristino delle istanze cadute, coda che assorbe
 * i picchi. Le letture delle macchine passano da Kafka all'analisi; se una è
 * anomala, l'analisi la riconosce e apre un intervento nell'ERP.
 */
const SPEED = 4.2; // unità al secondo
const SERVICE_TIME = 0.55;
const WORKER_TIME = 0.42;
const PER_INSTANCE = 1.3; // richieste/s che l'autoscaler affida a un'istanza
const HEAL_AFTER = 3.5;
const telemetryRate = (t) => 2.9 + 2.6 * Math.sin(t * 0.45); // a ondate, come un turno di produzione
const PREFETCH = 3; // messaggi che un worker prende in carico insieme
const ALERT_FOR = 7; // secondi in cui un'anomalia resta segnalata
const WINDOW = 3; // secondi su cui si misurano le frequenze
const TOLERANCE = 8; // °C oltre la media mobile: è un'anomalia
export const SAMPLES = 10; // letture mostrate dal cruscotto
export const MIN_RATE = 1;
export const MAX_RATE = 8;

const instance = (up) => ({ state: up ? 'up' : 'off', level: 0, queue: 0, work: 0, timer: 0 });
const mean = (list) => list.reduce((a, b) => a + b, 0) / (list.length || 1);

export function createSimulation() {
  const sim = {
    rate: 3,
    packets: [],
    services: SERVICE_SLOTS.map((_, i) => instance(i < 3)),
    workers: WORKER_SLOTS.map(() => ({ ...instance(true), items: [], pull: 0 })),
    waiting: 0, // richieste ferme al gateway perché nessuna istanza risponde
    broker: [], // temperature in coda, in ordine di arrivo
    samples: [], // ultime letture arrivate all'analisi: { value, alert }
    erp: { records: 0, jobs: 0, last: 0 }, // `last`: modulo toccato per ultimo
    machineAlert: 0,
    alert: 0,
    job: 0,
  };
  let time = 0;
  let nextRequest = 0;
  let nextTelemetry = 0;
  let served = 0;
  let stored = 0;
  let spikes = 0;
  let wanted = 3;
  const events = { web: [], mobile: [], plc: [], sql: [], llm: 0 };

  const mark = (id) => events[id].push(time);
  const perSecond = (id) => {
    while (events[id][0] < time - WINDOW) events[id].shift();
    return events[id].length / Math.min(WINDOW, time || 1);
  };

  const send = (path, onArrive, kind = 'request') => sim.packets.push({ path, d: 0, onArrive, kind });
  const inFlight = (path) => sim.packets.reduce((n, p) => n + (p.path === path ? 1 : 0), 0);
  const load = (i) => sim.services[i].queue + inFlight(PATHS.toService[i]);

  /* ---------- Richieste ---------- */
  const toErp = (path, job) =>
    send(
      path,
      () => {
        sim.erp.records += 1;
        sim.erp.last = sim.erp.records % 3;
        if (!job) return;
        sim.erp.jobs += 1;
        sim.job = ALERT_FOR;
      },
      job ? 'alert' : 'request'
    );

  const route = () => {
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
    stored += 1;
    if (stored % 3 === 0) toErp(PATHS.toErp, false);
  };

  const finish = (i) => {
    served += 1;
    if (served % 5) {
      send(PATHS.toSql[i], store);
      return;
    }
    send(PATHS.toLlm[i], () => {
      events.llm += 1;
      send(PATHS.llmToSql, store);
    });
  };

  /* ---------- Letture dalle macchine ---------- */
  const isHot = (value) => value > 60 + TOLERANCE + 5;

  const analyse = (value) => {
    const usual = sim.samples.filter((s) => !s.alert).map((s) => s.value);
    const alert = usual.length > 3 && value > mean(usual) + TOLERANCE;
    sim.samples = [...sim.samples, { value, alert }].slice(-SAMPLES);
    if (!alert) return;
    sim.alert = ALERT_FOR;
    toErp(PATHS.analyticsToErp, true);
  };

  const read = () => {
    const spike = spikes > 0;
    if (spike) spikes -= 1;
    const value = 60 + 3 * Math.sin(time * 0.6) + (Math.random() - 0.5) * 3 + (spike ? 20 : 0);
    if (spike) sim.machineAlert = ALERT_FOR;
    mark('plc');
    send(PATHS.telemetry, () => sim.broker.push(value), spike ? 'alert' : 'telemetry');
  };

  const kindOf = (value) => (isHot(value) ? 'alert' : 'telemetry');
  sim.kindOf = kindOf;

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

  sim.kill = (node) => {
    if (node.state !== 'up') return false;
    node.state = 'down';
    node.timer = HEAL_AFTER;
    node.work = 0;
    if (node.items) {
      sim.broker.unshift(...node.items); // non confermati: tornano in testa alla coda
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

  /** La prossima lettura della macchina sarà fuori scala. */
  sim.triggerAnomaly = () => {
    spikes = 1;
    nextTelemetry = Math.min(nextTelemetry, 0.15);
  };

  /* ---------- Un passo ---------- */
  sim.step = (dt) => {
    time += dt;
    ['machineAlert', 'alert', 'job'].forEach((k) => (sim[k] = Math.max(0, sim[k] - dt)));

    nextRequest -= dt;
    if (nextRequest <= 0) {
      nextRequest += 1 / sim.rate;
      const client = Math.random() < 0.6 ? 'web' : 'mobile';
      mark(client);
      send(PATHS[client], route);
    }
    nextTelemetry -= dt;
    if (nextTelemetry <= 0) {
      nextTelemetry += 1 / telemetryRate(time);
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

    sim.workers.forEach((w, i) => {
      lifecycle(w, dt);
      w.pull = Math.max(w.pull - dt, 0); // un messaggio alla volta, non tutti nello stesso punto
      if (w.state === 'up' && sim.broker.length && !w.pull && w.queue + inFlight(PATHS.toWorker[i]) < PREFETCH) {
        w.pull = WORKER_TIME;
        const value = sim.broker.shift();
        send(
          PATHS.toWorker[i],
          () => {
            if (w.state !== 'up') {
              sim.broker.unshift(value); // messaggio non confermato: resta in coda
              return;
            }
            w.items.push(value);
            w.queue += 1;
          },
          kindOf(value)
        );
      }
      work(w, dt, WORKER_TIME, () => {
        const value = w.items.shift();
        send(
          PATHS.fromWorker[i],
          () => {
            mark('sql');
            send(PATHS.toAnalytics, () => analyse(value), kindOf(value));
          },
          kindOf(value)
        );
      });
    });

    const arrived = [];
    sim.packets = sim.packets.filter((p) => {
      p.d += SPEED * dt;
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
    const active = sim.services.filter((s) => s.state === 'up').length;
    const workers = sim.workers.filter((w) => w.state === 'up').length;
    const queued = sim.waiting + sim.services.reduce((n, s) => n + s.queue, 0);
    const status = (bad) => (bad ? 'alert' : 'ok');
    return {
      web: { value: perSecond('web'), status: 'ok' },
      mobile: { value: perSecond('mobile'), status: 'ok' },
      gateway: { value: queued, status: status(!active) },
      services: { value: active, of: Math.max(wanted, active), status: status(active < wanted) },
      kafka: { value: sim.broker.length, status: status(sim.broker.length > 8) },
      workers: { value: workers, of: sim.workers.length, status: status(workers < sim.workers.length) },
      sql: { value: perSecond('sql'), status: 'ok' },
      llm: { value: events.llm, status: 'ok' },
      plc: { value: perSecond('plc'), status: status(sim.machineAlert) },
      analytics: { value: sim.samples.at(-1)?.value ?? 0, status: status(sim.alert) },
      erp: { value: sim.erp.records, jobs: sim.erp.jobs, status: status(sim.job) },
    };
  };

  return sim;
}
