import { useRef } from 'react';
import { ICONS } from './icons.js';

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
