import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Projects() {
  const { t } = useLanguage();
  const p = t.projects;

  return (
    <section className="section band" id="progetti" aria-labelledby="progetti-title">
      <div className="wrap">
        <h2 id="progetti-title">{p.title}</h2>
        <ol className="rows">
          {p.items.map((item) => (
            <li key={item.name}>
              <p className="period">{item.type}</p>
              <div>
                <h3>{item.name}</h3>
                <p className="org">{item.tech}</p>
              </div>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
