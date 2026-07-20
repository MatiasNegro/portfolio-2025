import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Projects() {
  const { t } = useLanguage();
  const s = t.projects;

  return (
    <section className="section" id="progetti" aria-labelledby="progetti-title">
      <div className="section-head" data-reveal>
        <span className="section-num">{s.num}</span>
        <h2 id="progetti-title">{s.title}</h2>
        <span className="section-tag">{s.tag}</span>
      </div>

      <div className="entries">
        {s.items.map((project) => (
          <article className="entry" key={project.id} data-reveal>
            <div className="entry-side">
              <span className="code">{project.code}</span>
            </div>
            <div className="entry-body">
              <span className="entry-type">{project.type}</span>
              <h3>{project.name}</h3>
              <p className="entry-desc">{project.description}</p>
              <p className="entry-tech">
                <strong>{project.tech}</strong>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
