import { Fragment } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Skills() {
  const { t } = useLanguage();
  const s = t.skills;

  return (
    <section className="section" id="competenze" aria-labelledby="competenze-title">
      <div className="section-head" data-reveal>
        <span className="section-num">{s.num}</span>
        <h2 id="competenze-title">{s.title}</h2>
        <span className="section-tag">{s.tag}</span>
      </div>

      <div className="entries">
        {s.groups.map((group, i) => (
          <div className="skill-row" key={group.id} data-reveal>
            <span className="skill-label">
              <span className="marker">{String(i + 1).padStart(2, '0')}</span>
              {group.label}
            </span>
            <p className="skill-items">
              {group.items.map((item, j) => (
                <Fragment key={item}>
                  {j > 0 && <span className="skill-dot"> · </span>}
                  {item}
                </Fragment>
              ))}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
