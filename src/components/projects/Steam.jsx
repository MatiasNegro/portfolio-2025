import { useRef, useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { useAnimation } from '../../hooks/useAnimation.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import Node from './Node.jsx';

/*
 * Il flusso è quello dell'app vera (SchedulerFactory, requests, notificator):
 * alle 19, quando Steam aggiorna gli sconti, legge i giochi scelti da SQLite,
 * chiede il prezzo di ciascuno e notifica se è minore o uguale alla soglia.
 */
const GAMES = ['A', 'B', 'C'];
const DAYS = [
  [59.99, 18.99, 9.99],
  [29.99, 24.99, 9.99],
  [59.99, 24.99, 4.99],
  [44.99, 12.49, 9.99],
];
const LIMITS = [35, 20, 5];
const STEP = 5;

const SPEED = 230;
const FETCH_TIME = 0.7; // risposta dell'API
const CLOCK_TIME = 3.5; // dalle 18:55 alle 19:00
const PAUSE = 2.2; // per leggere le notifiche prima del giorno dopo

const LAYOUTS = {
  wide: {
    box: [780, 346],
    clock: [0, 14, 190],
    db: [0, 160, 190],
    api: [252, 160, 190],
    test: [556, 187],
    bell: [606, 14, 174],
    toasts: [574, 82, 206],
    start: [[95, 68], [95, 160]],
    ask: [[190, 187], [252, 187]],
    reply: [[442, 187], [498, 187]],
    yes: [[556, 143], [556, 41], [606, 41]],
    no: [[556, 231], [556, 330], [95, 330], [95, 214]],
    yesAt: [566, 128],
    noAt: [300, 308],
  },
  narrow: {
    box: [340, 582],
    clock: [75, 0, 190],
    db: [75, 96, 190],
    api: [75, 192, 190],
    test: [170, 342],
    bell: [75, 432, 190],
    toasts: [57, 498, 226],
    start: [[170, 54], [170, 96]],
    ask: [[170, 150], [170, 192]],
    reply: [[170, 246], [170, 298]],
    yes: [[170, 386], [170, 432]],
    no: [[112, 342], [22, 342], [22, 123], [75, 123]],
    yesAt: [182, 414],
    noAt: [22, 392],
  },
};

const line = (points) => `M${points.map((p) => p.join(' ')).join('L')}`;
const lengthOf = (points) =>
  points.slice(1).reduce((n, [x, y], i) => n + Math.abs(x - points[i][0]) + Math.abs(y - points[i][1]), 0);
const along = (points, d) => {
  let left = Math.max(d, 0);
  for (let i = 1; i < points.length; i += 1) {
    const [ax, ay] = points[i - 1];
    const [bx, by] = points[i];
    const size = Math.abs(bx - ax) + Math.abs(by - ay);
    if (left <= size) return [ax + ((bx - ax) * left) / size, ay + ((by - ay) * left) / size];
    left -= size;
  }
  return points.at(-1);
};

const newDay = (day) => ({ day, phase: 'clock', t: 0, tokens: [], alerts: [] });

export default function Steam() {
  const { lang, t } = useLanguage();
  const p = t.projects.steam;
  const root = useRef(null);
  const L = LAYOUTS[useMediaQuery('(max-width: 640px)') ? 'narrow' : 'wide'];

  const [limits, setLimits] = useState(LIMITS);
  const sim = useRef(null);
  sim.current ??= newDay(0);
  const s = sim.current;
  const prices = DAYS[s.day % DAYS.length];
  const money = (n) => n.toLocaleString(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const start = () => {
    s.phase = 'check';
    s.t = 0;
    // Una richiesta per gioco, partite una dopo l'altra
    s.tokens = GAMES.map((_, game) => ({ game, leg: 'start', d: -game * 95 }));
    s.alerts = [];
  };

  const redraw = useAnimation(root, (dt) => {
    s.t += dt;
    if (s.phase === 'clock' && s.t >= CLOCK_TIME) start();
    if (s.phase === 'read' && s.t >= PAUSE) sim.current = newDay(s.day + 1);
    if (s.phase !== 'check') return;

    s.tokens.forEach((k) => {
      if (k.leg === 'fetch') {
        k.wait -= dt;
        if (k.wait <= 0) Object.assign(k, { leg: 'reply', d: 0 });
        return;
      }
      k.d += SPEED * dt;
      if (k.d < lengthOf(L[k.leg])) return;
      if (k.leg === 'start') Object.assign(k, { leg: 'ask', d: 0 });
      else if (k.leg === 'ask') Object.assign(k, { leg: 'fetch', wait: FETCH_TIME });
      else if (k.leg === 'reply') Object.assign(k, { leg: prices[k.game] <= limits[k.game] ? 'yes' : 'no', d: 0 });
      else {
        if (k.leg === 'yes') s.alerts.push(k.game);
        k.gone = true;
      }
    });
    s.tokens = s.tokens.filter((k) => !k.gone);
    if (!s.tokens.length) Object.assign(s, { phase: 'read', t: 0 });
  });

  const run = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Senza animazione si mostra direttamente l'esito
      s.phase = 'read';
      s.alerts = GAMES.map((_, i) => i).filter((i) => prices[i] <= limits[i]);
      redraw();
    } else start();
  };

  const change = (game, by) =>
    setLimits((now) => now.map((v, i) => (i === game ? Math.min(Math.max(v + by, 5), 60) : v)));

  const time = s.phase === 'clock' ? `18:${55 + Math.min(Math.floor((s.t / CLOCK_TIME) * 5), 4)}` : '19:00';
  const busy = (...legs) => (s.tokens.some((k) => legs.includes(k.leg) && k.d >= 0) ? 'on' : undefined);
  const [tx, ty] = L.test;

  return (
    <div className="demo" ref={root}>
      <svg className="flow" viewBox={`0 0 ${L.box.join(' ')}`} role="img" aria-label={p.aria}>
        {['start', 'ask', 'reply', 'yes', 'no'].map((leg) => (
          <path key={leg} className="wire" data-on={busy(leg)} d={line(L[leg])} markerEnd="url(#arrow)" />
        ))}
        <defs>
          <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto">
            <path d="M1 1l6 3-6 3" className="arrow" />
          </marker>
        </defs>

        <Node x={L.clock[0]} y={L.clock[1]} w={L.clock[2]} icon="clock" name={p.nodes.clock} value={time} state={s.phase === 'check' ? 'on' : undefined} />
        <Node x={L.db[0]} y={L.db[1]} w={L.db[2]} icon="sql" name="SQLite" value={p.nodes.db} state={busy('ask')} />
        <Node x={L.api[0]} y={L.api[1]} w={L.api[2]} icon="store" name="Steam Store API" value={p.nodes.api} state={busy('fetch')} />
        <Node x={L.bell[0]} y={L.bell[1]} w={L.bell[2]} icon="bell" name={p.nodes.bell} value={p.alerts(s.alerts.length)} state={s.alerts.length ? 'alert' : undefined} />

        <g className="test" data-on={busy('reply')} transform={`translate(${tx} ${ty})`}>
          <path d="M0-44L58 0 0 44-58 0z" />
          <text y="-3">{p.nodes.price}</text>
          <text y="14">≤ {p.nodes.limit}</text>
        </g>
        <text className="branch" x={L.yesAt[0]} y={L.yesAt[1]}>
          {p.yes}
        </text>
        <text className="branch" x={L.noAt[0]} y={L.noAt[1]}>
          {p.no}
        </text>

        {s.alerts.slice(0, 3).map((game, i) => (
          <g key={game} className="toast" transform={`translate(${L.toasts[0]} ${L.toasts[1] + i * 28})`}>
            <rect width={L.toasts[2]} height="24" rx="6" />
            <text x="10" y="16.500">
              {p.message(GAMES[game], money(prices[game]))}
            </text>
          </g>
        ))}

        {s.tokens
          .filter((k) => k.d >= 0 && k.leg !== 'fetch')
          .map((k) => {
            const [x, y] = along(L[k.leg], k.d);
            const priced = ['reply', 'yes', 'no'].includes(k.leg);
            const w = priced ? 62 : 26;
            return (
              <g key={k.game} className="token" data-leg={k.leg} transform={`translate(${x} ${y})`}>
                <rect x={-w / 2} y="-13" width={w} height="26" rx="7" />
                <text y="5">{priced ? `${GAMES[k.game]} ${money(prices[k.game])}` : GAMES[k.game]}</text>
              </g>
            );
          })}
      </svg>

      <div className="controls">
        <ul className="games">
          {GAMES.map((name, i) => (
            <li key={name}>
              <span>
                {p.game} {name}
              </span>
              <span className="stepper">
                <button type="button" aria-label={`${p.less} ${name}`} onClick={() => change(i, -STEP)}>
                  −
                </button>
                <output>≤ {limits[i]} €</output>
                <button type="button" aria-label={`${p.more} ${name}`} onClick={() => change(i, STEP)}>
                  +
                </button>
              </span>
            </li>
          ))}
        </ul>
        <button type="button" className="ghost" onClick={run} disabled={s.phase === 'check'}>
          {p.run}
        </button>
      </div>
      <p className="note">{p.note}</p>
    </div>
  );
}
