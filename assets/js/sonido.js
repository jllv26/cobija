// Sonido generado en el navegador (Web Audio): sin archivos ni derechos de autor.
// Río + aves + grillos + guacamayo + marimba suave, y efectos al tocar. Apagado hasta que la persona lo activa.
const SONIDO = (() => {
  let ctx = null, master = null, activo = false, timers = [];
  const ESCALA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5]; // pentatónica alegre

  function iniciar() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    // Río: ruido marrón filtrado, con oleaje lento
    const n = ctx.sampleRate * 4, buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
    let ult = 0;
    for (let i = 0; i < n; i++) { const b = Math.random() * 2 - 1; ult = (ult + 0.02 * b) / 1.02; d[i] = ult * 3.5; }
    const rio = ctx.createBufferSource(); rio.buffer = buf; rio.loop = true;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
    const g = ctx.createGain(); g.gain.value = 0.35;
    const lfo = ctx.createOscillator(), lfoG = ctx.createGain(); lfo.frequency.value = 0.12; lfoG.gain.value = 0.12;
    lfo.connect(lfoG); lfoG.connect(g.gain); lfo.start();
    rio.connect(lp); lp.connect(g); g.connect(master); rio.start();
    return true;
  }

  function tono(f, t, dur, vol, tipo = 'sine', hasta) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = tipo; o.frequency.setValueAtTime(f, t);
    if (hasta) o.frequency.exponentialRampToValueAtTime(hasta, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }
  function ave() {
    if (!activo) return;
    const t = ctx.currentTime, base = 2200 + Math.random() * 1600, veces = 2 + (Math.random() * 3 | 0);
    for (let i = 0; i < veces; i++) tono(base, t + i * 0.13, 0.09, 0.05, 'sine', base * 1.5);
    timers.push(setTimeout(ave, 2500 + Math.random() * 5000));
  }
  function grillo() {
    if (!activo) return;
    const t = ctx.currentTime, f = 4200 + Math.random() * 900, n = 3 + (Math.random() * 4 | 0);
    for (let i = 0; i < n; i++) tono(f, t + i * 0.06, 0.035, 0.018, 'square');
    timers.push(setTimeout(grillo, 700 + Math.random() * 1600));
  }
  function guacamayo() {
    if (!activo) return;
    const t = ctx.currentTime, f = 900 + Math.random() * 300;
    tono(f, t, 0.22, 0.03, 'sawtooth', f * 0.6); tono(f * 1.1, t + 0.3, 0.18, 0.025, 'sawtooth', f * 0.7);
    timers.push(setTimeout(guacamayo, 9000 + Math.random() * 9000));
  }
  function marimba() {
    if (!activo) return;
    const t = ctx.currentTime;
    const f = ESCALA[Math.random() * ESCALA.length | 0] / 2;
    tono(f, t, 0.9, 0.06, 'triangle'); tono(f * 2, t, 0.4, 0.02, 'sine');
    timers.push(setTimeout(marimba, 1800 + Math.random() * 2600));
  }

  return {
    get activo() { return activo; },
    alternar() {
      if (!ctx && !iniciar()) return false;
      activo = !activo;
      if (ctx.state === 'suspended') ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(activo ? 0.9 : 0, ctx.currentTime + 0.6);
      timers.forEach(clearTimeout); timers = [];
      if (activo) { setTimeout(ave, 800); setTimeout(marimba, 1500); setTimeout(grillo, 300); setTimeout(guacamayo, 5000); }
      return activo;
    },
    pop() { if (activo) tono(660, ctx.currentTime, 0.12, 0.12, 'sine', 990); },
    tick() { if (activo) tono(1400, ctx.currentTime, 0.04, 0.03, 'triangle'); },
    seccion() {
      if (!activo) return;
      const t = ctx.currentTime;
      [0, 2, 4].forEach((k, i) => tono(ESCALA[k], t + i * 0.09, 0.5, 0.07, 'triangle'));
    },
  };
})();
