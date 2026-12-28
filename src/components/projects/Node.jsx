import { ICONS } from '../icons.js';

export const NODE_H = 54;

/** Nodo di uno schema: stessa forma degli indicatori del modello 3D. */
export default function Node({ x, y, w, icon, name, value, state }) {
  return (
    <g className="node" data-state={state} transform={`translate(${x} ${y})`}>
      <rect className="node-box" width={w} height={NODE_H} rx="10" />
      <rect className="node-tile" x="9" y="9" width="36" height="36" rx="8" />
      <path className="node-icon" d={ICONS[icon]} transform="translate(16 16) scale(1.22)" />
      <text className="node-name" x="55" y="23">
        {name}
      </text>
      <text className="node-value" x="55" y="41">
        {value}
      </text>
    </g>
  );
}
