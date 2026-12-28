import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Experience() {
  const { t } = useLanguage();
  const e = t.experience;

  return (
    <section className="section band" id="esperienza" aria-labelledby="esperienza-title">
      <div className="wrap">
        <h2 id="esperienza-title">{e.title}</h2>
        <ol className="rows">
          {e.items.map((job) => (
            <li key={job.org}>
              <p className="period">{job.period}</p>
              <div>
                <h3>{job.title}</h3>
                <p className="org">{job.org}</p>
              </div>
              <p>{job.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
