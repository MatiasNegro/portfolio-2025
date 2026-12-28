import { useLanguage } from '../i18n/LanguageContext.jsx';
import { LANGUAGES } from '../i18n/translations.js';
import Logo from './Logo.jsx';

export default function TopBar() {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="topbar band" id="top">
      <a className="skip" href="#contenuto">
        {t.skip}
      </a>
      <div className="wrap">
        <a href="#top" className="home" aria-label="Matias Negro">
          <Logo />
        </a>
        <nav aria-label={t.navAria}>
          {t.nav.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="langs" role="group" aria-label="Lingua / Language / Idioma">
          {LANGUAGES.map((l) => (
            <button key={l.code} type="button" aria-pressed={l.code === lang} onClick={() => setLang(l.code)}>
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
