import { useLanguage } from '../i18n/LanguageContext.jsx';
import { PATH } from '../i18n/translations.js';

const FIRST_YEAR = 2018;
const now = new Date();
const TODAY = [now.getFullYear(), Math.floor(now.getMonth() / 3) + 1];
const YEARS = Array.from({ length: TODAY[0] - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i);

/** Posizione di un [anno, trimestre] sull'asse, da 0. */
const slot = ([year, quarter]) => (year - FIRST_YEAR) * 4 + quarter - 1;

export default function Path() {
  const { t } = useLanguage();
  const p = t.path;
  const slots = Array.from({ length: YEARS.length * 4 }, (_, i) => i);

  return (
    <section className="path band" id="percorso" aria-labelledby="percorso-title" style={{ '--years': YEARS.length }}>
      <div className="wrap">
        <h2 id="percorso-title">{p.title}</h2>
        <p className="years" aria-hidden="true">
          {YEARS.map((y) => (
            <span key={y}>
              <b>{Math.floor(y / 100)}</b>
              {y % 100}
            </span>
          ))}
        </p>
        <ol>
          {PATH.map(({ id, kind, from, to }) => {
            const item = p.items[id];
            const a = slot(from);
            const b = slot(to ?? TODAY);
            return (
              <li key={id} className={kind}>
                <div className="what">
                  <h3>{item.title}</h3>
                  <p>{item.org}</p>
                </div>
                <div className="when">
                  <div className="track" aria-hidden="true">
                    {slots.map((s) => (
                      <i key={s} className={s >= a && s <= b ? 'lit' : undefined} style={{ '--i': s - a }} />
                    ))}
                  </div>
                  <p className="period">
                    <b>{p[kind]}</b> {item.period}
                  </p>
                  <p>{item.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
