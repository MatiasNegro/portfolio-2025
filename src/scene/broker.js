/**
 * Kafka: un topic con tre partizioni, una corsia ciascuna. I messaggi entrano
 * da un capo, percorrono la corsia e si possono leggere solo quando arrivano in
 * fondo: nessuno passa da un lato all'altro senza fare la strada.
 */
const X = 7.5;
const Z_IN = -0.1;
const Z_OUT = -4.9;
const LANE = 0.38; // distanza fra le corsie
const GAP = 0.44; // distanza fra due messaggi in fila
const SPEED = 2.6; // più lento che fuori: qui si vede la coda scorrere
const MERGE = 0.6; // tratto in cui ci si sposta dal centro alla corsia

const END = Z_IN - Z_OUT - 0.25;

export const laneOffset = (message) => (message.lane - 1) * LANE;

export function createBroker() {
  const messages = []; // in ordine di arrivo
  let next = 0;

  return {
    messages,

    push(message) {
      message.lane = next % 3;
      message.d = 0;
      next += 1;
      messages.push(message);
    },

    /** Un messaggio non confermato torna in testa alla sua partizione. */
    requeue(message) {
      message.d = END;
      const first = messages.findIndex((m) => m.lane === message.lane);
      messages.splice(first < 0 ? messages.length : first, 0, message);
    },

    /** Il più vecchio fra i messaggi arrivati in fondo a una corsia. */
    take() {
      const i = messages.findIndex(
        (m, n) => m.d >= END - 0.01 && messages.findIndex((o) => o.lane === m.lane) === n
      );
      return i < 0 ? null : messages.splice(i, 1)[0];
    },

    step(dt) {
      const ahead = [0, 0, 0];
      messages.forEach((m) => {
        const goal = Math.max(END - ahead[m.lane] * GAP, 0);
        ahead[m.lane] += 1;
        m.d += Math.min(Math.max(goal - m.d, -SPEED * dt), SPEED * dt);
      });
    },

    placeOf: (m) => [X + laneOffset(m) * Math.min(m.d / MERGE, 1), Z_IN - m.d],
  };
}
