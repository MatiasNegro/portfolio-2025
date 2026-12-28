import { useId, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

function Project({ id, children }) {
  const { t } = useLanguage();
  const p = t.projects[id];
  return (
    <article className={`project band ${id}`}>
      <div className="wrap">
        <div className="about">
          <h3>{p.name}</h3>
          <p className="type">{p.type}</p>
          <p>{p.text}</p>
          <p className="tech">{p.tech}</p>
        </div>
        <div className="demo">
          {children}
          <p className="note">{p.note}</p>
        </div>
      </div>
    </article>
  );
}

function Slider({ label, value, shown, ...props }) {
  const id = useId();
  return (
    <div className="slider">
      <label htmlFor={id}>
        {label} <output htmlFor={id}>{shown ?? value}</output>
      </label>
      <input id={id} type="range" value={value} {...props} />
    </div>
  );
}

/* ---------- Nanos: lo stesso lavoro diviso su più thread ---------- */
const UNITS = Array.from({ length: 24 }, (_, i) => i);
const MAX_THREADS = 8;

function Nanos() {
  const { t } = useLanguage();
  const p = t.projects.nanos;
  const [threads, setThreads] = useState(3);

  return (
    <Project id="nanos">
      <div className="threads" aria-hidden="true">
        {UNITS.slice(0, MAX_THREADS).map((l) => (
          <s key={l} className={l < threads ? 'on' : undefined} style={{ '--lane': l }} />
        ))}
        {UNITS.map((u) => (
          <i key={u} style={{ '--lane': u % threads, '--col': Math.floor(u / threads), '--i': u }} />
        ))}
      </div>
      <Slider
        label={p.control}
        min="1"
        max={MAX_THREADS}
        value={threads}
        onChange={(e) => setThreads(Number(e.target.value))}
      />
      <p className="result" aria-live="polite">
        {p.result(threads, Math.ceil(UNITS.length / threads))}
      </p>
    </Project>
  );
}

/* ---------- Steam: soglia di prezzo e notifiche ---------- */
const PRICES = [60, 60, 60, 45, 45, 60, 60, 60, 30, 30, 60, 60, 40, 40, 40, 24, 40, 40, 40, 20, 20, 40, 15, 40];

function Steam() {
  const { t } = useLanguage();
  const p = t.projects.steam;
  const [limit, setLimit] = useState(32);
  // Una notifica quando il prezzo *scende* sotto la soglia, non ogni settimana
  const drops = PRICES.map((price, i) => price < limit && !(PRICES[i - 1] < limit));
  const count = drops.filter(Boolean).length;

  return (
    <Project id="steam">
      <div className="prices" aria-hidden="true" style={{ '--limit': limit / 65 }}>
        {PRICES.map((price, i) => (
          <i key={i} className={price < limit ? 'hit' : undefined} style={{ '--h': price / 65 }}>
            {drops[i] && <b />}
          </i>
        ))}
      </div>
      <Slider
        label={p.control}
        min="10"
        max="60"
        value={limit}
        shown={`${limit} €`}
        onChange={(e) => setLimit(Number(e.target.value))}
      />
      <p className="result" aria-live="polite">
        {count ? p.result(count) : p.none}
      </p>
    </Project>
  );
}

/* ---------- DataCare: agenda settimanale ---------- */
const HOURS = ['09:00', '10:00', '11:00', '15:00', '16:00'];
const BOOKED = [0, 3, 6, 7, 11, 14, 15, 18, 22];

function DataCare() {
  const { t } = useLanguage();
  const p = t.projects.datacare;
  const [booked, setBooked] = useState(() => new Set(BOOKED));

  const toggle = (slot) =>
    setBooked((prev) => {
      const next = new Set(prev);
      if (!next.delete(slot)) next.add(slot);
      return next;
    });

  return (
    <Project id="datacare">
      <div className="agenda" role="group" aria-label={p.gridAria}>
        <span />
        {p.days.map((d) => (
          <span key={d} aria-hidden="true">
            {d}
          </span>
        ))}
        {HOURS.map((hour, r) => [
          <span key={hour} aria-hidden="true">
            {hour}
          </span>,
          ...p.days.map((d, c) => {
            const slot = r * p.days.length + c;
            return (
              <button
                key={slot}
                type="button"
                aria-pressed={booked.has(slot)}
                aria-label={`${d} ${hour}`}
                onClick={() => toggle(slot)}
              />
            );
          }),
        ])}
      </div>
      <p className="result" aria-live="polite">
        {p.result(booked.size)}
      </p>
    </Project>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  return (
    <section id="progetti" aria-labelledby="progetti-title">
      <div className="projects-head band">
        <div className="wrap">
          <h2 id="progetti-title">{t.projects.title}</h2>
        </div>
      </div>
      <Nanos />
      <Steam />
      <DataCare />
    </section>
  );
}
