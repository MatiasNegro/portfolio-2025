import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../hooks/ThemeContext.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { EMAIL, LINKS } from '../i18n/translations.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import { MAX_RATE, MIN_RATE } from '../scene/simulation.js';
import { NODES, isNarrow } from '../scene/layout.js';
import { IncidentButton, IncidentSteps } from './Incident.jsx';
import NodeTag from './NodeTag.jsx';

const START_RATE = 3;

/**
 * Carica il modello 3D. Subito dopo una pubblicazione il file può non essere
 * ancora arrivato su tutti i server: si riprova un paio di volte.
 */
async function loadScene(waits = [1500, 5000]) {
  try {
    return await import('../scene/createScene.js');
  } catch (error) {
    if (!waits.length) throw error;
    await new Promise((resolve) => setTimeout(resolve, waits[0]));
    return loadScene(waits.slice(1));
  }
}

/**
 * Apertura e competenze: un unico modello 3D resta fisso mentre i pannelli
 * scorrono, e la camera entra nel livello di cui si sta parlando.
 */
export default function System() {
  const { t } = useLanguage();
  const h = t.hero;
  const { theme } = useTheme();
  const still = useMediaQuery('(prefers-reduced-motion: reduce)');

  const root = useRef(null);
  const canvas = useRef(null);
  const labels = useRef({});
  const scene = useRef(null);

  const [stats, setStats] = useState(null); // null finché il modello non è pronto
  const [rate, setRate] = useState(START_RATE);
  const [wanted, setPlaying] = useState(null); // null finché non si tocca il pulsante
  const playing = wanted ?? !still;
  /** Fascia libera per il modello: sopra al testo se è stretto, a fianco se è largo. */
  const freeBox = ({ w, h: height }) => {
    const bar = document.querySelector('.topbar').offsetHeight;
    if (!isNarrow(w, height)) {
      // In basso i comandi arrivano fin sotto al modello solo se lo schermo è piccolo
      const controls = height <= 480 ? 10 : height <= 720 ? 90 : w < 1200 ? 150 : 28;
      return { top: bar + 50, bottom: height - controls };
    }
    const card = root.current.querySelector('.card').getBoundingClientRect().top;
    return { top: bar + 6, bottom: Math.max(card - root.current.getBoundingClientRect().top - 6, bar + 120) };
  };

  const latest = useRef({});
  latest.current = { theme, rate, playing };

  useEffect(() => {
    let cancelled = false;
    const onScroll = () => {
      const { top } = root.current.getBoundingClientRect();
      const panel = root.current.querySelector('.panel').offsetHeight;
      const shot = -top / panel || 0;
      root.current.toggleAttribute('data-close', shot > 0.35); // vela il modello sotto il testo
      root.current.style.setProperty('--intro', Math.min(Math.max(1.15 - shot * 2.6, 0), 1).toFixed(2));
      scene.current?.setShot(shot);
    };

    // three.js arriva dopo il testo, in un file a parte
    loadScene()
      .then(({ createScene }) => {
        if (cancelled) return;
        scene.current = createScene({
          canvas: canvas.current,
          labels: labels.current,
          theme: latest.current.theme,
          running: latest.current.playing,
          onStats: setStats,
          freeBox,
        });
        scene.current.setRate(latest.current.rate);
        onScroll();
      })
      .catch(() => {
        /* senza WebGL restano testo e competenze */
      });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelled = true;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  // La console compare con le prime metriche e i testi cambiano con la lingua
  const ready = stats !== null;
  useEffect(() => {
    scene.current?.refit();
  }, [ready, t]);

  // Le graffe servono: un effetto non deve restituire nulla che non sia una
  // funzione di pulizia, altrimenti React prova a eseguirlo e la pagina cade
  useEffect(() => {
    scene.current?.setTheme(theme);
  }, [theme]);
  useEffect(() => {
    scene.current?.setRate(rate);
  }, [rate]);
  useEffect(() => {
    scene.current?.setPlaying(playing);
  }, [playing]);

  return (
    <section className="system" ref={root}>
      <div className="stage" aria-hidden="true">
        <canvas ref={canvas} />
        {Object.keys(NODES).map((id) => (
          <NodeTag
            key={id}
            id={id}
            name={h.nodes[id][0]}
            text={h.nodes[id][1]}
            stat={stats?.[id]}
            attach={(el) => {
              if (el) labels.current[id] = el;
            }}
          />
        ))}
      </div>

      <div className="panels band">
        <div className="panel intro">
          <div className="card">
            <h1>Matias Negro</h1>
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

          {stats && (
            <div className="console">
              <label>
                <span>
                  {h.traffic} <output>{rate} {h.perSecond}</output>
                </span>
                <input
                  id="traffico"
                  type="range"
                  min={MIN_RATE}
                  max={MAX_RATE}
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                />
              </label>
              <dl>
                <div>
                  <dt>{h.instances}</dt>
                  <dd>{stats.services.value}</dd>
                </div>
                <div>
                  <dt>{h.pieces}</dt>
                  <dd>{stats.plc.value}</dd>
                </div>
                <div>
                  <dt>{h.broker}</dt>
                  <dd>{stats.kafka.value}</dd>
                </div>
              </dl>
              <div className="actions">
                <button type="button" onClick={() => scene.current.killBusiest()}>
                  {h.kill}
                </button>
                <IncidentButton incident={stats.incident} onTrigger={() => scene.current.triggerAnomaly()} />
                <button type="button" onClick={() => setPlaying(!playing)}>
                  {playing ? h.pause : h.play}
                </button>
              </div>
              <div className="below">
                {stats.incident ? <IncidentSteps incident={stats.incident} /> : <p>{h.note}</p>}
              </div>
            </div>
          )}
        </div>

        {t.layers.map((layer, i) => (
          <div className="panel" key={i}>
            <div className="card">
              <h2>{layer.title}</h2>
              <p className="lead">{layer.text}</p>
              <ul className="tools">
                {layer.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
              {/* Il guasto si può provocare anche guardando la linea da vicino */}
              {i === 0 && stats && (
                <div className="below">
                  <IncidentButton incident={stats.incident} onTrigger={() => scene.current.triggerAnomaly()} />
                  <IncidentSteps incident={stats.incident} />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
