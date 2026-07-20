import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Marquee() {
  const { t } = useLanguage();
  // Contenuto duplicato: il track è 2x e l'animazione trasla del -50%
  const items = [...t.marquee, ...t.marquee, ...t.marquee, ...t.marquee];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span className="marquee-item" key={`${item}-${i}`}>
            {item}
            <span className="marquee-sep">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}
