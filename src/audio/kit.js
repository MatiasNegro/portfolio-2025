/** Batteria sintetizzata con Web Audio: nessun campione da scaricare. */
export function createKit() {
  const ctx = new AudioContext();
  const out = ctx.createGain();
  out.gain.value = 0.5;
  out.connect(ctx.destination);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;

  const envelope = (t, level, decay) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(level, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + decay);
    g.connect(out);
    return g;
  };

  const tone = (t, from, to, level, decay) => {
    const o = ctx.createOscillator();
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(to, t + decay * 0.6);
    o.connect(envelope(t, level, decay));
    o.start(t);
    o.stop(t + decay);
  };

  const hiss = (t, type, frequency, level, decay) => {
    const s = ctx.createBufferSource();
    const f = ctx.createBiquadFilter();
    s.buffer = noise;
    f.type = type;
    f.frequency.value = frequency;
    s.connect(f).connect(envelope(t, level, decay));
    s.start(t);
    s.stop(t + decay);
  };

  // Stesso ordine delle corsie: hi-hat, tom, rullante, cassa
  const voices = [
    (t) => hiss(t, 'highpass', 8000, 0.35, 0.05),
    (t) => tone(t, 190, 95, 0.7, 0.28),
    (t) => {
      hiss(t, 'bandpass', 2200, 0.9, 0.16);
      tone(t, 220, 160, 0.4, 0.1);
    },
    (t) => tone(t, 150, 45, 1, 0.35),
  ];

  return { ctx, hit: (lane, t) => voices[lane](t) };
}
