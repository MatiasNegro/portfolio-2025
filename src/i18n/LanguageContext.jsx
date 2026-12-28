import { createContext, useContext, useEffect, useState } from 'react';
import { LANGUAGES, translations } from './translations.js';

const STORAGE_KEY = 'mn-portfolio-lang'; // letta anche da index.html, vedi sotto

const LanguageContext = createContext(null);

const fromPath = () => LANGUAGES.find((l) => l.path !== '/' && `${location.pathname}/`.startsWith(l.path))?.code ?? 'it';

/**
 * La lingua la decide l'indirizzo, mai il browser: Google naviga in inglese e
 * su ogni pagina deve trovare la lingua che quella pagina dichiara. A chi torna
 * sulla home, index.html riapre la lingua scelta l'ultima volta.
 */
export function LanguageProvider({ children, initial }) {
  const [lang, setCurrent] = useState(() => initial ?? fromPath());
  const [native, setNative] = useState(null); // lingua del browser, se il sito ce l'ha

  useEffect(() => {
    const code = navigator.language?.slice(0, 2);
    if (translations[code]) setNative(code);
    const onBack = () => setCurrent(fromPath());
    window.addEventListener('popstate', onBack);
    return () => window.removeEventListener('popstate', onBack);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translations[lang].title;
  }, [lang]);

  /** Cambia lingua e indirizzo senza ricaricare: il modello 3D continua a girare. */
  const setLang = (code) => {
    if (code === lang) return;
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      /* localStorage non disponibile */
    }
    history.pushState(null, '', LANGUAGES.find((l) => l.code === code).path);
    setCurrent(code);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, native, t: translations[lang] }}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage deve essere usato dentro LanguageProvider');
  return ctx;
}
