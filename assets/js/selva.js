// Efectos amazónicos: hojas de palmera que se mecen, luciérnagas, ondas de río y neblina.
// Todo dibujado en el navegador (sin imágenes externas). Respeta "reducir movimiento".
(() => {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const movil = innerWidth < 800;
  const NS = 'http://www.w3.org/2000/svg';

  /* ---------- hoja de palmera (fronda) generada ---------- */
  function fronda({ largo = 420, hojas = 22, curva = 0.35, color = 'currentColor' } = {}) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${largo} ${largo * 0.62}`);
    svg.setAttribute('aria-hidden', 'true');
    const g = document.createElementNS(NS, 'g'); g.setAttribute('fill', color); g.setAttribute('stroke', color);
    // tallo curvo (bezier cuadrática)
    const p0 = [8, largo * 0.5], p1 = [largo * 0.5, largo * (0.5 - curva * 0.6)], p2 = [largo - 6, largo * 0.42];
    const punto = t => [
      (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
      (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]];
    const tallo = document.createElementNS(NS, 'path');
    tallo.setAttribute('d', `M${p0} Q${p1} ${p2}`); tallo.setAttribute('fill', 'none'); tallo.setAttribute('stroke-width', '4');
    tallo.setAttribute('stroke-linecap', 'round'); g.appendChild(tallo);
    for (let i = 1; i <= hojas; i++) {
      const t = i / (hojas + 1), [x, y] = punto(t), [x2, y2] = punto(Math.min(1, t + 0.01));
      const ang = Math.atan2(y2 - y, x2 - x);
      const L = largo * 0.3 * Math.sin(Math.PI * (0.15 + t * 0.85)) + 14;
      [-1, 1].forEach(lado => {
        const a = ang + lado * (0.95 - t * 0.35);
        const ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L + L * 0.18;
        const ancho = 5 + 7 * (1 - t);
        const nx = Math.cos(a + Math.PI / 2) * ancho, ny = Math.sin(a + Math.PI / 2) * ancho;
        const mx = (x + ex) / 2, my = (y + ey) / 2;
        const hoja = document.createElementNS(NS, 'path');
        hoja.setAttribute('d', `M${x},${y} Q${mx + nx},${my + ny} ${ex},${ey} Q${mx - nx * 0.4},${my - ny * 0.4} ${x},${y}Z`);
        hoja.setAttribute('stroke-width', '0');
        g.appendChild(hoja);
      });
    }
    svg.appendChild(g);
    return svg;
  }

  /* ---------- marco de hojas en la portada ---------- */
  const hero = document.querySelector('.hero');
  if (hero) {
    const marco = document.createElement('div'); marco.className = 'hojas'; marco.setAttribute('aria-hidden', 'true');
    const conf = [
      { cls: 'h1', largo: 520, hojas: 24, curva: 0.4 },
      { cls: 'h2', largo: 380, hojas: 18, curva: 0.3 },
      { cls: 'h3', largo: 460, hojas: 22, curva: 0.45 },
      { cls: 'h4', largo: 300, hojas: 15, curva: 0.25 },
    ];
    conf.slice(0, movil ? 3 : 4).forEach(c => {
      const w = document.createElement('div'); w.className = 'hoja ' + c.cls;
      w.appendChild(fronda(c)); marco.appendChild(w);
    });
    hero.prepend(marco);
  }

  /* ---------- ondas de río entre secciones ---------- */
  const ola = () => {
    const d = document.createElement('div'); d.className = 'ola'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<svg viewBox="0 0 1200 40" preserveAspectRatio="none"><path d="M0 20 Q 75 0 150 20 T 300 20 T 450 20 T 600 20 T 750 20 T 900 20 T 1050 20 T 1200 20"/><path class="o2" d="M0 26 Q 75 10 150 26 T 300 26 T 450 26 T 600 26 T 750 26 T 900 26 T 1050 26 T 1200 26"/></svg>';
    return d;
  };
  ['#pueblo', '#comidas', '#lugares', '#economia', '#galeria'].forEach(sel => {
    const s = document.querySelector(sel); if (s) s.before(ola());
  });

  /* ---------- iconos de Historia: se dibujan al aparecer ---------- */
  const hitos = document.querySelectorAll('.hito');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { threshold: 0.35 });
    hitos.forEach(h => io.observe(h));
  } else hitos.forEach(h => h.classList.add('visto'));

  /* ---------- luciérnagas ---------- */
  if (quieto) return;
  const cv = document.createElement('canvas'); cv.className = 'luciernagas'; cv.setAttribute('aria-hidden', 'true');
  document.body.prepend(cv);
  const ctx = cv.getContext('2d');
  let W, H, dpr = Math.min(devicePixelRatio || 1, 2);
  const tam = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  tam(); addEventListener('resize', tam);
  const N = movil ? 16 : 34;
  const bichos = Array.from({ length: N }, () => ({
    x: Math.random() * W, y: Math.random() * H, r: 1.2 + Math.random() * 1.8,
    vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.2,
    f: Math.random() * Math.PI * 2, vf: 0.01 + Math.random() * 0.025,
  }));
  let corriendo = true;
  document.addEventListener('visibilitychange', () => { corriendo = !document.hidden; if (corriendo) requestAnimationFrame(dibujar); });
  function dibujar() {
    if (!corriendo) return;
    ctx.clearRect(0, 0, W, H);
    const claro = document.documentElement.dataset.tema === 'claro';
    for (const b of bichos) {
      b.f += b.vf; b.x += b.vx + Math.sin(b.f * 0.7) * 0.15; b.y += b.vy + Math.cos(b.f * 0.5) * 0.12;
      if (b.x < -10) b.x = W + 10; if (b.x > W + 10) b.x = -10; if (b.y < -10) b.y = H + 10; if (b.y > H + 10) b.y = -10;
      const brillo = Math.max(0, Math.sin(b.f)) ** 2;
      if (brillo < 0.02) continue;
      const rad = b.r * 7;
      const gr = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, rad);
      const c = claro ? '180,120,20' : '214,255,120';
      gr.addColorStop(0, `rgba(${c},${0.9 * brillo})`); gr.addColorStop(0.25, `rgba(${c},${0.35 * brillo})`); gr.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(b.x, b.y, rad, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(dibujar);
  }
  requestAnimationFrame(dibujar);
})();
