// Carga primero contenido.json y después arranca el sitio.
function arrancarSitio() {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tactil = matchMedia('(hover: none), (pointer: coarse)').matches;
const hayGSAP = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
const escritorio = () => innerWidth > 800;

/* ---------- contenido editable (contenido.json, se edita desde Pages CMS) ---------- */
const D = window.DATOS || {};
const cfg = { autor: D.autor, libroVisitas: D.libro_visitas };
const tomar = ruta => ruta.split('.').reduce((o, k) => (o && o[k] != null ? o[k] : ''), D);
const limpia = v => (typeof v === 'string' ? v.trim() : '');
const rutaFoto = k => { const v = limpia((D.fotos || {})[k]); return v ? v.replace(/^\/+/, '') : ''; };
$$('img[data-foto]').forEach(i => { const r = rutaFoto(i.dataset.foto); if (r) i.src = r; else i.remove(); });
$$('.ph img').forEach(i => i.addEventListener('error', () => i.closest('.ph') && i.closest('.ph').classList.add('sin-foto')));
$$('.ph').forEach(f => { if (!f.querySelector('img')) f.classList.add('sin-foto'); });
$$('.plato[data-foto]').forEach(p => { p.dataset.img = rutaFoto(p.dataset.foto); });
$$('[data-campo]').forEach(el => {
  const v = limpia(tomar(el.dataset.campo));
  if (v) { el.textContent = v; el.classList.remove('completar'); }
  else { el.hidden = true; if (el.dataset.ocultar) { const c = el.closest(el.dataset.ocultar); if (c) c.hidden = true; } }
});
$$('[data-par]').forEach(q => { if (!limpia(tomar(q.dataset.par))) q.hidden = true; });
if (!$$('#entrevistas [data-par]').some(q => !q.hidden)) {
  const s = $('#entrevistas'); if (s) s.hidden = true;
  $$('a[href="#entrevistas"]').forEach(a => { (a.closest('li') || a).hidden = true; });
}
if (limpia(cfg.autor)) $$('.autor').forEach(el => { el.textContent = cfg.autor; });

/* ---------- franjas de foto con parallax ---------- */
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger);
  $$('.banda').forEach(b => {
    gsap.fromTo($('.banda-img', b), { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: b, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from($$('figcaption > *', b), { y: 50, opacity: 0, stagger: .12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 70%' } });
  });
}

/* ---------- tema claro / oscuro ---------- */
const btnTema = $('#btn-tema');
try { const t = localStorage.getItem('cobija-tema'); if (t) root.dataset.tema = t; } catch (e) {}
btnTema.addEventListener('click', () => {
  root.dataset.tema = root.dataset.tema === 'claro' ? 'oscuro' : 'claro';
  try { localStorage.setItem('cobija-tema', root.dataset.tema); } catch (e) {}
});

/* ---------- menú ---------- */
const links = $('#nav-links'), btnMenu = $('#btn-menu'), nav = $('#nav');
btnMenu.addEventListener('click', () => {
  const ab = links.classList.toggle('abierto');
  btnMenu.setAttribute('aria-expanded', ab); btnMenu.innerHTML = ab ? '× <span class="txt-menu">Cerrar</span>' : '☰ <span class="txt-menu">Menú</span>';
});
$$('a', links).forEach(a => a.addEventListener('click', () => { links.classList.remove('abierto'); btnMenu.setAttribute('aria-expanded', false); btnMenu.innerHTML = '☰ <span class="txt-menu">Menú</span>'; }));

/* ---------- sonido ---------- */
const btnSon = $('#btn-sonido');
btnSon.addEventListener('click', () => {
  const on = SONIDO.alternar();
  btnSon.setAttribute('aria-pressed', on); btnSon.classList.toggle('on', on);
  $('.txt', btnSon).textContent = on ? 'Sonando' : 'Sonido';
});
document.addEventListener('click', e => { if (e.target.closest('a, summary, .galeria figure, .lugar')) SONIDO.pop(); });

/* ---------- galería, visor y libro de visitas ---------- */
const grid = $('#galeria-grid'), visor = $('#visor'), vImg = $('img', visor), vTxt = $('p', visor);
const fotos = (D.galeria || []).filter(g => g && limpia(g.foto));
if (fotos.length) {
  const temas = [...new Set(fotos.map(g => g.tema || 'Más fotos'))];
  if (temas.length > 1) {
    const barra = document.createElement('div'); barra.className = 'gal-filtros'; barra.setAttribute('role', 'tablist');
    ['Todas', ...temas].forEach((t, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.className = 'pill' + (i ? '' : ' on');
      b.addEventListener('click', () => {
        $$('button', barra).forEach(x => x.classList.toggle('on', x === b));
        $$('figure', grid).forEach(f => { f.hidden = t !== 'Todas' && f.dataset.tema !== t; });
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      });
      barra.appendChild(b);
    });
    grid.before(barra);
  }
  fotos.forEach(({ foto, pie = '', tema = 'Más fotos' }) => {
    const f = document.createElement('figure'); f.tabIndex = 0; f.className = 'revelar'; f.dataset.cursor = 'Ampliar'; f.dataset.tema = tema;
    const img = document.createElement('img'); img.src = foto.replace(/^\/+/, ''); img.alt = pie; img.loading = 'lazy';
    const cap = document.createElement('figcaption'); cap.textContent = pie;
    f.append(img, cap);
    const abrir = () => { vImg.src = img.src; vImg.alt = pie; vTxt.textContent = pie; visor.hidden = false; };
    f.addEventListener('click', abrir);
    f.addEventListener('keydown', e => { if (e.key === 'Enter') abrir(); });
    grid.appendChild(f);
  });
} else grid.innerHTML = '<p class="vacia">Aquí aparecerán mis fotos de Cobija.</p>';
const cerrar = () => { visor.hidden = true; };
visor.addEventListener('click', e => { if (e.target !== vImg) cerrar(); });
addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });

const libro = $('#libro');
if (cfg.libroVisitas) {
  const fr = document.createElement('iframe'); fr.src = cfg.libroVisitas; fr.loading = 'lazy'; fr.title = 'Libro de visitas';
  libro.appendChild(fr);
} else { const sv = $('#visitas'); if (sv) sv.hidden = true; $$('a[href="#visitas"]').forEach(a => { (a.closest('li') || a).hidden = true; }); }

/* ---------- foco de luz en las cajas ---------- */
$$('.caja').forEach(c => c.addEventListener('pointermove', e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
}));

/* ---------- frase que se ilumina: separar palabras ---------- */
const frase = $('.frase-scroll');
(function separar(nodo) {
  [...nodo.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(p => {
        if (!p.trim()) { frag.appendChild(document.createTextNode(p)); return; }
        const s = document.createElement('span'); s.className = 'w'; s.textContent = p; frag.appendChild(s);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) separar(n);
  });
})(frase);

/* ---------- precarga ---------- */
const pre = $('#precarga'), pc = $('#pc');
let listo = false;
function terminarCarga() {
  if (listo) return; listo = true;
  pc.textContent = '100';
  pre.classList.add('fuera');
  setTimeout(() => { pre.style.display = 'none'; }, 1100);
  entradaHero();
}
if (quieto) terminarCarga();
else {
  let n = 0;
  const t = setInterval(() => { n = Math.min(n + Math.ceil(Math.random() * 9), 99); pc.textContent = n; }, 40);
  const fin = () => { clearInterval(t); setTimeout(terminarCarga, 250); };
  if (document.readyState === 'complete') setTimeout(fin, 700); else addEventListener('load', () => setTimeout(fin, 500));
  setTimeout(() => { clearInterval(t); terminarCarga(); }, 3500);
}

/* ---------- sin GSAP: todo visible, fin ---------- */
function entradaHero() {
  if (!hayGSAP || quieto) return;
  gsap.from('.hero-titulo .linea > span', { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: .12, delay: .35 });
  gsap.from('.hero-marca, .hero-intro, .btn-mag, .hero-meta, .sello', { opacity: 0, y: 30, duration: 1, ease: 'power3.out', stagger: .08, delay: .8 });
}
if (!hayGSAP) { $$('.frase-scroll .w').forEach(w => { w.style.opacity = 1; }); }

if (hayGSAP && !quieto) {
  gsap.registerPlugin(ScrollTrigger);
  root.classList.add('anim');

  /* scroll suave */
  let lenis = null;
  if (typeof Lenis !== 'undefined' && !tactil) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href'); const dest = id === '#inicio' ? 0 : $(id);
      if (dest === null) return; e.preventDefault(); lenis.scrollTo(dest, { offset: -80, duration: 1.4 });
    }));
  }

  /* barra de progreso y menú que se esconde */
  const barra = $('.barra'); let ultY = 0;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => {
    barra.style.setProperty('--p', s.progress.toFixed(4));
    const y = s.scroll(); nav.classList.toggle('oculta', y > ultY && y > 400 && !links.classList.contains('abierto')); ultY = y;
  } });

  /* títulos de sección letra por letra */
  if (typeof SplitText !== 'undefined') {
    $$('.titulo-sec').forEach(h => {
      const sp = new SplitText(h, { type: 'chars,words', charsClass: 'ch' });
      gsap.from(sp.chars, { yPercent: 100, opacity: 0, rotate: 6, duration: .9, ease: 'expo.out', stagger: .018,
        scrollTrigger: { trigger: h, start: 'top 85%' } });
    });
  }

  /* aparición en lote */
  const lote = '.caja, .plato, .personas li, .fecha, .msg, .chat-cab, .lead, .bienv-autor, .galeria figure, .telefono, .pie-cols > div, .chips span';
  $$(lote).forEach(el => el.classList.add('revelar'));
  ScrollTrigger.batch('.revelar', { start: 'top 90%', once: true,
    onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: .08, overwrite: true }) });

  /* frase que se ilumina */
  gsap.to('.frase-scroll .w', { opacity: 1, stagger: .05, ease: 'none',
    scrollTrigger: { trigger: frase, start: 'top 80%', end: 'bottom 45%', scrub: true } });

  /* contadores */
  const fmt = new Intl.NumberFormat('es-BO');
  $$('[data-n]').forEach(el => {
    const fin = +el.dataset.n, o = { v: 0 };
    gsap.to(o, { v: fin, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => { el.textContent = fmt.format(Math.round(o.v)); } });
  });

  /* scroll horizontal fijado (historia y lugares) en pantallas grandes */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 801px)', () => {
    [['.historia', '.h-pista'], ['.lugares', '.l-pista']].forEach(([sec, pis]) => {
      const pista = $(pis), s = $(sec);
      const dist = () => Math.max(0, pista.scrollWidth - innerWidth);
      const tw = gsap.to(pista, { x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: s, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true,
          onUpdate: st => { const b = s.querySelector('.h-prog i'); if (b) b.style.setProperty('--p', st.progress.toFixed(3)); } } });
      if (sec === '.lugares') {
        $$('.lugar .ph img', pista).forEach(img => gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: 'none',
          scrollTrigger: { trigger: img.closest('.lugar'), containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } }));
      }
    });
  });

  /* palabra gigante del pie */
  gsap.from('.pie-gigante', { yPercent: 40, letterSpacing: '0.05em', ease: 'none', scrollTrigger: { trigger: '.pie', start: 'top bottom', end: 'top 30%', scrub: true } });

  /* sonido al entrar a cada sección + enlace activo */
  $$('main section[id]').forEach(s => ScrollTrigger.create({ trigger: s, start: 'top 55%', end: 'bottom 55%',
    onToggle: st => { if (!st.isActive) return; SONIDO.seccion();
      $$('a', links).forEach(a => a.classList.toggle('activo', a.getAttribute('href') === '#' + s.id)); } }));

  addEventListener('load', () => ScrollTrigger.refresh());
}

/* ---------- cursor, botón magnético e imagen flotante (solo con mouse) ---------- */
if (!tactil && !quieto) {
  const cur = $('.cursor'), txt = $('.cursor-txt');
  let cx = innerWidth / 2, cy = innerHeight / 2, x = cx, y = cy;
  addEventListener('pointermove', e => { cx = e.clientX; cy = e.clientY; cur.classList.add('activo'); }, { passive: true });
  (function mover() { x += (cx - x) * .2; y += (cy - y) * .2; cur.style.transform = `translate(${x}px, ${y}px)`; requestAnimationFrame(mover); })();
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('[data-cursor], a, button, summary');
    if (t) { cur.classList.add('grande'); txt.textContent = t.dataset.cursor || (t.tagName === 'SUMMARY' ? 'Abrir' : '→'); SONIDO.tick(); }
  });
  document.addEventListener('pointerout', e => { if (e.target.closest('[data-cursor], a, button, summary')) cur.classList.remove('grande'); });

  const mag = $('.btn-mag');
  mag.addEventListener('pointermove', e => { const r = mag.getBoundingClientRect();
    mag.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`; });
  mag.addEventListener('pointerleave', () => { mag.style.transform = ''; });
  mag.style.transition = 'transform .3s cubic-bezier(.2,.7,.1,1), background .3s';

  const flota = $('#flota'), fph = $('.ph', flota);
  let fx = 0, fy = 0, tx = 0, ty = 0;
  (function seguir() { fx += (tx - fx) * .12; fy += (ty - fy) * .12; flota.style.left = fx + 'px'; flota.style.top = fy + 'px'; requestAnimationFrame(seguir); })();
  $$('.plato').forEach(p => {
    const sum = $('summary', p);
    sum.addEventListener('pointerenter', e => {
      if (p.open) return;
      fph.dataset.label = p.dataset.label; fph.innerHTML = '';
      const i = new Image(); i.alt = ''; i.onerror = () => i.remove(); i.src = p.dataset.img; fph.appendChild(i);
      tx = fx = e.clientX; ty = fy = e.clientY; flota.classList.add('ver');
    });
    sum.addEventListener('pointermove', e => { tx = e.clientX + 120; ty = e.clientY; });
    sum.addEventListener('pointerleave', () => flota.classList.remove('ver'));
    p.addEventListener('toggle', () => { flota.classList.remove('ver'); if (hayGSAP) ScrollTrigger.refresh(); });
  });
} else {
  $$('.plato').forEach(p => p.addEventListener('toggle', () => { if (hayGSAP && !quieto) ScrollTrigger.refresh(); }));
}
}
fetch('contenido.json?v=' + Date.now(), { cache: 'no-store' })
  .then(r => (r.ok ? r.json() : {})).catch(() => ({}))
  .then(d => { window.DATOS = d || {}; arrancarSitio(); });

// video: tocar la pantalla del celular = pantalla completa
(() => {
  const v = document.querySelector('.telefono video'); if (!v) return;
  v.addEventListener('click', e => {
    if (document.fullscreenElement || document.webkitFullscreenElement) return;
    e.preventDefault();
    const fs = v.requestFullscreen || v.webkitRequestFullscreen || v.webkitEnterFullscreen;
    try { const r = fs && fs.call(v); if (r && r.catch) r.catch(() => {}); } catch (_) {}
    v.play().catch(() => {});
  });
})();

// ventana con más información de cada lugar
(() => {
  const modal = document.getElementById('ficha-lugar'); if (!modal) return;
  const DATOS = [
    ['Une Cobija (Bolivia) con Brasiléia (Acre, Brasil).', 'Cruza el río Acre y se pasa a pie, en moto o en auto.', 'Por aquí se mueve el comercio diario entre los dos países.', 'Del lado boliviano te recibe el arco «Bienvenido a Cobija, la Perla del Acre».'],
    ['Batalla de Bahía: 11 de octubre de 1902, en la Guerra del Acre.', 'La Columna Porvenir, formada por civiles, defendió el lugar.', 'La tradición recuerda al flechero tacana Bruno Racua.', 'Una placa honra a Don Bruno Racua Tibubay, «hombre nativo del pueblo Takana».', 'De noche, el monumento se ilumina en medio de la rotonda.'],
    ['Muestra a un carretero con sombrero guiando a sus bueyes, que tiran del carretón.', 'Recuerda cómo se llevaba la carga en carretones cuando no había buenos caminos.', 'Está junto a las letras de COBIJA, uno de los lugares favoritos para tomarse fotos.'],
    ['Su rosetón lleva el año 1930, cuando se construyó el templo.', 'En junio de 2007 fue refaccionada con recursos de la Fundación de Acción Social Integral Mutual Pando, en la gestión del párroco Jaime Süssli Alvis, según la placa de su interior.', 'Su patrona es la Virgen del Pilar; su fiesta se celebra en octubre.'],
    ['Un espacio para ir en familia, en el centro de la ciudad.'],
    ['Es la frontera natural entre Bolivia y Brasil.', 'En la otra orilla están Brasiléia y Epitaciolândia.'],
    ['Está en la zona de la Reserva Manuripi, en Pando.', 'Queda a unos 111 km de Cobija.'],
    ['Representa a Bruno Racua, el flechero tacana que según la tradición lanzó la flecha incendiaria en la Batalla de Bahía (11 de octubre de 1902).', 'Está frente al edificio del Rectorado de la universidad.', 'De noche se ilumina en rosa, naranja, verde y turquesa.'],
    ['Es un paseo peatonal con escalinata de ladrillo, rodeado de palmeras, buganvillas y faroles.', 'Es un lugar tranquilo para caminar al atardecer y tomar fotos.']
  ];
  const MINI = { 7: ['racua-1', 'racua-2', 'racua-3', 'racua-4'], 8: ['junin-2', 'junin-3', 'junin-4'], 3: ['g-campanario', 'g-roseton', 'g-cristo', 'g-altar-virgen', 'g-placa-1930'], 5: ['g-crecida-1', 'g-puente-crecida', 'g-crecida-3'] };
  const foto = modal.querySelector('.fl-foto'), chip = modal.querySelector('.fl-chip'), tit = modal.querySelector('h3'),
        desc = modal.querySelector('.fl-desc'), ul = modal.querySelector('.fl-datos'), btn = modal.querySelector('.fl-cerrar');
  let ultimo = null;
  const cerrar = () => { modal.hidden = true; document.documentElement.classList.remove('sin-scroll'); if (ultimo) ultimo.focus(); };
  document.querySelectorAll('.lugar').forEach((card, i) => {
    card.tabIndex = 0; card.setAttribute('role', 'button');
    const abrir = () => {
      ultimo = card;
      const img = card.querySelector('.ph img');
      foto.innerHTML = img && img.getAttribute('src') ? `<img src="${img.getAttribute('src')}" alt="${img.alt}">` : '';
      foto.hidden = !foto.innerHTML;
      chip.textContent = card.querySelector('.chip')?.textContent || '';
      tit.textContent = card.querySelector('h3')?.textContent || '';
      desc.textContent = (card.querySelector('.l-info p')?.innerText || '').trim();
      ul.innerHTML = (DATOS[i] || []).map(t => `<li>${t}</li>`).join('') + (MINI[i] ? '<li class="fl-mini">' + MINI[i].map(f => `<img src="assets/fotos/${f}.jpg" alt="" loading="lazy">`).join('') + '</li>' : '');
      modal.hidden = false; document.documentElement.classList.add('sin-scroll'); btn.focus();
    };
    card.addEventListener('click', abrir);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(); } });
  });
  btn.addEventListener('click', cerrar);
  modal.addEventListener('click', e => { if (e.target === modal) cerrar(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) cerrar(); });
})();
