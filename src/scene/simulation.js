import { PATHS, SERVICE_SLOTS, WORKER_SLOTS, reversed } from './layout.js';

/**
 * Simulazione a eventi del sistema, senza nulla di grafico: bilanciamento sul
 * meno carico, autoscaling, ripristino delle istanze cadute e coda che assorbe
 * i picchi. La scena 3D legge questo stato a ogni frame.
 */
const SPEED = 4.2; // unità al secondo
const SERVICE_TIME = 0.55;
const WORKER_TIME = 0.42;
const PER_INSTANCE = 1.3; // richieste/s che l'autoscaler affida a un'istanza
const HEAL_AFTER = 3.5;
const telemetryRate = (t) => 2.6 + 2 * Math.sin(t * 0.45); // a ondate, come un turno di produzione
const PREFETCH = 3; // messaggi che un worker prende in carico insieme
export const QUEUE_CELLS = 10;
export const MIN_RATE = 1;
export const MAX_RATE = 8;

const instance = (up) => ({ state: up ? 'up' : 'off', level: 0, queue: 0, work: 0, timer: 0 });

export function createSimulation() {
  const sim = {
    rate: 3,
    packets: [],
    services: SERVICE_SLOTS.map((_, i) => instance(i < 3)),
    workers: WORKER_SLOTS.map(() => instance(true)),
    waiting: 0, // richieste ferme al gateway perché nessuna istanza risponde
    broker: 0,
  };
  let nextRequest = 0;
  let nextTelemetry = 0;
  let served = 0;
  let time = 0;

  const send = (path, onArrive, kind = 'request') => sim.packets.push({ path, d: 0, onArrive, kind });
  const load = (i) =>
    sim.services[i].queue +
    sim.packets.reduce((n, p) => n + (p.path === PATHS.toService[i] ? 1 : 0), 0);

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

  const finish = (i) => {
    served += 1;
    if (served % 5 === 0) send(PATHS.toLlm[i], () => send(PATHS.llmToSql, () => {}));
    else send(PATHS.toSql[i], () => {});
  };

  const work = (node, dt, time, done) => {
    if (node.state !== 'up' || !node.queue) return;
    node.work += dt;
    if (node.work < time) return;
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
    if (sim.workers.includes(node)) sim.broker += node.queue;
    else for (let n = node.queue; n > 0; n -= 1) route();
    node.queue = 0;
    return true;
  };

  /** Spegne l'istanza più carica: è il caso più istruttivo. */
  sim.killBusiest = () => {
    const up = sim.services.filter((s) => s.state === 'up');
    if (up.length) sim.kill(up.reduce((a, b) => (b.queue > a.queue ? b : a)));
  };

  sim.step = (dt) => {
    time += dt;
    nextRequest -= dt;
    if (nextRequest <= 0) {
      nextRequest += 1 / sim.rate;
      send(Math.random() < 0.6 ? PATHS.web : PATHS.mobile, route);
    }
    nextTelemetry -= dt;
    if (nextTelemetry <= 0) {
      nextTelemetry += 1 / telemetryRate(time);
      send(PATHS.telemetry, () => (sim.broker = Math.min(sim.broker + 1, 99)), 'telemetry');
    }

    // Autoscaling: accende gli slot liberi, spegne gli ultimi quando sono scarichi
    const wanted = Math.min(SERVICE_SLOTS.length, Math.max(2, Math.ceil(sim.rate / PER_INSTANCE)));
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
      const taken = w.queue + sim.packets.filter((p) => p.path === PATHS.toWorker[i]).length;
      w.pull = Math.max((w.pull ?? 0) - dt, 0); // un messaggio alla volta, non tutti nello stesso punto
      if (w.state === 'up' && sim.broker && taken < PREFETCH && !w.pull) {
        w.pull = WORKER_TIME;
        sim.broker -= 1;
        send(
          PATHS.toWorker[i],
          () => {
            if (w.state === 'up') w.queue += 1;
            else sim.broker += 1; // messaggio non confermato: resta in coda
          },
          'telemetry'
        );
      }
      work(w, dt, WORKER_TIME, () => send(PATHS.fromWorker[i], () => {}, 'telemetry'));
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

  sim.stats = () => ({
    instances: sim.services.filter((s) => s.state === 'up').length,
    queued: sim.waiting + sim.services.reduce((n, s) => n + s.queue, 0),
    broker: sim.broker,
  });

  return sim;
}
