/**
 * Pianta del sistema: dove stanno i nodi e su quali tracciati viaggiano i
 * messaggi. Coordinate [x, z] sul piano; l'asse y è l'altezza.
 */
export const NODES = {
  web: { at: [-2.4, 8], top: 1.9 },
  mobile: { at: [1.4, 8], top: 1.9 },
  gateway: { at: [-0.5, 5], top: 0.9 },
  services: { at: [-0.5, 0.5], top: 2.6 },
  llm: { at: [-7, 0.5], top: 2.2 },
  sql: { at: [-0.5, -5.5], top: 1.8 },
  kafka: { at: [7.5, -0.9], top: 0.9 },
  workers: { at: [4.3, -6.7], top: 1.5 },
  plc: { at: [5.1, 4.3], top: 1.8 }, // sul quadro: la colonna luminosa della pressa resta in vista
  warehouse: { at: [11.35, 0.9], top: 2.8 },
  analytics: { at: [0.6, -9.9], top: 2.3 },
  erp: { at: [-5.4, -9.4], top: 2.6 },
};

/** Testo sotto al modello invece che a fianco. Stessa regola in index.css. */
export const isNarrow = (w, h) => w < 900 && w / h < 1.3;

/** Centro della linea di produzione: le coordinate di line.js partono da qui. */
export const LINE_AT = [7.6, 4.4];

export const SERVICE_SLOTS = [1.6, -0.6].flatMap((z) => [-3, -0.5, 2].map((x) => [x, z]));
export const WORKER_SLOTS = [
  [4.3, -4.3],
  [4.3, -6.7],
];

/**
 * `open` dice quali capi [inizio, fine] proseguono in un altro tracciato: lì i
 * messaggi passano senza sparire. Agli altri capi entrano o escono da un nodo.
 */
const polyline = (points, open = [false, false]) => {
  const at = [0];
  for (let i = 1; i < points.length; i += 1) {
    const [ax, az] = points[i - 1];
    const [bx, bz] = points[i];
    at.push(at[i - 1] + Math.abs(ax - bx) + Math.abs(az - bz));
  }
  return { points, at, length: at.at(-1), open };
};

export const reversed = (path) => polyline([...path.points].reverse(), [...path.open].reverse());

/** Percorso a piedi del tecnico: dal suo posto alla pressa. */
export const WALK = polyline([[3.1, 7.4], [6.05, 7.4], [6.05, 4.14], [6.72, 4.14]]);

/** Punto a distanza d dall'inizio del tracciato. */
export function pointAt({ points, at, length }, d) {
  const s = Math.min(Math.max(d, 0), length);
  let i = 1;
  while (i < at.length - 1 && at[i] < s) i += 1;
  const k = (s - at[i - 1]) / (at[i] - at[i - 1] || 1);
  const [ax, az] = points[i - 1];
  const [bx, bz] = points[i];
  return [ax + (bx - ax) * k, az + (bz - az) * k];
}

export const PATHS = {
  web: polyline([[-2.4, 7.8], [-2.4, 6.4], [-0.5, 6.4], [-0.5, 5.5]]),
  mobile: polyline([[1.4, 7.8], [1.4, 6.4], [-0.5, 6.4], [-0.5, 5.5]]),
  toService: SERVICE_SLOTS.map(([x, z]) =>
    polyline([[-0.5, 4.5], [-0.5, 3.3], [x - 1.25, 3.3], [x - 1.25, z], [x - 0.7, z]])
  ),
  toSql: SERVICE_SLOTS.map(([x, z]) =>
    polyline([[x + 0.7, z], [x + 1.25, z], [x + 1.25, -2.7], [-0.5, -2.7], [-0.5, -4.2]])
  ),
  toLlm: SERVICE_SLOTS.map(([x, z]) => polyline([[x - 0.7, z], [x - 1.25, z], [x - 1.25, 0.5], [-6, 0.5]])),
  llmToSql: polyline([[-7, -0.5], [-7, -5.5], [-1.8, -5.5]]),
  telemetry: polyline([[5.1, 3.8], [5.1, 0.5], [7.5, 0.5], [7.5, -0.1]], [false, true]),
  // L'intervento passa dalle API e arriva sul telefono del tecnico
  erpToGateway: polyline([[-4.25, -7.9], [-4.25, 3.3], [-0.5, 3.3], [-0.5, 4.5]]),
  toAnalytics: polyline([[-0.1, -6.7], [-0.1, -8.2], [0.6, -8.2], [0.6, -8.8]]),
  toErp: polyline([[-0.9, -6.7], [-0.9, -9], [-3.9, -9]]),
  analyticsToErp: polyline([[-0.6, -10.2], [-3.9, -10.2]]),
  toWorker: WORKER_SLOTS.map(([x, z]) => polyline([[7.5, -4.65], [7.5, -5.5], [6.1, -5.5], [6.1, z], [x + 0.65, z]], [true, false])),
  fromWorker: WORKER_SLOTS.map(([x, z]) => polyline([[x - 0.65, z], [2.6, z], [2.6, -5.5], [0.8, -5.5]])),
};

/**
 * Inquadrature: una per l'apertura e una per ciascun livello raccontato, nello
 * stesso ordine di `layers` nelle traduzioni: dalla macchina al gestionale, poi
 * tutto quello che ci sta intorno.
 * `half` è la metà dell'altezza visibile, `turn` la rotazione in gradi.
 */
/** Ingombro sullo schermo dell'intero modello, in unità: [larghezza, altezza] */
export const SPAN = [18.8, 17.6];

export const SHOTS = [
  { target: [0.5, 0.72, 0.1], turn: 0, // l'altezza la decide lo spazio libero: vedi SPAN
    labels: ['plc', 'kafka', 'analytics', 'erp', 'sql', 'services', 'llm', 'web'] },
  { target: [8.7, 0.9, 3.9], half: 5.3, turn: -6, labels: ['plc', 'warehouse', 'kafka'] },
  { target: [1.7, 0.8, -7.6], half: 4.9, turn: 6, labels: ['analytics', 'sql', 'workers', 'kafka'] },
  { target: [-4.2, 0.9, -9.2], half: 4.6, turn: -6, labels: ['erp', 'analytics', 'sql'] },
  { target: [-0.4, 0.7, 1], half: 5, turn: 6, labels: ['services', 'gateway'] },
  { target: [0.7, 0.7, -0.9], half: 6.2, turn: -4, labels: ['services', 'sql', 'kafka', 'workers'] },
  { target: [-0.5, 0.6, 7], half: 4.4, turn: -10, labels: ['web', 'mobile', 'gateway'] },
  { target: [-4.8, 0.7, 0.2], half: 4.8, turn: 8, labels: ['llm', 'services'] },
];
