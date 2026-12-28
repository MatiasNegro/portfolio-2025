import { useEffect, useReducer, useRef } from 'react';

/**
 * Fa avanzare uno stato mutabile a ogni fotogramma e ridisegna il componente.
 * Si ferma fuori dallo schermo; con il movimento ridotto non parte mai.
 *
 * @param rootRef elemento osservato
 * @param step    (dt) => void, aggiorna lo stato
 */
export function useAnimation(rootRef, step) {
  const [, redraw] = useReducer((n) => n + 1, 0);
  const latest = useRef(step);
  latest.current = step;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame = 0;
    let last = 0;
    const tick = (now) => {
      const dt = Math.min(Math.max(now - last, 0) / 1000, 0.05);
      last = now;
      latest.current(dt);
      redraw();
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (!e.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    io.observe(rootRef.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [rootRef]);

  return redraw;
}
