import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Masthead() {
  const { t } = useLanguage();
  const m = t.masthead;

  return (
    <section className="masthead" id="top">
      <div className="masthead-overline" data-reveal>
        <span>{m.overlineLeft}</span>
        <span>{m.overlineRight}</span>
      </div>

      <h1 data-reveal>
        <span className="h1-line">{m.firstName}</span>
        <span className="h1-line">
          <em>{m.lastName}</em>
          <span className="h1-dot">.</span>
        </span>
      </h1>

      <p className="role" data-reveal>
        {m.role}
      </p>

      <div className="meta-strip" data-reveal>
        {m.meta.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <p className="bio" data-reveal>
        {m.bio}
      </p>

      <ul className="quicklinks" data-reveal>
        <li>
          <a className="u-link" href="mailto:matiasnegro@outlook.it">
            Email <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </li>
        <li>
          <a className="u-link" href="/CV_EN.pdf" target="_blank" rel="noreferrer">
            {m.cvLabel} <ArrowDown size={14} className="icon-down" aria-hidden="true" />
          </a>
        </li>
        <li>
          <a className="u-link" href="https://github.com/MatiasNegro" target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </li>
        <li>
          <a className="u-link" href="https://linkedin.com/in/matias-negro" target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </li>
      </ul>
    </section>
  );
}
