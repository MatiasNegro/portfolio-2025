import { useRef } from 'react';

/* Icone 18×18, solo tratto */
const ICONS = {
  plc: 'M3 15V8l4 2.500V8l4 2.500V4h3l1 11zM6 15v-2M10 15v-2',
  kafka: 'M1.500 6.500h4v5h-4zM7 6.500h4v5H7zM13 9h3.500M14.800 7.200L16.500 9l-1.700 1.800',
  workers: 'M9 6.200a2.800 2.800 0 1 0 0 5.600 2.800 2.800 0 0 0 0-5.600zM9 2v2.200M9 13.800V16M2 9h2.200M13.800 9H16M4 4l1.600 1.600M12.400 12.400L14 14M14 4l-1.600 1.600M5.600 12.400L4 14',
  sql: 'M3.500 4.500c0-3 11-3 11 0v9c0 3-11 3-11 0zM3.500 4.500c0 3 11 3 11 0M3.500 9c0 3 11 3 11 0',
  analytics: 'M2.500 15.500h13M4.500 12.500V9M8 12.500V5M11.500 12.500V7.500M15 12.500V2.500',
  erp: 'M3 6.500h12v9H3zM6.500 6.500V3.500h5v3M3 10.500h12M9 9.500v2',
  warehouse: 'M2.500 15.500V6L9 2.500 15.500 6v9.500M5.500 15.500v-3.500h3v3.500M9.500 15.500V9h3v6.500',
  services: 'M3 3h12v5H3zM3 10h12v5H3zM5.500 5.500h.1M5.500 12.500h.1M9 5.500h3.500M9 12.500h3.500',
  gateway: 'M2 9h5M7 9l4-5h5M7 9l4 5h5M13.500 2L16 4l-2.500 2M13.500 12l2.500 2-2.500 2',
  web: 'M2 3.500h14v11H2zM2 7h14M4.500 5.300h.1M6.500 5.300h.1',
  mobile: 'M5.500 2h7v14h-7zM8 13.500h2',
  llm: 'M9 2l1.700 5.300L16 9l-5.300 1.700L9 16l-1.700-5.300L2 9l5.300-1.700z',
};

const POINTS = 28;

/** Andamento recente del valore, in un riquadro 56×20. */
function Spark({ history }) {
  if (history.length < 2) return <svg className="spark" viewBox="0 0 56 20" />;
  const min = Math.min(...history);
  const span = Math.max(...history) - min || 1;
  const points = history.map((v, i) => `${((i / (POINTS - 1)) * 56).toFixed(1)},${(18 - ((v - min) / span) * 16).toFixed(1)}`);
  return (
    <svg className="spark" viewBox="0 0 56 20">
      <polyline points={points.join(' ')} />
    </svg>
  );
}

/**
 * Indicatore agganciato a un nodo del modello: icona, valore in tempo reale e
 * andamento. La posizione la scrive la scena, direttamente sull'elemento.
 */
export default function NodeTag({ id, name, text, stat, attach }) {
  const seen = useRef({ stat: null, history: [] });
  if (stat && seen.current.stat !== stat) {
    seen.current = { stat, history: [...seen.current.history, stat.value].slice(-POINTS) };
  }

  return (
    <div className="tag" data-status={stat?.status} ref={attach}>
      <svg className="icon" viewBox="0 0 18 18">
        <path d={ICONS[id]} />
      </svg>
      <span className="tag-text">
        <span>{name}</span>
        <b>{stat ? text(stat) : ''}</b>
      </span>
      <Spark history={seen.current.history} />
    </div>
  );
}
