import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Experience() {
  const { t } = useLanguage();
  const s = t.experience;

  return (
    <section className="section" id="esperienza" aria-labelledby="esperienza-title">
      <div className="section-head" data-reveal>
        <span className="section-num">{s.num}</span>
        <h2 id="esperienza-title">{s.title}</h2>
        <span className="section-tag">{s.tag}</span>
      </div>

      <div className="entries">
        {s.items.map((job) => (
          <article className="entry" key={job.id} data-reveal>
            <div className="entry-side">{job.period}</div>
            <div className="entry-body">
              <h3>{job.role}</h3>
              <p className="entry-org">{job.company}</p>
              <p className="entry-desc">{job.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
