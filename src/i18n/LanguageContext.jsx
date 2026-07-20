import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from './translations.js';

const STORAGE_KEY = 'mn-portfolio-lang';

const LanguageContext = createContext(null);

function getInitialLanguage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && translations[stored]) return stored;
  } catch {
    /* localStorage non disponibile */
  }
  const nav = navigator.language?.slice(0, 2);
  return translations[nav] ? nav : 'it';
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLanguage);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* localStorage non disponibile */
    }
    document.documentElement.lang = lang;
    document.title = translations[lang].title;

    // Breve dissolvenza del contenuto al cambio lingua (senza smontare i componenti)
    const root = document.documentElement;
    root.classList.remove('lang-swap');
    void root.offsetWidth; // forza il reflow per riavviare l'animazione
    root.classList.add('lang-swap');
  }, [lang]);

  const value = { lang, setLang, t: translations[lang] };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage deve essere usato dentro LanguageProvider');
  return ctx;
}
