import { useEffect, useRef, useState } from 'react';
import { createKit } from '../audio/kit.js';

const BPM = 92;
const STEP_SECONDS = 60 / BPM / 4;
const LOOKAHEAD = 0.12; // secondi programmati in anticipo, così l'audio non sbanda

/**
 * Clock del sequencer. Senza suono usa performance.now(); con il suono usa
 * l'orologio dell'AudioContext, che è preciso al campione.
 *
 * @param grid    griglia [corsia][passo] di booleani
 * @param steps   passi per giro (8 su telefono, 16 altrove)
 * @param onStep  chiamata in un frame di animazione, quando il passo suona
 * @param rootRef elemento osservato: fuori dallo schermo il clock si ferma
 */
export function useSequencer({ grid, steps, onStep, rootRef }) {
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [sound, setSound] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);
  const running = playing && onScreen && !tabHidden;
  const kit = useRef(null);
  const live = useRef({});
  live.current = { grid, steps, onStep };

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(rootRef.current);
    const onHide = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onHide);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onHide);
    };
  }, [rootRef]);

  useEffect(() => () => kit.current?.ctx.close(), []);

  useEffect(() => {
    if (!running) return undefined;
    const audio = sound ? kit.current : null;
    const now = () => (audio ? audio.ctx.currentTime : performance.now() / 1000);
    const queue = [];
    let step = 0;
    let next = now() + 0.1;
    let frame;

    const schedule = () => {
      const { grid: g, steps: n } = live.current;
      // Dopo una lunga pausa del browser si riparte da adesso, senza recuperare
      if (next < now() - 0.5) next = now() + 0.05;
      while (next < now() + LOOKAHEAD) {
        step %= n;
        if (audio) g.forEach((lane, i) => lane[step] && audio.hit(i, next));
        queue.push([step, next]);
        next += STEP_SECONDS;
        step += 1;
      }
    };
    const draw = () => {
      while (queue.length && queue[0][1] <= now()) live.current.onStep(queue.shift()[0]);
      frame = requestAnimationFrame(draw);
    };

    schedule();
    const timer = setInterval(schedule, 25);
    frame = requestAnimationFrame(draw);
    return () => {
      clearInterval(timer);
      cancelAnimationFrame(frame);
    };
  }, [running, sound]);

  const toggleSound = async () => {
    if (sound) {
      setSound(false);
      return;
    }
    try {
      kit.current ??= createKit();
      await kit.current.ctx.resume();
      setSound(true);
      setPlaying(true);
    } catch {
      /* audio non disponibile: la drum machine resta visiva */
    }
  };

  /** Fa sentire subito il colpo appena acceso, se il suono è attivo. */
  const preview = (lane) => {
    if (sound && !playing) kit.current.hit(lane, kit.current.ctx.currentTime);
  };

  return { playing, setPlaying, sound, toggleSound, preview };
}
