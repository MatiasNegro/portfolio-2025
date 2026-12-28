import { useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { EMAIL, LINKS } from '../i18n/translations.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import { useSequencer } from '../hooks/useSequencer.js';

const NAME = [...'Matias Negro'];

const PATTERN = [
  'x.x.x.x.x.x.x.xx', // hi-hat
  '...x......x...x.', // tom
  '....x..x.x..x...', // rullante
  'x.x...x...x..x..', // cassa
].map((lane) => [...lane].map((c) => c === 'x'));

const REST = 420; // peso del nome a riposo
const HIT = [560, 720, 850, 980]; // peso raggiunto con 1, 2, 3, 4 colpi insieme

export default function Hero() {
  const { t } = useLanguage();
  const h = t.hero;
  const steps = useMediaQuery('(max-width: 700px)') ? 8 : 16;

  const [grid, setGrid] = useState(PATTERN);
  const [cursor, setCursor] = useState([0, 0]); // roving tabindex
  const seq = useRef(null);
  const name = useRef(null);

  // Le animazioni di ogni passo vanno dirette sul DOM: a 6 passi al secondo
  // non serve far ripassare tutto da React.
  const onStep = (step) => {
    const lamps = seq.current.querySelectorAll('.lamp');
    lamps.forEach((lamp, i) => lamp.classList.toggle('on', i === step));

    const hits = seq.current.querySelectorAll(`[data-step="${step}"][aria-pressed="true"]`);
    hits.forEach((cell) =>
      cell.animate([{ transform: 'scale(1.16)' }, { transform: 'scale(1)' }], {
        duration: 320,
        easing: 'cubic-bezier(.2,.8,.3,1)',
      })
    );

    if (!hits.length) return;
    const at = Math.round((step / (steps - 1)) * (NAME.length - 1));
    [...name.current.children].forEach((letter, i) => {
      const near = Math.abs(i - at);
      if (near > 1) return;
      const peak = REST + (HIT[hits.length - 1] - REST) / (near + 1);
      letter.animate([{ fontWeight: peak }, { fontWeight: REST }], { duration: 620, easing: 'ease-out' });
    });
  };

  const { playing, setPlaying, sound, toggleSound, preview } = useSequencer({
    grid,
    steps,
    onStep,
    rootRef: seq,
  });

  const toggle = (lane, step) => {
    if (!grid[lane][step]) preview(lane);
    setGrid((g) => g.map((row, i) => (i === lane ? row.map((v, j) => (j === step ? !v : v)) : row)));
    setCursor([lane, step]);
  };

  const onKeyDown = (e) => {
    const move = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
    if (!move) return;
    e.preventDefault();
    const lane = (cursor[0] + move[0] + 4) % 4;
    const step = (Math.min(cursor[1], steps - 1) + move[1] + steps) % steps;
    setCursor([lane, step]);
    seq.current.querySelector(`[data-lane="${lane}"][data-step="${step}"]`).focus();
  };

  const range = Array.from({ length: steps }, (_, i) => i);
  const tabStep = Math.min(cursor[1], steps - 1);

  return (
    <section className="hero band" id="contenuto">
      <div className="wrap">
        <h1 aria-label="Matias Negro">
          <span ref={name} aria-hidden="true">
            {NAME.map((c, i) => (
              <span key={i}>{c === ' ' ? '\u00a0' : c}</span>
            ))}
          </span>
        </h1>

        <div
          className="seq"
          ref={seq}
          role="group"
          aria-label={h.seqAria}
          style={{ '--steps': steps }}
          onKeyDown={onKeyDown}
        >
          {range.map((s) => (
            <i className="lamp" key={s} />
          ))}
          <i />
          {grid.map((lane, l) => [
            ...range.map((s) => (
              <button
                key={`${l}-${s}`}
                type="button"
                className={`cell g${Math.floor(s / 4)}`}
                style={{ '--i': l + s }}
                data-lane={l}
                data-step={s}
                aria-pressed={lane[s]}
                aria-label={`${h.lanes[l]}, ${h.step} ${s + 1}`}
                tabIndex={cursor[0] === l && tabStep === s ? 0 : -1}
                onClick={() => toggle(l, s)}
              />
            )),
            <span className="lane" key={`lane-${l}`}>
              {h.lanes[l]}
            </span>,
          ])}
        </div>

        <div className="hero-text">
          <div>
            <p className="role">{h.role}</p>
            <p className="lead">{h.lead}</p>
            <p className="links">
              <a className="button" href={LINKS.cv} target="_blank" rel="noreferrer">
                {h.cv}
              </a>
              <a href={`mailto:${EMAIL}`}>Email</a>
              <a href={LINKS.github.href} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={LINKS.linkedin.href} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </p>
          </div>
          <div className="beat">
            <p>{h.beat}</p>
            <p className="links">
              <button type="button" className="button ghost" onClick={toggleSound}>
                {sound ? h.soundOff : h.soundOn}
              </button>
              <button type="button" className="button ghost" onClick={() => setPlaying((p) => !p)}>
                {playing ? h.pause : h.play}
              </button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
