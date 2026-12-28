import { useLanguage } from '../i18n/LanguageContext.jsx';

const SCORE = 109;
const CELLS = Array.from({ length: 110 }, (_, i) => i);

export default function Degree() {
  const { t } = useLanguage();
  const d = t.degree;

  return (
    <section className="degree band" aria-labelledby="laurea-title">
      <div className="wrap">
        <h2 id="laurea-title">{d.title}</h2>
        <div className="score" role="img" aria-label={d.gridAria}>
          {CELLS.map((i) => (
            <i key={i} className={i < SCORE ? 'lit' : undefined} style={{ '--i': i }} />
          ))}
        </div>
        <div className="degree-text">
          <div>
            <p className="lead">{d.course}</p>
            <p>{d.bio}</p>
          </div>
          <dl>
            {d.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
