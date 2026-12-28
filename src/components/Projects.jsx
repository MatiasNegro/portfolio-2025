import { useLanguage } from '../i18n/LanguageContext.jsx';
import Nanos from './projects/Nanos.jsx';
import Steam from './projects/Steam.jsx';

const PROJECTS = [
  { id: 'nanos', Demo: Nanos },
  { id: 'steam', Demo: Steam, code: 'https://github.com/MatiasNegro/SteamDiscountAdviser' },
];

export default function Projects() {
  const { t } = useLanguage();
  const p = t.projects;

  return (
    <section className="section band" id="progetti" aria-labelledby="progetti-title">
      <div className="wrap">
        <h2 id="progetti-title">{p.title}</h2>
        {PROJECTS.map(({ id, Demo, code }) => (
          <article key={id} className="project">
            <div className="about">
              <h3>{p[id].name}</h3>
              <p className="org">{p[id].type}</p>
              <p>{p[id].text}</p>
              <p className="tech">{p[id].tech}</p>
              {code && (
                <a href={code} target="_blank" rel="noreferrer">
                  {p.code}
                </a>
              )}
            </div>
            <Demo />
          </article>
        ))}
      </div>
    </section>
  );
}
