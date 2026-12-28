import { useTheme } from '../hooks/ThemeContext.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { LANGUAGES } from '../i18n/translations.js';
import Logo from './Logo.jsx';

export default function TopBar() {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  // Niente id="top" qui: la barra è sempre in vista e il link #top non farebbe
  // nulla. Senza un elemento con quel nome, il browser torna a inizio pagina.
  return (
    <header className="topbar band">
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
        <div className="langs" role="group" aria-label={t.settings}>
          {LANGUAGES.map((l) => (
            <button key={l.code} type="button" aria-pressed={l.code === lang} onClick={() => setLang(l.code)}>
              {l.label}
            </button>
          ))}
          <button type="button" className="theme" aria-label={t.theme[theme]} title={t.theme[theme]} onClick={toggleTheme}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              {theme === 'dark' ? (
                <path d="M10 6.200a3.800 3.800 0 1 0 0 7.600 3.800 3.800 0 0 0 0-7.600zM10 1.500v2M10 16.500v2M1.500 10h2M16.500 10h2M4 4l1.400 1.400M14.600 14.600L16 16M16 4l-1.400 1.400M5.400 14.600L4 16" />
              ) : (
                <path d="M16.800 11.800A7.200 7.200 0 0 1 8.200 3.200a7.200 7.200 0 1 0 8.600 8.600z" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
