import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Index() {
  const { t } = useLanguage();

  return (
    <section className="section" id="indice" aria-labelledby="indice-title">
      <div className="section-head" data-reveal>
        <h2 id="indice-title">{t.index.title}</h2>
        <span className="section-tag">{t.index.caption}</span>
      </div>

      <nav className="index-list" aria-label={t.index.title}>
        {t.index.items.map((item, i) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="index-row"
            data-reveal
            style={{ '--reveal-delay': `${i * 60}ms` }}
          >
            <span className="index-num">{item.num}</span>
            <span className="index-title">{item.label}</span>
            <ArrowRight className="index-arrow" size={24} aria-hidden="true" />
          </a>
        ))}
      </nav>
    </section>
  );
}
