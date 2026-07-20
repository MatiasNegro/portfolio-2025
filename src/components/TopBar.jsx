import { useLanguage } from '../i18n/LanguageContext.jsx';
import { LANGUAGES } from '../i18n/translations.js';

export default function TopBar() {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a href="#top" className="wordmark">
          Matias Negro <span className="star" aria-hidden="true">✳</span>
        </a>

        <nav className="topnav" aria-label={t.topbar.navAria}>
          {t.topbar.nav.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="langswitch" role="group" aria-label="Language / Lingua / Idioma">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              type="button"
              className={l.code === lang ? 'active' : ''}
              aria-pressed={l.code === lang}
              onClick={() => setLang(l.code)}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
