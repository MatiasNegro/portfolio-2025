import { useRef, useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { useAnimation } from '../../hooks/useAnimation.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';

const MAX_THREADS = 8;
const CPUS = 2;
const CELL = 24;
const GAP = 6;
const QUANTUM = 0.8; // secondi su una vCPU prima di lasciare il posto

/*
 * Rettangoli [x, y, w, h] di ogni strato. La pianta è la stessa per i due
 * sistemi: con Nanos gli altri processi, e le parti di kernel che servivano a
 * gestirli, restano solo come sagome vuote.
 */
const LAYOUTS = {
  wide: {
    box: [780, 366],
    app: [0, 0, 430, 100],
    shell: [446, 0, 159, 100],
    daemons: [621, 0, 159, 100],
    kernel: [0, 116, 780, 148],
    scheduler: [14, 156, 400, 94],
    parts: { x: 430, y: 156, w: 107, h: 43, gap: 8 },
    machine: [0, 280, 780, 86],
    cpu: [[200, 292, 280, 62], [488, 292, 280, 62]],
  },
  narrow: {
    box: [340, 496],
    app: [0, 0, 340, 92],
    shell: [0, 104, 164, 72],
    daemons: [176, 104, 164, 72],
    kernel: [0, 188, 340, 204],
    scheduler: [10, 222, 320, 70],
    parts: { x: 10, y: 302, w: 101, h: 36, gap: 8 },
    machine: [0, 404, 340, 92],
    cpu: [[10, 436, 155, 50], [175, 436, 155, 50]],
  },
};

const task = (id, home) => ({ id, home, place: 'home', wait: 0.2 + Math.random() * 1.2, at: null });

function createScheduler() {
  const s = { tasks: [], queue: [], cpus: Array(CPUS).fill(null) };

  /** Allinea i thread esistenti a quelli chiesti, senza riavviare gli altri. */
  s.sync = (threads, linux) => {
    const wanted = [
      ...Array.from({ length: threads }, (_, i) => [`t${i + 1}`, 'app']),
      ...(linux ? [['sh', 'shell'], ['d1', 'daemons'], ['d2', 'daemons']] : []),
    ];
    const ids = wanted.map(([id]) => id);
    s.tasks = wanted.map(([id, home]) => s.tasks.find((k) => k.id === id) ?? task(id, home));
    s.queue = s.queue.filter((k) => ids.includes(k.id));
    s.cpus = s.cpus.map((c) => (c && ids.includes(c.task.id) ? c : null));
  };

  s.step = (dt) => {
    s.tasks.forEach((k) => {
      if (k.place !== 'home') return;
      k.wait -= dt;
      if (k.wait > 0) return;
      k.place = 'queue';
      s.queue.push(k);
    });
    s.cpus = s.cpus.map((c) => {
      if (c) {
        c.left -= dt;
        if (c.left > 0) return c;
        c.task.place = 'home';
        // Gli altri processi si svegliano di rado, i thread dell'app lavorano sodo
        c.task.wait = c.task.home === 'app' ? 0.5 + Math.random() * 0.7 : 3 + Math.random() * 3;
      }
      const next = s.queue.shift();
      if (!next) return null;
      next.place = 'cpu';
      return { task: next, left: QUANTUM + Math.random() * 0.4 };
    });
  };
  return s;
}

function Layer({ at: [x, y, w, h], name, className = '', missing = false, children }) {
  return (
    <g className={`layer ${className}`} data-missing={missing || undefined} transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="8" />
      <text x="14" y="24">
        {name}
      </text>
      {children}
    </g>
  );
}

export default function Nanos() {
  const { t } = useLanguage();
  const p = t.projects.nanos;
  const root = useRef(null);
  const L = LAYOUTS[useMediaQuery('(max-width: 640px)') ? 'narrow' : 'wide'];

  const [threads, setThreads] = useState(4);
  const [os, setOs] = useState('nanos');
  const sim = useRef(null);
  if (!sim.current) {
    sim.current = createScheduler();
    sim.current.sync(4, false);
    for (let i = 0; i < 40; i += 1) sim.current.step(0.05);
  }
  const s = sim.current;
  const slim = os === 'nanos';

  /* Dove deve stare ogni thread adesso */
  const goalOf = (k) => {
    if (k.place === 'cpu') {
      const [x, y, w, h] = L.cpu[s.cpus.findIndex((c) => c?.task === k)];
      return [x + w - CELL - 12, y + (h - CELL) / 2];
    }
    const queued = k.place === 'queue';
    const [x, y, , h] = L[queued ? 'scheduler' : k.home];
    const index = (queued ? s.queue : s.tasks.filter((o) => o.home === k.home)).indexOf(k);
    return [x + 14 + index * (CELL + GAP), y + h - CELL - 14];
  };

  const redraw = useAnimation(root, (dt) => {
    s.step(dt);
    const ease = 1 - Math.exp(-10 * dt);
    s.tasks.forEach((k) => {
      const to = goalOf(k);
      k.at = k.at ? k.at.map((v, i) => v + (to[i] - v) * ease) : to;
    });
  });

  const update = (nextThreads, nextOs) => {
    setThreads(nextThreads);
    setOs(nextOs);
    s.sync(nextThreads, nextOs === 'linux');
    redraw();
  };

  const parts = [...p.parts.shared, ...p.parts.linux];
  const { parts: P } = L;

  return (
    <div className="demo" ref={root}>
      <svg className="flow" viewBox={`0 0 ${L.box.join(' ')}`} role="img" aria-label={p.aria}>
        <Layer at={L.app} name={p.app(threads)} className="app" />
        <Layer at={L.shell} name={p.shell} missing={slim} />
        <Layer at={L.daemons} name={p.daemons} missing={slim} />

        <Layer at={L.kernel} name={slim ? 'Nanos' : p.kernel} className="kernel" />
        <Layer at={L.scheduler} name={p.scheduler} />
        {parts.map((name, i) => (
          <g
            key={name}
            className="part"
            data-missing={(slim && i >= p.parts.shared.length) || undefined}
            transform={`translate(${P.x + (i % 3) * (P.w + P.gap)} ${P.y + Math.floor(i / 3) * (P.h + P.gap)})`}
          >
            <rect width={P.w} height={P.h} rx="6" />
            <text x={P.w / 2} y={P.h / 2 + 5}>
              {name}
            </text>
          </g>
        ))}

        <Layer at={L.machine} name={p.machine} className="machine" />
        {L.cpu.map((box, i) => {
          const c = s.cpus[i];
          return (
            <Layer key={box.join()} at={box} name={`vCPU ${i + 1}`}>
              <rect className="load" x="14" y={box[3] - 16} width={(box[2] - 64) * (c ? Math.min(c.left / QUANTUM, 1) : 0)} height="4" rx="2" />
            </Layer>
          );
        })}

        {s.tasks.map((k) => {
          const [x, y] = k.at ?? goalOf(k);
          return (
            <g key={k.id} className="thread" data-place={k.place} data-app={k.home === 'app'} transform={`translate(${x} ${y})`}>
              <rect width={CELL} height={CELL} rx="5" />
              {k.home === 'app' && (
                <text x={CELL / 2} y="17">
                  {k.id.slice(1)}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      <div className="controls">
        <div className="switch" role="group" aria-label={p.system}>
          {['linux', 'nanos'].map((id) => (
            <button key={id} type="button" aria-pressed={os === id} onClick={() => update(threads, id)}>
              {id === 'linux' ? 'Linux' : 'Nanos'}
            </button>
          ))}
        </div>
        <label className="range">
          <span>
            Thread <output>{threads}</output>
          </span>
          <input
            id="thread"
            type="range"
            min="1"
            max={MAX_THREADS}
            value={threads}
            onChange={(e) => update(Number(e.target.value), os)}
          />
        </label>
      </div>
      <p className="note">{os === 'nanos' ? p.noteNanos : p.noteLinux}</p>
    </div>
  );
}
