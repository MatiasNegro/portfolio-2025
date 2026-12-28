import { createContext, useContext, useLayoutEffect, useState } from 'react';
import { useMediaQuery } from './useMediaQuery.js';

const STORAGE_KEY = 'mn-portfolio-theme'; // letta anche da index.html, prima del primo disegno

const ThemeContext = createContext(null);

function getStoredTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : null;
  } catch {
    return null; // localStorage non disponibile
  }
}

/** Finché non si sceglie, il tema segue il dispositivo; poi vale la scelta. */
export function ThemeProvider({ children }) {
  // undefined finché non si è letta la scelta: l'HTML già pronto non la conosce,
  // e intanto vale il tema messo da index.html
  const [chosen, setChosen] = useState(undefined);
  const system = useMediaQuery('(prefers-color-scheme: dark)') ? 'dark' : 'light';
  const theme = chosen ?? system;

  useLayoutEffect(() => setChosen(getStoredTheme()), []);

  useLayoutEffect(() => {
    if (chosen === undefined) return;
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0f1317' : '#f3f5f6');
  }, [theme, chosen]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setChosen(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* localStorage non disponibile */
    }
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
