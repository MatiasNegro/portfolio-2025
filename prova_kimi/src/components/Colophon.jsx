import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Colophon() {
  const { t } = useLanguage();
  const c = t.colophon;

  return (
    <footer className="colophon">
      <div className="colophon-inner">
        <span>{c.type}</span>
        <span>{c.stack}</span>
        <span>{c.rights}</span>
        <a className="u-link to-top" href="#top">
          {c.backToTop} <ArrowUp size={13} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
