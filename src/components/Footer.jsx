import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer band">
      <div className="wrap">
        <span>Matias Negro © {new Date().getFullYear()}</span>
        <a href="#top">{t.toTop}</a>
      </div>
    </footer>
  );
}
