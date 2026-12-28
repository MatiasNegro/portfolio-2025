import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Skills() {
  const { t } = useLanguage();
  const s = t.skills;

  return (
    <section className="skills band" id="competenze" aria-labelledby="competenze-title">
      <div className="wrap">
        <h2 id="competenze-title">{s.title}</h2>
        {s.groups.map((group) => (
          <div className="group" key={group.label}>
            <h3>{group.label}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
