{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Pantalla de carga
addEventListener('load', () => setTimeout(() => $('#cargando').classList.add('fuera'), 350));
setTimeout(() => $('#cargando').classList.add('fuera'), 2500);

// Nombre del autor desde config.js
if (typeof CONFIG !== 'undefined' && CONFIG.autor && !CONFIG.autor.startsWith('[')) {
  $$('.autor').forEach(el => { el.textContent = CONFIG.autor; });
}

// Menú
const menu = $('#menu'), lista = $('ul', menu), btnMenu = $('.menu-btn', menu);
btnMenu.addEventListener('click', () => {
  const abierto = lista.classList.toggle('abierto');
  btnMenu.setAttribute('aria-expanded', abierto);
});
$$('a', lista).forEach(a => a.addEventListener('click', () => { lista.classList.remove('abierto'); btnMenu.setAttribute('aria-expanded', false); }));

// Sonido
const btnSon = $('#btn-sonido');
btnSon.addEventListener('click', () => {
  const on = SONIDO.alternar();
  btnSon.setAttribute('aria-pressed', on);
  btnSon.classList.toggle('on', on);
  $('.txt', btnSon).textContent = on ? 'Sonando' : 'Sonido';
});
document.addEventListener('click', e => { if (e.target.closest('a, .tarjeta, .flecha, .galeria figure, summary')) SONIDO.pop(); });

// Scroll: menú sólido, barra con bote, parallax del paisaje
const barra = $('.progreso'), capas = $$('.paisaje .capa'), hero = $('.hero');
let pendiente = false;
function alScroll() {
  pendiente = false;
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  menu.classList.toggle('solido', y > 60);
  barra.style.setProperty('--p', (h > 0 ? y / h * 100 : 0) + '%');
  if (!quieto && y < hero.offsetHeight) capas.forEach(c => { c.style.transform = `translateY(${y * c.dataset.v}px)`; });
}
addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(alScroll); } }, { passive: true });
alScroll();

// Aparición al hacer scroll (escalonada)
const ioRev = new IntersectionObserver(ents => {
  ents.forEach(e => {
    if (!e.isIntersecting) return;
    const hermanos = $$(':scope > .revelar', e.target.parentElement);
    e.target.style.transitionDelay = Math.max(0, hermanos.indexOf(e.target) % 6) * 90 + 'ms';
    e.target.classList.add('visible');
    ioRev.unobserve(e.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
$$('.revelar').forEach(el => ioRev.observe(el));

// Títulos cinéticos: separa en letras
$$('.texto-cinetico').forEach(h => {
  const txt = h.textContent; h.setAttribute('aria-label', txt); h.textContent = '';
  txt.split(' ').forEach((pal, i, arr) => {
    const w = document.createElement('span'); w.className = 'pal'; w.setAttribute('aria-hidden', 'true');
    [...pal].forEach((ch, j) => { const s = document.createElement('span'); s.textContent = ch; s.style.setProperty('--i', j + i * 3); w.appendChild(s); });
    h.appendChild(w); if (i < arr.length - 1) h.appendChild(document.createTextNode(' '));
  });
});

// Contadores
const fmt = new Intl.NumberFormat('es-BO');
const ioNum = new IntersectionObserver(ents => {
  ents.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, fin = +el.dataset.n, t0 = performance.now(), dur = quieto ? 1 : 1800;
    const anio = fin > 1800 && fin < 2100;
    const paso = t => {
      const p = Math.min((t - t0) / dur, 1), v = Math.round(fin * (1 - Math.pow(1 - p, 3)));
      el.textContent = anio ? v : fmt.format(v);
      if (p < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
    ioNum.unobserve(el);
  });
}, { threshold: 0.5 });
$$('.contar').forEach(el => ioNum.observe(el));

// Línea de tiempo que se dibuja
const linea = $('#linea');
addEventListener('scroll', () => {
  const r = linea.getBoundingClientRect();
  const p = Math.min(Math.max((innerHeight * 0.7 - r.top) / r.height, 0), 1);
  linea.style.setProperty('--dibujo', p);
}, { passive: true });

// Menú activo + sonido al entrar a una sección
let ultima = '';
const ioSec = new IntersectionObserver(ents => {
  ents.forEach(e => {
    if (!e.isIntersecting) return;
    $$('a', lista).forEach(a => a.classList.toggle('activo', a.getAttribute('href') === '#' + e.target.id));
    if (e.target.id !== ultima) { ultima = e.target.id; SONIDO.seccion(); }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => ioSec.observe(s));

// Tarjetas de comida: girar al tocar o con Enter
$$('.tarjeta').forEach(t => {
  const girar = () => t.classList.toggle('girada');
  t.addEventListener('click', girar);
  t.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); girar(); } });
});

// Inclinación 3D suave con el mouse
if (!quieto && matchMedia('(hover: hover)').matches) {
  $$('.inclinar, .tarjeta, .persona').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--rx', (-y * 6) + 'deg'); el.style.setProperty('--ry', (x * 8) + 'deg');
    });
    el.addEventListener('mouseleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    el.addEventListener('mouseenter', () => SONIDO.tick());
  });
}

// Carrusel de lugares
const car = $('#carrusel');
const mover = dir => { const w = car.querySelector('.lugar').offsetWidth + 20; car.scrollBy({ left: dir * w, behavior: quieto ? 'auto' : 'smooth' }); };
$('.flecha.izq').addEventListener('click', () => mover(-1));
$('.flecha.der').addEventListener('click', () => mover(1));
car.addEventListener('keydown', e => { if (e.key === 'ArrowRight') mover(1); if (e.key === 'ArrowLeft') mover(-1); });

// Galería + visor
const grid = $('#galeria-grid'), visor = $('#visor'), vImg = $('img', visor), vTxt = $('p', visor);
const lista_fotos = (typeof GALERIA !== 'undefined') ? GALERIA : [];
if (lista_fotos.length) {
  lista_fotos.forEach(({ archivo, pie }) => {
    const f = document.createElement('figure'); f.className = 'revelar'; f.tabIndex = 0;
    const img = document.createElement('img'); img.src = 'assets/fotos/' + archivo; img.alt = pie; img.loading = 'lazy';
    const cap = document.createElement('figcaption'); cap.textContent = pie;
    f.append(img, cap);
    const abrir = () => { vImg.src = img.src; vImg.alt = pie; vTxt.textContent = pie; visor.hidden = false; };
    f.addEventListener('click', abrir);
    f.addEventListener('keydown', e => { if (e.key === 'Enter') abrir(); });
    grid.appendChild(f); ioRev.observe(f);
  });
} else {
  grid.innerHTML = '<p class="vacia">📷 Aquí aparecerán mis fotos de Cobija.</p>';
}
const cerrar = () => { visor.hidden = true; };
visor.addEventListener('click', e => { if (e.target !== vImg) cerrar(); });
addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });

// Libro de visitas (Google Form incrustado)
const libro = $('#libro');
if (typeof CONFIG !== 'undefined' && CONFIG.libroVisitas) {
  const fr = document.createElement('iframe');
  fr.src = CONFIG.libroVisitas; fr.loading = 'lazy'; fr.title = 'Libro de visitas';
  libro.appendChild(fr);
} else {
  libro.innerHTML = '<p class="vacia">✍️ Aquí aparecerá el formulario del libro de visitas.</p>';
}
}
