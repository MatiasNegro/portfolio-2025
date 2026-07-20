import { useEffect } from 'react';

/**
 * Osserva tutti gli elementi [data-reveal] e aggiunge .is-visible
 * quando entrano nel viewport. Riesegue al cambio lingua perché
 * i testi (e quindi le altezze) cambiano.
 */
export function useReveal(lang) {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -4% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lang]);
}
