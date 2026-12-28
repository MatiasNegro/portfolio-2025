import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { LANGUAGES, LINKS, translations } from './i18n/translations.js';

const SITE = 'https://matiasnegro.com';
const LOCALES = { it: 'it_IT', en: 'en_US', es: 'es_ES' };

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Chi è Matias Negro, in una forma che i motori di ricerca leggono senza interpretare. */
function person(lang, url) {
  const t = translations[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    inLanguage: lang,
    name: t.title,
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE}/#matias-negro`,
      name: 'Matias Negro',
      url: `${SITE}/`,
      jobTitle: t.hero.role,
      description: t.description,
      worksFor: { '@type': 'Organization', name: 'CSD Srl' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Università degli Studi di Bergamo', url: 'https://www.unibg.it' },
      knowsLanguage: ['it', 'es', 'en'],
      knowsAbout: [...new Set(t.layers.flatMap((l) => [l.title, ...l.tools]))],
      sameAs: [LINKS.linkedin.href, LINKS.github.href],
    },
  };
}

function head(lang, url) {
  const t = translations[lang];
  const title = escape(t.title);
  const description = escape(t.description);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...LANGUAGES.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${SITE}${l.path}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}/en/" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:site_name" content="Matias Negro" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="${LOCALES[lang]}" />`,
    `<meta property="og:image" content="${SITE}/og-${lang}.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(person(lang, url)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}

/** Una pagina per lingua: [indirizzo, testa, corpo]. */
export const pages = () =>
  LANGUAGES.map(({ code, path }) => ({
    lang: code,
    path,
    head: head(code, SITE + path),
    body: renderToString(
      <React.StrictMode>
        <App lang={code} />
      </React.StrictMode>
    ),
  }));

export const sitemap = () => {
  const alternates = [...LANGUAGES.map((l) => [l.code, l.path]), ['x-default', '/en/']]
    .map(([code, path]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${SITE}${path}"/>`)
    .join('\n');
  const urls = LANGUAGES.map((l) => `  <url>\n    <loc>${SITE}${l.path}</loc>\n${alternates}\n  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
};
