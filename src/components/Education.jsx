import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Education() {
  const { t } = useLanguage();
  const s = t.education;

  return (
    <section className="section" id="formazione" aria-labelledby="formazione-title">
      <div className="section-head" data-reveal>
        <span className="section-num">{s.num}</span>
        <h2 id="formazione-title">{s.title}</h2>
        <span className="section-tag">{s.tag}</span>
      </div>

      <div className="entries">
        {s.items.map((item) => (
          <article className="entry" key={item.id} data-reveal>
            <div className="entry-side">{item.period}</div>
            <div className="entry-body">
              <h3>{item.title}</h3>
              <p className="entry-org">{item.school}</p>
              <p className="entry-note">{item.note}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
