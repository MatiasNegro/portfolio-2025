import { useLanguage } from '../i18n/LanguageContext.jsx';

/**
 * Ogni progetto è un piccolo sistema: uno schema con i suoi componenti reali.
 * Nodi [x, y, larghezza, etichetta] su una tela 360×230, alti 44.
 */
const H = 44;

function Diagram({ nodes, flows, frames = [] }) {
  return (
    <svg className="diagram" viewBox="0 0 360 230" aria-hidden="true">
      {frames.map(([x, y, w, h, label]) => (
        <g key={label}>
          <rect className="frame" x={x} y={y} width={w} height={h} rx="6" />
          <text className="frame-label" x={x + 10} y={y + 19}>
            {label}
          </text>
        </g>
      ))}
      {flows.map((d) => (
        <g key={d}>
          <path className="wire" d={d} />
          <path className="flow" d={d} pathLength="100" />
        </g>
      ))}
      {nodes.map(([x, y, w, label, strong]) => (
        <g key={label} className={strong ? 'strong' : undefined}>
          <rect className="box" x={x} y={y} width={w} height={H} rx="4" />
          <text x={x + w / 2} y={y + H / 2 + 5} textAnchor="middle">
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Stacks({ labels: l }) {
  return (
    <div className="stacks" aria-hidden="true">
      <div>
        <b>{l.vm}</b>
        <i className="app">{l.app}</i>
        <i>{l.libs}</i>
        <i>{l.users}</i>
        <i>{l.kernel}</i>
        <i className="base">Hypervisor</i>
      </div>
      <div>
        <b>Unikernel</b>
        <i className="app threads">
          {l.app}
          <s />
          <s />
          <s />
          <s />
        </i>
        <i>Nanos</i>
        <i className="base">Hypervisor</i>
      </div>
    </div>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  const p = t.projects;
  const s = p.steam;

  const art = {
    nanos: <Stacks labels={p.nanos.labels} />,
    steam: (
      <Diagram
        frames={[[120, 14, 226, 202, s.labels.app]]}
        nodes={[
          [8, 94, 84, 'Steam API'],
          [150, 94, 88, s.labels.monitor, true],
          [150, 164, 88, 'Wishlist'],
          [250, 40, 84, s.labels.notify],
        ]}
        flows={['M92 116H150', 'M194 164V138', 'M238 116H292V84']}
      />
    ),
    datacare: (
      <Diagram
        frames={[[126, 58, 112, 114, 'Tomcat']]}
        nodes={[
          [8, 94, 84, 'Browser'],
          [147, 94, 70, 'PHP', true],
          [276, 94, 70, 'SQL'],
        ]}
        flows={['M92 108H147', 'M147 124H92', 'M217 108H276', 'M276 124H217']}
      />
    ),
  };

  return (
    <section className="section band" id="progetti" aria-labelledby="progetti-title">
      <div className="wrap">
        <h2 id="progetti-title">{p.title}</h2>
        <div className="projects">
          {Object.entries(art).map(([id, drawing]) => (
            <article key={id}>
              {drawing}
              <h3>{p[id].name}</h3>
              <p className="org">{p[id].type}</p>
              <p>{p[id].text}</p>
              <p className="tech">{p[id].tech}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
