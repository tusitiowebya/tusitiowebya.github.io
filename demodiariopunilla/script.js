/* ═══════════════════════════════════════════════════════════════
   DIARIO PUNILLA — Valle de Punilla, Córdoba · demo TuPaginaYa
   Motor de portal de noticias (panel de cargas) + Punilla hoy + barra de accesibilidad.
   Lo que se edita a mano está en el bloque CONFIG.
   ═══════════════════════════════════════════════════════════════ */

const CONFIG = {

  /* ── PANEL DE CARGAS ──────────────────────────────────────────
     Las notas, el último momento, el minuto a minuto y los banners
     se cargan desde el panel (https://notas.tupaginaya.com.ar/punilla/).
     Lo de abajo y las notas escritas en el HTML quedan de respaldo:
     se ven solo si el panel no responde.                          */
  panel: {
    api: 'https://notas.tupaginaya.com.ar/api/punilla/'
  },

  /* ── EL TIEMPO Y EL MAR ───────────────────────────────────────
     Coordenadas de Cosquín (el detalle por localidad está en el bloque Punilla hoy). Datos en vivo.      */
  clima: { lat: -31.243, lon: -64.466, ciudad: 'Cosquín' },

  /* ── WHATSAPP DE LA REDACCIÓN (formulario "Mandanos tu info") ─*/
  whatsapp: '5493548578033',

  /* ── ÚLTIMO MOMENTO (respaldo) ───────────────────────────────*/
  ticker: [
      'Punilla se prepara para la temporada: servicios y controles en las localidades del valle',
      'Cosquín ajusta los detalles previos al festival de folklore',
      'Recomiendan consultar el estado de las rutas antes de salir de viaje',
      'Concejos deliberantes de Punilla: último tramo de sesiones del año',
      'Los ríos del valle: bañarse solo en los sectores habilitados'
  ],

  /* ── MINUTO A MINUTO (respaldo) ──────────────────────────────*/
  minuto: [
    { hora: '13:20', texto: 'Cielo parcialmente nublado en el valle: la tarde mantiene temperaturas agradables' },
    { hora: '12:45', texto: 'Habilitan el estacionamiento sobre la costanera para la temporada' },
    { hora: '11:30', texto: 'El Concejo Deliberante pasó a cuarto intermedio hasta el jueves' },
    { hora: '10:10', texto: 'Corte de agua programado en un sector de la ciudad entre las 14 y las 17' },
    { hora: '09:05', texto: 'Tren de las Sierras: se mantiene el servicio con horarios habituales' }
  ]
};

/* ═══════════════════════════════════════════════════════════════
   A partir de acá es el motor de la página. No hace falta tocarlo.
   ═══════════════════════════════════════════════════════════════ */

const $  = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

/* ─────────── TEMA CLARO / OSCURO ─────────── */
(function tema() {
  const KEY = 'dpu-tema';
  const root = document.documentElement;
  let guardado = null;
  try { guardado = localStorage.getItem(KEY); } catch (e) {}

  if (guardado === 'dark' || guardado === 'light') {
    root.setAttribute('data-theme', guardado);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-theme', 'dark');
  }

  const btn = $('#themeBtn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const esOscuro = root.getAttribute('data-theme') === 'dark';
    const nuevo = esOscuro ? 'light' : 'dark';
    root.setAttribute('data-theme', nuevo);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', nuevo === 'dark' ? '#0F0F10' : '#B3070F');
    try { localStorage.setItem(KEY, nuevo); } catch (e) {}
  });
})();

/* ─────────── FECHA + RELOJ EN VIVO (hora argentina) ─────────── */
(function relojYFecha() {
  const DIAS  = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
  const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const TZ = 'America/Argentina/Buenos_Aires';

  const fechaEl  = $('#fecha');
  const relojEl  = $('#relojTop');
  const dockEl   = $('#dockClock');
  const radioEl  = $('#radioHora');

  // partes de la fecha/hora en la zona horaria argentina, sin depender del reloj del visitante
  function partes() {
    const f = new Intl.DateTimeFormat('en-CA', {
      timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, weekday: 'short'
    }).formatToParts(new Date());
    const o = {};
    f.forEach(p => { o[p.type] = p.value; });
    if (o.hour === '24') o.hour = '00';
    return o;
  }

  function tick() {
    const p = partes();
    const hhmmss = `${p.hour}:${p.minute}:${p.second}`;
    if (relojEl) relojEl.textContent = hhmmss;
    if (dockEl)  dockEl.textContent  = hhmmss;
    if (radioEl) radioEl.textContent = `${p.hour}:${p.minute}`;

    if (fechaEl) {
      const d = new Date(`${p.year}-${p.month}-${p.day}T12:00:00`);
      fechaEl.textContent = `${DIAS[d.getDay()]} ${Number(p.day)} de ${MESES[d.getMonth()]} de ${p.year}`;
    }
  }
  tick();
  setInterval(tick, 1000);

  // programa al aire según la hora argentina
  window.__horaAR = () => Number(partes().hour);
})();

/* ─────────── AÑO EN EL FOOTER ─────────── */
(function anio() {
  const el = $('#anio');
  if (el) el.textContent = new Date().getFullYear();
})();

/* ─────────── TICKER + MINUTO A MINUTO ───────────
   Arrancan con CONFIG y el panel de cargas los reemplaza si responde. */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

function pintarTicker(lista) {
  const tk = $('#tickerContent');
  if (!tk || !lista || !lista.length) return;
  // se duplica para que el loop no deje hueco
  const items = lista.map(t => `<span>${esc(t)}</span>`).join('');
  tk.innerHTML = items + items;
  // misma velocidad de lectura con pocos o muchos títulos
  tk.style.animationDuration = Math.max(30, Math.round(lista.join(' ').length * 0.13)) + 's';
}
function pintarMinuto(lista) {
  const mm = $('#minutoList');
  if (!mm || !lista || !lista.length) return;
  mm.innerHTML = lista.map((m, i) =>
    `<li class="${i === 0 ? 'is-new' : ''}"><time>${esc(m.hora)}</time><a href="#">${esc(m.texto)}</a></li>`
  ).join('');
}
pintarTicker(CONFIG.ticker);
pintarMinuto(CONFIG.minuto);

/* ─────────── PUNILLA HOY: el tiempo en cuatro localidades del valle (Open-Meteo, sin key) ───────────
   Una sola consulta trae Carlos Paz, Cosquín, La Falda y Capilla del Monte: temperatura de hoy hora por hora,
   viento, humedad, mínima y máxima, y la salida y la puesta del sol. Es orientativo. */
(function punillaHoy() {
  const LUGARES = [
    { n: 'Carlos Paz', lat: -31.424, lon: -64.497 },
    { n: 'Cosquín', lat: -31.243, lon: -64.466 },
    { n: 'La Falda', lat: -31.093, lon: -64.490 },
    { n: 'Capilla del Monte', lat: -30.859, lon: -64.526 }
  ];
  const TZ = 'America%2FArgentina%2FBuenos_Aires';
  const ESTADO = {
    0: 'Despejado', 1: 'Mayormente despejado', 2: 'Parcialmente nublado', 3: 'Nublado',
    45: 'Niebla', 48: 'Niebla', 51: 'Llovizna leve', 53: 'Llovizna', 55: 'Llovizna intensa',
    61: 'Lluvia leve', 63: 'Lluvia', 65: 'Lluvia fuerte',
    80: 'Chaparrones', 81: 'Chaparrones', 82: 'Chaparrones fuertes', 95: 'Tormenta', 96: 'Tormenta con granizo', 99: 'Tormenta con granizo'
  };
  const RUMBOS = ['norte', 'noreste', 'este', 'sudeste', 'sur', 'sudoeste', 'oeste', 'noroeste'];
  const rumbo = g => RUMBOS[Math.round(((g % 360) + 360) % 360 / 45) % 8];
  const set = (sel, val) => $$(sel).forEach(e => { e.textContent = val; });
  const hhmm = iso => iso.slice(11, 16);
  const box = $('#hoy');
  const tabs = $('#hoyTabs');
  let datos = null, actual = 1;

  if (tabs) tabs.innerHTML = LUGARES.map((l, i) =>
    `<button type="button" role="tab" id="hoyTab${i}" aria-selected="${i === actual}" data-i="${i}">${l.n}</button>`).join('');

  function ahoraAR() {
    const p = {};
    new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Argentina/Buenos_Aires', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false })
      .formatToParts(new Date()).forEach(x => { p[x.type] = x.value; });
    return `${p.year}-${p.month}-${p.day}T${p.hour === '24' ? '00' : p.hour}:${p.minute}`;
  }

  function pintar() {
    if (!datos) return;
    const j = datos[actual], c = j.current, d = j.daily, L = LUGARES[actual];
    const ahora = ahoraAR();
    const t = j.hourly.time, v = j.hourly.temperature_2m;
    set('[data-clima="temp"]', Math.round(c.temperature_2m) + '°');
    set('[data-clima="lugar"]', L.n);
    set('[data-hoy="estado"]', ESTADO[c.weather_code] || '—');
    set('[data-hoy="temp"]', Math.round(c.temperature_2m) + '°');
    set('[data-hoy="sens"]', 'mín. ' + Math.round(d.temperature_2m_min[0]) + '° · máx. ' + Math.round(d.temperature_2m_max[0]) + '°');
    set('[data-hoy="viento"]', Math.round(c.wind_speed_10m) + ' km/h');
    set('[data-hoy="rumbo"]', 'del ' + rumbo(c.wind_direction_10m) + (c.wind_gusts_10m ? ` · ráfagas de ${Math.round(c.wind_gusts_10m)}` : ''));
    set('[data-hoy="hum"]', c.relative_humidity_2m + '%');
    set('[data-hoy="sol"]', hhmm(d.sunrise[0]) + ' – ' + hhmm(d.sunset[0]));
    const picos = $('#hoyPicos');
    if (picos) picos.innerHTML =
      `<li><span>Sale el sol</span><b>${hhmm(d.sunrise[0])}</b></li><li><span>Se pone</span><b>${hhmm(d.sunset[0])}</b></li>` +
      `<li><span>Mínima</span><b>${Math.round(d.temperature_2m_min[0])}°</b></li><li><span>Máxima</span><b>${Math.round(d.temperature_2m_max[0])}°</b></li>`;
    set('[data-hoy="titulo"]', 'El tiempo hoy en ' + L.n);

    const svg = $('#hoyCurva');
    if (svg) {
      const idx = t.map((x, i) => i).filter(i => t[i].slice(0, 10) === ahora.slice(0, 10) && v[i] != null);
      const hs = idx.map(i => v[i]), min = Math.min(...hs), max = Math.max(...hs);
      const W = 600, H = 150, pad = 16;
      const x = s => (Number(s.slice(11, 13)) * 60 + Number(s.slice(14, 16))) / 1440 * W;
      const y = h => pad + (1 - (h - min) / ((max - min) || 1)) * (H - pad * 2);
      const pts = idx.map(i => `${x(t[i]).toFixed(1)},${y(v[i]).toFixed(1)}`);
      const nx = x(ahora);
      let ny = H / 2;
      for (let k = 1; k < idx.length; k++) if (t[idx[k]] >= ahora) { ny = y(v[idx[k]]); break; }
      const sr = x(d.sunrise[0]), ss = x(d.sunset[0]);
      svg.innerHTML =
        `<rect class="hoy__dia" x="${sr.toFixed(1)}" y="0" width="${(ss - sr).toFixed(1)}" height="${H}"/>` +
        [6, 12, 18].map(h => `<line class="marea__grid" x1="${h * W / 24}" x2="${h * W / 24}" y1="0" y2="${H}"/>`).join('') +
        `<path class="marea__agua" d="M0,${H} L${pts.join(' L')} L${W},${H} Z"/>` +
        `<polyline class="marea__linea" points="${pts.join(' ')}"/>` +
        `<line class="marea__ahora" x1="${nx}" x2="${nx}" y1="0" y2="${H}"/><circle class="marea__yo" cx="${nx}" cy="${ny}" r="6"/>`;
    }
    $$('#hoyTabs button').forEach((b, i) => b.setAttribute('aria-selected', String(i === actual)));
    if (box) box.classList.add('is-listo');
  }

  if (tabs) tabs.addEventListener('click', ev => {
    const b = ev.target.closest('button[data-i]');
    if (!b) return;
    actual = +b.dataset.i;
    pintar();
  });

  const ctrl = new AbortController();
  const to = setTimeout(() => ctrl.abort(), 9000);
  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${LUGARES.map(l => l.lat).join(',')}&longitude=${LUGARES.map(l => l.lon).join(',')}` +
    `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m` +
    `&hourly=temperature_2m&daily=sunrise,sunset,temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=${TZ}`, { signal: ctrl.signal })
    .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(j => { datos = Array.isArray(j) ? j : [j]; pintar(); })
    .catch(() => {
      set('[data-hoy="estado"]', 'Sin datos');
      set('[data-hoy="sens"]', 'no pudimos cargar el tiempo, probá en un rato');
      if (box) box.classList.add('is-error');
    })
    .finally(() => clearTimeout(to));
})();

/* ─────────── DÓLAR EN VIVO (dolarapi.com, sin key) ─────────── */
(function dolar() {
  const fmt = n => '$' + Math.round(n).toLocaleString('es-AR');
  const ctrl = new AbortController();
  const to = setTimeout(() => ctrl.abort(), 8000);

  fetch('https://dolarapi.com/v1/dolares', { signal: ctrl.signal })
    .then(r => r.json())
    .then(lista => {
      if (!Array.isArray(lista)) throw new Error('sin datos');
      const pick = casa => lista.find(d => d.casa === casa);

      const of = pick('oficial'), bl = pick('blue'), mep = pick('bolsa'), tj = pick('tarjeta');

      const o = $('#dolarOficial'), b = $('#dolarBlue');
      if (o && of) o.textContent = fmt(of.venta);
      if (b && bl) b.textContent = fmt(bl.venta);

      const grid = $('#cotizaGrid');
      if (grid) {
        const filas = [
          ['Oficial', of], ['Blue', bl], ['MEP', mep], ['Tarjeta', tj]
        ].filter(([, d]) => d);
        if (filas.length) {
          grid.innerHTML = filas.map(([nom, d]) =>
            `<div class="cotiza__item"><span>${nom}</span><b>${fmt(d.venta)}</b></div>`
          ).join('');
        }
      }
    })
    .catch(() => {
      const o = $('#dolarOficial'), b = $('#dolarBlue');
      if (o) o.textContent = 'n/d';
      if (b) b.textContent = 'n/d';
    })
    .finally(() => clearTimeout(to));
})();

/* ─────────── RIEL HORIZONTAL (cultura) ─────────── */
(function riel() {
  // delegado: el panel de cargas vuelve a pintar el bloque y los botones se reemplazan
  document.addEventListener('click', e => {
    const btn = e.target.closest && e.target.closest('#railPrev, #railNext');
    const rail = $('#rail');
    if (!btn || !rail) return;
    const card = rail.querySelector('.rail__card');
    const paso = card ? card.offsetWidth + 22 : 280;
    rail.scrollBy({ left: btn.id === 'railPrev' ? -paso : paso, behavior: 'smooth' });
  });
})();

/* ─────────── BARRA DE LECTURA ─────────── */
(function readbar() {
  const bar = $('#readbar');
  if (!bar) return;
  const pintar = () => {
    const h = document.documentElement;
    const total = h.scrollHeight - h.clientHeight;
    bar.style.width = (total > 0 ? (h.scrollTop / total) * 100 : 0) + '%';
  };
  window.addEventListener('scroll', pintar, { passive: true });
  pintar();
})();

/* ─────────── MENÚ MOBILE ─────────── */
(function menu() {
  const burger = $('#navBurger');
  const list   = $('#navList');
  if (!burger || !list) return;

  burger.addEventListener('click', () => {
    const abierto = list.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(abierto));
  });
  list.addEventListener('click', e => {
    if (!e.target.closest('a')) return;
    list.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  });
})();

/* ─────────── FADE-IN + NAV ACTIVO ─────────── */
(function scrollSpy() {
  const bloques = $$('.block');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-visible'); });
  }, { threshold: 0.06 });
  bloques.forEach(b => io.observe(b));

  const navIo = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const links = $$('.nav__list a');   // se consulta cada vez: el panel puede rearmar el menú
      const id = e.target.getAttribute('id');
      const match = links.find(l => l.getAttribute('href') === '#' + id);
      if (match) {
        links.forEach(l => l.classList.remove('active'));
        match.classList.add('active');
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  ['#inicio', ...bloques.map(b => '#' + b.id)].forEach(sel => {
    const el = sel && sel !== '#' ? $(sel) : null;
    if (el) navIo.observe(el);
  });
})();

/* ─────────── BUSCADOR (busca en las notas del panel) ─────────── */
(function buscador() {
  const btn = $('#navSearch');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const q = (prompt('Buscar en Diario Punilla:') || '').trim();
    if (q) location.href = (document.body.dataset.root || '') + 'nota/?q=' + encodeURIComponent(q);
  });
})();

/* ─────────── MANDANOS TU INFO → WhatsApp ─────────── */
(function canalLector() {
  $$('[data-wa-form]').forEach(f => f.addEventListener('submit', ev => {
    ev.preventDefault();
    const v = n => (f.elements[n] && f.elements[n].value || '').trim();
    if (!v('que')) { f.elements.que.focus(); return; }
    const txt = 'Hola! Les mando info para el diario.\n\nQué pasó: ' + v('que') +
      (v('donde') ? '\nDónde: ' + v('donde') : '') + (v('nombre') ? '\nSoy ' + v('nombre') : '');
    window.open('https://wa.me/' + (window.__waDiario || CONFIG.whatsapp) + '?text=' + encodeURIComponent(txt), '_blank', 'noopener');
  }));
})();

/* ─────────── ACCESIBILIDAD: letra, contraste y lectura en voz alta ─────────── */
(function accesibilidad() {
  const KEY = 'dp-a11y';
  const root = document.documentElement;
  let st = { zoom: 100, alto: false };
  try { st = Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const guardar = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const aplicar = () => {
    root.style.fontSize = st.zoom + '%';
    root.toggleAttribute('data-contraste', st.alto);
    const c = $('#aContraste'); if (c) c.setAttribute('aria-pressed', String(st.alto));
  };
  aplicar();
  const mas = $('#aMas'), menos = $('#aMenos'), con = $('#aContraste'), voz = $('#aVoz');
  if (mas) mas.addEventListener('click', () => { st.zoom = Math.min(140, st.zoom + 10); aplicar(); guardar(); });
  if (menos) menos.addEventListener('click', () => { st.zoom = Math.max(90, st.zoom - 10); aplicar(); guardar(); });
  if (con) con.addEventListener('click', () => { st.alto = !st.alto; aplicar(); guardar(); });
  if (voz) {
    if (!('speechSynthesis' in window)) { voz.hidden = true; return; }
    const parar = () => { speechSynthesis.cancel(); voz.setAttribute('aria-pressed', 'false'); voz.textContent = 'Escuchar'; };
    voz.addEventListener('click', () => {
      if (voz.getAttribute('aria-pressed') === 'true') return parar();
      const nota = $('.nota__cuerpo');
      let txt;
      if (nota && $('.nota__title')) txt = $('.nota__title').textContent + '. ' + nota.textContent;
      else txt = [...$$('.lead__title, .lead__excerpt, .sub h3, .minuto__list a')].map(e => e.textContent.trim()).join('. ');
      if (!txt.trim()) return;
      const u = new SpeechSynthesisUtterance(txt.slice(0, 6000));
      u.lang = 'es-AR'; u.rate = .95;
      u.onend = u.onerror = parar;
      voz.setAttribute('aria-pressed', 'true'); voz.textContent = 'Detener';
      speechSynthesis.speak(u);
    });
    window.addEventListener('pagehide', () => speechSynthesis.cancel());
  }
})();

/* ─────────── DOCK: cerrar ─────────── */
(function dock() {
  const dk = $('#dockClose');
  const barra = $('#dock');
  if (!dk || !barra) return;
  dk.addEventListener('click', () => {
    barra.classList.add('is-hidden');
    document.body.classList.add('dock-off');
  });
})();

/* ═══════════════════════════════════════════════════════════════
   NOTAS DEL PANEL DE CARGAS
   Portada y secciones se llenan con las notas publicadas en el panel,
   respetando el mismo HTML de cada bloque. Si el panel no responde o
   una sección no tiene notas, queda lo que está escrito en el HTML.
   La página nota/ muestra una nota (?id=), una sección (?s=) o una
   búsqueda (?q=).
   ═══════════════════════════════════════════════════════════════ */
(function notasDelPanel() {
  const API = CONFIG.panel && CONFIG.panel.api;
  if (!API) return;
  const ROOT = document.body.dataset.root || '';
  const CACHE = 'dpu-panel-v1';
  const TZ = 'America/Argentina/Buenos_Aires';
  const KICKER = {};
  let SEC = {
    punilla: 'Punilla', politica: 'Política', policiales: 'Policiales', cultura: 'Cultura', deportes: 'Deportes', turismo: 'Turismo'
  };

  function traer(ruta) {
    const ctrl = new AbortController();
    const to = setTimeout(() => ctrl.abort(), 7000);
    return fetch(API + ruta, { signal: ctrl.signal })
      .then(r => r.json().then(d => { if (!r.ok) { const e = new Error(d.error || 'HTTP ' + r.status); e.status = r.status; throw e; } return d; }))
      .finally(() => clearTimeout(to));
  }
  let SECS = null;
  function usarSecciones(lista) {
    if (Array.isArray(lista) && lista.length) { SEC = {}; SECS = lista; lista.forEach(s => { SEC[s.id] = s.nombre; }); }
  }
  const BLOQUES = ['punilla', 'politica', 'policiales', 'cultura', 'deportes', 'turismo'];

  /* ---- menú y bloques según las secciones del panel (agregar / renombrar / ordenar / ocultar) ---- */
  function pintarSecciones() {
    if (!SECS) return;
    const ul = $('#navList'), home = !!$('.portada');
    if (ul) {
      const link = s => home ? ($('#' + s.id + '.block') ? '#' + s.id : 'nota/?s=' + s.id) : (BLOQUES.indexOf(s.id) >= 0 ? ROOT + '#' + s.id : ROOT + 'nota/?s=' + s.id);
      const act = new URLSearchParams(location.search).get('s');
      ul.innerHTML = `<li><a href="${home ? '#inicio' : ROOT}"${home ? ' class="active"' : ''}>Inicio</a></li>` +
        SECS.filter(s => !s.oculta).map(s => `<li><a href="${link(s)}"${act === s.id ? ' class="active"' : ''}>${esc(s.nombre)}</a></li>`).join('');
    }
    if (home) SECS.forEach(s => {
      const b = $('#' + s.id + '.block');
      if (!b) return;
      const h = $('.block__head h2', b);
      if (h) h.textContent = s.nombre;
      b.hidden = !!s.oculta;
    });
  }

  /* ---- auspicios: banner del panel, rotación, impresiones (una por sesión) y clics por el servidor ---- */
  const CLIC = API.replace(/\/api\/([^/]+)\/$/, '/c/$1/');
  let cola = [], colaT = null, io = null;
  function vistos() { try { return JSON.parse(sessionStorage.getItem('dpu-imp')) || []; } catch (e) { return []; } }
  function impresion(id) {
    const v = vistos();
    if (!id || v.indexOf(id) >= 0) return;
    v.push(id);
    try { sessionStorage.setItem('dpu-imp', JSON.stringify(v)); } catch (e) {}
    cola.push(id);
    clearTimeout(colaT);
    colaT = setTimeout(() => {
      const body = JSON.stringify({ ids: cola.splice(0) });
      if (!(navigator.sendBeacon && navigator.sendBeacon(API + 'v', new Blob([body], { type: 'text/plain' }))))
        fetch(API + 'v', { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'text/plain' } }).catch(() => {});
    }, 1200);
  }
  const waLink = (w, t) => 'https://wa.me/' + w + '?text=' + encodeURIComponent(t);
  function pintarAvisos(avisos, ajustes) {
    if ('IntersectionObserver' in window && !io) io = new IntersectionObserver(es => es.forEach(e => {
      e.target.__vis = e.isIntersecting;
      if (e.isIntersecting) impresion(e.target.dataset.ad);
    }), { threshold: 0.5 });
    $$('.adslot[data-slot]').forEach(el => {
      if (el.__base == null) el.__base = el.className.replace(/\s*has-banner/, '');
      clearInterval(el.__rot);
      const lista = (avisos || {})[el.dataset.slot] || [];
      if (!lista.length) {
        el.className = el.__base; delete el.dataset.ad;
        if (ajustes && ajustes.whatsapp) el.innerHTML = `<a class="adslot__cta" href="${waLink(ajustes.whatsapp, 'Hola! Quiero publicitar en Diario Punilla')}" target="_blank" rel="noopener"><span class="adslot__label">Publicitá acá</span><span class="adslot__size">Escribinos por WhatsApp</span></a>`;
        return;
      }
      let i = Math.floor(Math.random() * lista.length);
      const mostrar = () => {
        const a = lista[i % lista.length];
        el.className = el.__base + ' has-banner';
        el.dataset.ad = a.id;
        el.innerHTML = `<a class="adslot__link" href="${CLIC + a.id}" target="_blank" rel="noopener sponsored"><img class="adslot__banner" src="${esc(a.banner)}" alt="Publicidad: ${esc(a.nombre)}" loading="lazy"></a><span class="adslot__tag">Publicidad</span>`;
        if (el.__vis) impresion(a.id);
      };
      mostrar();
      if (lista.length > 1) el.__rot = setInterval(() => { i++; mostrar(); }, 15000);
      if (io) io.observe(el);
    });
  }
  function pintarContacto(ajustes) {
    if (!ajustes || !ajustes.whatsapp) return;
    window.__waDiario = ajustes.whatsapp;
    $$('[data-wa]').forEach(a => { a.href = waLink(ajustes.whatsapp, a.dataset.wa || 'Hola!'); });
    $$('[data-mail]').forEach(el => {
      el.hidden = !ajustes.email;
      const a = $('a', el);
      if (a && ajustes.email) { a.href = 'mailto:' + ajustes.email; a.textContent = ajustes.email; }
    });
  }
  // lo que comparten todas las páginas cuando responde el panel
  function comunes(d) {
    pintarSecciones();
    pintarAvisos(d.avisos, d.ajustes);
    pintarContacto(d.ajustes);
    if (d.ticker && d.ticker.length) pintarTicker(d.ticker);
    if (d.radio && window.__radioSet) window.__radioSet(d.radio);
    const demo = $('.footer__demo');
    if (demo && d.notas) demo.hidden = !d.notas.some(n => n.ejemplo);
  }

  /* ---- helpers de formato ---- */
  const dia = d => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
  function cuando(iso, corto) {
    const d = new Date(iso), min = Math.floor((Date.now() - d) / 60000);
    if (!isFinite(min)) return '';
    if (min < 1) return 'Recién';
    if (min < 60) return corto ? `Hace ${min} min` : `Hace ${min} minuto${min > 1 ? 's' : ''}`;
    const h = Math.floor(min / 60);
    if (h < 24) return corto ? `Hace ${h} h` : `Hace ${h} hora${h > 1 ? 's' : ''}`;
    const dias = Math.round((Date.parse(dia(new Date())) - Date.parse(dia(d))) / 864e5);
    if (dias <= 1) return 'Ayer';
    if (dias < 7) return `Hace ${dias} días`;
    return d.toLocaleDateString('es-AR', { timeZone: TZ, day: 'numeric', month: 'long' });
  }
  const fechaLarga = iso => new Date(iso).toLocaleString('es-AR', { timeZone: TZ, day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
  const kc = s => 'kicker kicker--' + (KICKER[s] || s);
  const secNom = s => SEC[s] || '';
  const vol = n => n.volanta || secNom(n.seccion);
  const href = n => ROOT + 'nota/?id=' + encodeURIComponent(n.id);
  function foto(n) {
    if (n.foto && /^https:\/\//.test(n.foto)) return n.foto;
    if (n.foto) return ROOT + n.foto;
    return ROOT + 'images/' + (SEC[n.seccion] ? n.seccion : 'hero') + '.jpg';
  }
  const img = (n, extra) => `<img src="${esc(foto(n))}" alt="${esc(n.fotoPie || n.titulo)}"${extra == null ? ' loading="lazy"' : extra}>`;

  /* ---- markup de cada bloque (igual al HTML original) ---- */
  const H = {
    lead: n => `<article class="lead">
      <a href="${href(n)}" class="lead__media">${img(n, ' width="1400" height="800"')}<span class="lead__badge">${esc(vol(n))}</span></a>
      <h1 class="lead__title"><a href="${href(n)}">${esc(n.titulo)}</a></h1>
      ${n.bajada ? `<p class="lead__excerpt">${esc(n.bajada)}</p>` : ''}
      <div class="byline"><span class="byline__author">${esc(n.autor || 'Redacción Diario Punilla')}</span><span class="byline__dot">·</span><span>${cuando(n.fecha)}</span><span class="byline__dot">·</span><span>${n.min || 1} min de lectura</span></div>
    </article>`,
    sub: n => `<article class="sub">
      <a href="${href(n)}" class="sub__media">${img(n)}</a>
      <div><span class="${kc(n.seccion)}">${esc(vol(n))}</span><h3><a href="${href(n)}">${esc(n.titulo)}</a></h3><span class="sub__time">${cuando(n.fecha)}</span></div>
    </article>`,
    wide: (n, clase) => `<article class="${clase}">
      <a href="${href(n)}" class="wide__media">${img(n)}</a>
      <div class="wide__body"><span class="${kc(n.seccion)}">${esc(vol(n))}</span><h3><a href="${href(n)}">${esc(n.titulo)}</a></h3>${n.bajada ? `<p>${esc(n.bajada)}</p>` : ''}<span class="card__time">${cuando(n.fecha)}</span></div>
    </article>`,
    card: (n, clase) => `<article class="${clase || 'card'}">
      <a href="${href(n)}" class="card__media">${img(n)}</a>
      <span class="${kc(n.seccion)}">${esc(vol(n))}</span><h3><a href="${href(n)}">${esc(n.titulo)}</a></h3>${/card--big/.test(clase) && n.bajada ? `<p>${esc(n.bajada)}</p>` : ''}<span class="card__time">${cuando(n.fecha)}</span>
    </article>`,
    feat: (n, clase) => `<article class="${clase}">
      <a href="${href(n)}" class="feat__media">${img(n)}</a>
      <h3><a href="${href(n)}">${esc(n.titulo)}</a></h3><span class="card__time">${cuando(n.fecha)}</span>
    </article>`,
    rail: n => `<article class="rail__card">
      <a href="${href(n)}" class="rail__media">${img(n)}</a>
      <span class="${kc(n.seccion)}">${esc(vol(n))}</span><h3><a href="${href(n)}">${esc(n.titulo)}</a></h3><span class="card__time">${cuando(n.fecha)}</span>
    </article>`,
    li: n => `<li><a href="${href(n)}">${esc(n.titulo)}</a><span>${cuando(n.fecha, true)}</span></li>`
  };

  // guarda el HTML original una sola vez para poder volver a pintar (caché + datos frescos)
  function original(el) { if (el && el.__orig == null) el.__orig = el.innerHTML; if (el) el.innerHTML = el.__orig; return el; }

  function pintarSeccion(sec, lista) {
    original(sec);
    const q = lista.slice();
    const wide = $('.wide', sec);
    if (wide) wide.outerHTML = H.wide(q.shift(), wide.className);
    const feat = $('.feat', sec);
    if (feat) feat.outerHTML = H.feat(q.shift(), feat.className);
    const grid = $('.grid', sec);
    if (grid) grid.innerHTML = $$('article', grid).map(a => q.length ? H.card(q.shift(), a.className) : '').join('');
    const rail = $('.rail', sec);
    if (rail) rail.innerHTML = q.splice(0, 10).map(H.rail).join('');
    const list = $('.list', sec);
    if (list) { const max = list.children.length; list.innerHTML = q.splice(0, max).map(H.li).join(''); list.hidden = !list.children.length; }
    const mas = $('.block__more', sec);
    if (mas) mas.href = ROOT + 'nota/?s=' + sec.id;
  }

  function pintarPortada(d) {
    comunes(d);
    if (d.minuto && d.minuto.length) pintarMinuto(d.minuto);
    const notas = d.notas || [];
    if (!notas.length) return;

    // portada: destacadas primero (las más nuevas), después las últimas
    const port = notas.filter(n => n.destacada).concat(notas.filter(n => !n.destacada)).slice(0, 3);
    const usados = new Set(port.map(n => n.id));
    const portada = $('.portada');
    if (portada) {
      original(portada);
      const lead = $('.lead', portada);
      if (lead) lead.outerHTML = H.lead(port[0]);
      const side = $('.portada__side', portada);
      if (side) {
        const subs = $$('.sub', side);
        const html = port.slice(1, 3).map(H.sub).join('');
        if (subs.length) { subs[0].insertAdjacentHTML('beforebegin', html); subs.forEach(s => s.remove()); }
      }
      pintarMinuto(d.minuto && d.minuto.length ? d.minuto : CONFIG.minuto);
    }

    // secciones: sin repetir lo que ya está en portada (salvo que la sección quede vacía)
    $$('.block[id]').forEach(sec => {
      if (!SEC[sec.id] || sec.hidden) return;
      let lista = notas.filter(n => n.seccion === sec.id && !usados.has(n.id));
      if (!lista.length) lista = notas.filter(n => n.seccion === sec.id);
      if (lista.length) pintarSeccion(sec, lista);
    });

    // lo más leído de la semana (completa con las últimas si faltan)
    const rk = $('.ranking');
    if (rk) {
      const porId = {}; notas.forEach(n => { porId[n.id] = n; });
      const top = (d.masLeidas || []).map(id => porId[id]).filter(Boolean);
      notas.forEach(n => { if (top.length < 5 && top.indexOf(n) < 0) top.push(n); });
      rk.innerHTML = top.slice(0, 5).map((n, i) => `<li><span class="ranking__n">${i + 1}</span><a href="${href(n)}">${esc(n.titulo)}</a></li>`).join('');
    }
  }

  /* ---- caché local: pinta al instante y después actualiza ---- */
  function cache() { try { const c = JSON.parse(localStorage.getItem(CACHE)); return c && Date.now() - c.t < 12 * 36e5 ? c.d : null; } catch (e) { return null; } }
  function guardarCache(d) { try { localStorage.setItem(CACHE, JSON.stringify({ t: Date.now(), d })); } catch (e) {} }
  function portal(pintar) {
    const c = cache();
    if (c) { usarSecciones(c.secciones); pintar(c); }
    return traer('portal').then(d => { usarSecciones(d.secciones); guardarCache(d); pintar(d); return d; })
      .catch(() => c || null);
  }

  /* ════════ PORTADA ════════ */
  if ($('.portada')) {
    portal(pintarPortada);
    return;
  }

  /* ════════ PÁGINAS INSTITUCIONALES (contacto, quiénes somos, privacidad) ════════ */
  const inst = $('#paginaPage');
  if (inst) {
    portal(d => { comunes(d); pintarUltimas(d, null); });
    traer('pagina/' + inst.dataset.pagina).then(d => {
      const pg = d.pagina;
      if (!pg || !pg.texto) return;
      const h = $('.nota__title', inst), c = $('.nota__cuerpo', inst);
      if (h && pg.titulo) { h.textContent = pg.titulo; document.title = pg.titulo + ' — Diario Punilla'; }
      if (c) c.innerHTML = cuerpoHTML(pg.texto);
      pintarContacto(d.ajustes);
    }).catch(() => {});
    return;
  }
  function pintarUltimas(d, sin) {
    const ul = $('#ultimas');
    if (ul && d.notas && d.notas.length) {
      ul.innerHTML = d.notas.filter(n => n.id !== sin).slice(0, 6).map((n, i) => `<li><span class="ranking__n">${i + 1}</span><a href="${href(n)}">${esc(n.titulo)}</a></li>`).join('');
      ul.closest('.widget').hidden = false;
    }
  }

  /* ════════ PÁGINA nota/ ════════ */
  const pagina = $('#notaPage');
  if (!pagina) return;
  const qs = new URLSearchParams(location.search);
  const id = qs.get('id'), s = qs.get('s'), q = (qs.get('q') || '').trim();
  const urlCanon = location.origin + location.pathname;

  function meta(sel, attr, val) {
    let el = document.querySelector(sel);
    if (!el) {
      el = document.createElement(sel.indexOf('link') === 0 ? 'link' : 'meta');
      const m = /\[(\w+(?::\w+)?)="([^"]+)"\]/.exec(sel);
      el.setAttribute(m[1], m[2]);
      document.head.appendChild(el);
    }
    el.setAttribute(attr, val);
  }
  function seo(o) {
    document.title = o.titulo + ' — Diario Punilla';
    meta('meta[name="description"]', 'content', o.desc);
    meta('link[rel="canonical"]', 'href', o.url);
    meta('meta[name="robots"]', 'content', o.robots || 'index, follow');
    meta('meta[property="og:title"]', 'content', o.titulo);
    meta('meta[property="og:description"]', 'content', o.desc);
    meta('meta[property="og:url"]', 'content', o.url);
    meta('meta[property="og:type"]', 'content', o.tipo || 'website');
    if (o.img) { meta('meta[property="og:image"]', 'content', o.img); meta('meta[name="twitter:image"]', 'content', o.img); }
    meta('meta[name="twitter:title"]', 'content', o.titulo);
    meta('meta[name="twitter:description"]', 'content', o.desc);
  }
  const abs = u => new URL(u, location.href).href;
  const corto = (t, n) => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : t; };

  // cuerpo: párrafos separados por renglón vacío, **negrita**, [texto](https://link), links sueltos y "## subtítulo"
  function cuerpoHTML(t) {
    const inline = s => esc(s)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>')
      .replace(/\n/g, '<br>');
    return String(t || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean)
      .map(p => /^##\s+/.test(p) ? `<h2>${inline(p.replace(/^##\s+/, ''))}</h2>` : `<p>${inline(p)}</p>`).join('');
  }

  function aviso(titulo, texto) {
    pagina.innerHTML = `<div class="nota__aviso"><h1>${esc(titulo)}</h1><p>${esc(texto)}</p><a class="nota__btn" href="${ROOT}">Ir a la portada</a></div>`;
  }

  function pintarNota(n) {
    const url = urlCanon + '?id=' + encodeURIComponent(n.id);
    const desc = corto(n.bajada || n.cuerpo || n.titulo, 155);
    const fotoAbs = n.foto ? abs(foto(n)) : abs(ROOT + 'images/og-image.jpg');
    seo({ titulo: n.titulo, desc, url, img: fotoAbs, tipo: 'article' });
    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'NewsArticle', headline: corto(n.titulo, 110), description: desc,
      image: [fotoAbs], datePublished: n.fecha, dateModified: n.fecha, mainEntityOfPage: url, articleSection: secNom(n.seccion),
      author: { '@type': n.autor ? 'Person' : 'Organization', name: n.autor || 'Diario Punilla' },
      publisher: { '@type': 'NewsMediaOrganization', name: 'Diario Punilla', logo: { '@type': 'ImageObject', url: abs(ROOT + 'images/favicon-512.png') } }
    });
    document.head.appendChild(ld);

    const wa = 'https://wa.me/?text=' + encodeURIComponent(n.titulo + '\n' + url);
    const fb = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
    const compartir = extra => `<div class="nota__share${extra || ''}">
        <a class="nota__wa" href="${wa}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 000-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.2 2.2 2.2 0 00.1-1.3c0-.1-.2-.2-.5-.3z"/></svg>Compartir por WhatsApp</a>
        <a class="nota__sh" href="${fb}" target="_blank" rel="noopener" aria-label="Compartir en Facebook">Facebook</a>
        <button class="nota__sh nota__copiar" type="button">Copiar link</button>
      </div>`;
    pagina.innerHTML = `
      <a class="${kc(n.seccion)}" href="?s=${esc(n.seccion)}">${esc(secNom(n.seccion))}</a>
      ${n.volanta ? `<p class="nota__volanta">${esc(n.volanta)}</p>` : ''}
      <h1 class="nota__title">${esc(n.titulo)}</h1>
      ${n.bajada ? `<p class="nota__bajada">${esc(n.bajada)}</p>` : ''}
      <div class="byline"><span class="byline__author">${esc(n.autor || 'Redacción Diario Punilla')}</span><span class="byline__dot">·</span><time datetime="${esc(n.fecha)}">${fechaLarga(n.fecha)}</time><span class="byline__dot">·</span><span>${n.min || 1} min de lectura</span></div>
      ${compartir()}
      ${n.foto ? `<figure class="nota__foto">${img(n, '')}${n.fotoPie ? `<figcaption>${esc(n.fotoPie)}</figcaption>` : ''}</figure>` : ''}
      <div class="nota__cuerpo">${cuerpoHTML(n.cuerpo || n.bajada)}</div>
      ${n.fuente && (n.fuente.nombre || n.fuente.link) ? `<p class="nota__fuente">Fuente: ${n.fuente.link ? `<a href="${esc(n.fuente.link)}" target="_blank" rel="noopener">${esc(n.fuente.nombre || new URL(n.fuente.link).hostname.replace(/^www\./, ''))}</a>` : esc(n.fuente.nombre)}</p>` : ''}
      ${compartir(' nota__share--pie')}`;
    const adNota = $('#adNota');
    if (adNota) adNota.hidden = false;
    $$('.nota__copiar', pagina).forEach(b => b.addEventListener('click', () => {
      const listo = () => { b.textContent = '¡Copiado!'; setTimeout(() => { b.textContent = 'Copiar link'; }, 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(listo, () => prompt('Copiá el link:', url));
      else prompt('Copiá el link:', url);
    }));

    // más notas de la misma sección
    traer('notas?s=' + encodeURIComponent(n.seccion) + '&n=4').then(d => {
      const otras = (d.notas || []).filter(x => x.id !== n.id).slice(0, 3);
      const box = $('#relacionadas');
      if (!box || !otras.length) return;
      box.innerHTML = `<header class="block__head"><h2>Más de ${esc(secNom(n.seccion))}</h2><a href="?s=${esc(n.seccion)}" class="block__more">Ver todas</a></header>
        <div class="grid grid--3">${otras.map(x => H.card(x, 'card')).join('')}</div>`;
      box.hidden = false;
      box.classList.add('is-visible');
    }).catch(() => {});
  }

  function pintarListado(titulo, sub, ruta) {
    let pag = 0;
    pagina.innerHTML = `<header class="block__head"><h2>${esc(titulo)}</h2></header>${sub ? `<p class="listado__sub">${esc(sub)}</p>` : ''}
      <div class="grid grid--3 listado" id="listado"></div><p class="listado__vacio" id="listadoVacio" hidden></p>
      <button class="nota__btn listado__mas" id="listadoMas" type="button" hidden>Ver más notas</button>`;
    const grid = $('#listado'), mas = $('#listadoMas'), vacio = $('#listadoVacio');
    function cargar() {
      mas.disabled = true;
      traer(ruta + '&n=24&p=' + pag).then(d => {
        grid.insertAdjacentHTML('beforeend', (d.notas || []).map(x => H.card(x, 'card')).join(''));
        pag++;
        mas.hidden = grid.children.length >= d.total;
        mas.disabled = false;
        if (!d.total) { vacio.textContent = q ? 'No encontramos notas con esas palabras. Probá con otras.' : 'Todavía no hay notas en esta sección.'; vacio.hidden = false; }
      }).catch(() => { vacio.textContent = 'No pudimos cargar las notas. Revisá tu conexión y probá de nuevo.'; vacio.hidden = false; mas.hidden = true; });
    }
    mas.addEventListener('click', cargar);
    cargar();
  }

  // ticker, radio, menú, auspicios y "lo último" del costado
  const datosPortal = portal(d => { comunes(d); pintarUltimas(d, id); });

  if (s && !SEC[s]) { // sección nueva creada en el panel: hay que esperar la lista
    datosPortal.then(() => {
      if (SEC[s]) pintarListado(SEC[s], 'Las últimas notas de la sección', 'notas?s=' + encodeURIComponent(s));
      else pintarListado('Últimas noticias', '', 'notas?x=1');
      if (SEC[s]) seo({ titulo: SEC[s] + ' en Punilla', desc: `Las últimas noticias de ${SEC[s]} en Diario Punilla, el diario digital de Punilla.`, url: urlCanon + '?s=' + s });
    });
  } else if (id) {
    traer('nota/' + encodeURIComponent(id) + '?v=1').then(d => { usarSecciones(d.secciones); pintarNota(d.nota); })
      .catch(e => {
        seo({ titulo: 'Nota no disponible', desc: 'Esta nota de Diario Punilla no está disponible.', url: urlCanon, robots: 'noindex, follow' });
        if (e.status === 404) aviso('Esta nota ya no está disponible', 'Puede que la hayan sacado o que el link esté incompleto. Mirá las últimas noticias en la portada.');
        else aviso('No pudimos cargar la nota', 'Revisá tu conexión y probá de nuevo en unos segundos.');
      });
  } else if (s && SEC[s]) {
    seo({ titulo: SEC[s] + ' en Punilla', desc: `Las últimas noticias de ${SEC[s]} en Diario Punilla, el diario digital de Punilla.`, url: urlCanon + '?s=' + s });
    pintarListado(SEC[s], 'Las últimas notas de la sección', 'notas?s=' + encodeURIComponent(s));
  } else if (q) {
    seo({ titulo: 'Buscar: ' + q, desc: 'Resultados de búsqueda en Diario Punilla.', url: urlCanon, robots: 'noindex, follow' });
    pintarListado('Resultados para “' + q + '”', '', 'notas?q=' + encodeURIComponent(q));
  } else {
    seo({ titulo: 'Últimas noticias de Punilla', desc: 'Todas las noticias de Diario Punilla, de la más nueva a la más vieja.', url: urlCanon });
    pintarListado('Últimas noticias', '', 'notas?x=1');
  }
})();
