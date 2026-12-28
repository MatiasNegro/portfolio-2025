import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Education() {
  const { t } = useLanguage();
  const e = t.education;

  return (
    <section className="section band education" id="formazione" aria-labelledby="formazione-title">
      <div className="wrap">
        <h2 id="formazione-title">{e.title}</h2>
        <div className="master">
          <p className="grade">
            109<small>/110</small>
          </p>
          <div>
            <h3>{e.master.title}</h3>
            <p className="org">{e.master.org}</p>
            <p>{e.master.text}</p>
          </div>
          <p>{e.bio}</p>
        </div>
        <ol className="rows">
          {e.items.map((item) => (
            <li key={item.title}>
              <p className="period">{item.period}</p>
              <div>
                <h3>{item.title}</h3>
                <p className="org">{item.org}</p>
              </div>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
