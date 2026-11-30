#!/usr/bin/env node
/* =====================================================================
   TuPaginaYa v4 · home premium "La web que se arma"
   Usa los datos reales de la v3 (../tupaginaya-v3/src/data.mjs) y genera
   dist/ con rutas relativas: sirve en la raíz o en una subcarpeta de prueba.
     node build.mjs            -> preview (noindex)
     node build.mjs --prod     -> indexable, canonical a la raíz
   ===================================================================== */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, PLANES, RUBROS, SITIOS, FAQ, wa, money } from '../tupaginaya-v3/src/data.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const V3 = path.resolve(ROOT, '../tupaginaya-v3');
const CHAT_KIT = path.resolve(ROOT, '../../landings-src/_kit/tpy-chat');
const PROD = process.argv.includes('--prod');
/* preview: todo relativo en dist/ (sirve en /v4/). prod: dist-prod/ con index.html en la raíz
   y los assets de la v4 aislados en /home-v4/ para no pisar los de la v3 (subpáginas). */
const OUT = path.join(ROOT, PROD ? 'dist-prod' : 'dist');
const A = PROD ? '/home-v4/' : '';
const BR = PROD ? '/brand/' : 'brand/';
const OG = PROD ? SITE.url + '/og/home-v4.jpg' : SITE.url + '/og/home.jpg';
const ASSET_V = Date.now().toString(36);

/* Webs con aviso de suspensión al 29/11/2026: fuera del portfolio. */
const SUSPENDIDOS = new Set(['dpstudio', 'mdqvacaciones', 'saulpragart', 'eleonorasticoni', 'electrobohemia']);
const ACTIVOS = SITIOS.filter((x) => !SUSPENDIDOS.has(x.s));
const N = ACTIVOS.length;
const bySlug = Object.fromEntries(ACTIVOS.map((x) => [x.s, x]));
const HERO = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/hero-meta.json'), 'utf8'));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PROD_URL = (p) => SITE.url + p;

const ICON = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></svg>',
  out: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M7 17 17 7M9 7h8v8"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/></svg>',
  chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
};

/* ---------------------------------------------------------------------
   Hero: la primera pantalla de Ferrepehua, separada en capas.
   z = altura de cada capa en la vista explotada; tag = lo que hace esa capa
   (solo funciones reales de esa web, ver data.mjs).
   ------------------------------------------------------------------- */
const LAYERS = {
  d: [
    ['tape', 40, ''],
    ['nav', 150, 'Buscador y carrito'],
    ['trust', 110, 'Datos reales del negocio'],
    ['lead', 170, ''],
    ['title', 240, 'Diseño a medida del rubro'],
    ['ctas', 300, 'Pedido por WhatsApp'],
    ['card', 340, 'Catálogo conectado a CobrOS'],
  ],
  m: [
    ['nav', 120, 'Buscador y carrito'],
    ['trust', 90, ''],
    ['lead', 130, ''],
    ['title', 190, 'Diseño a medida'],
    ['ctas', 250, 'Pedido por WhatsApp'],
    ['card', 290, 'Catálogo CobrOS'],
  ],
};
const rig = (k) => {
  const M = HERO[k];
  const pct = (v, t) => `${(v / t * 100).toFixed(3)}%`;
  return `
      <div class="rig rig-${k}" style="--w:${k === 'd' ? 1440 : 390};--h:${k === 'd' ? 900 : 844}">
        <div class="frame-chrome" aria-hidden="true">${k === 'd'
          ? `<i></i><i></i><i></i><span>${ICON.lock}ferrepehua.com.ar</span>`
          : `<span class="notch"></span>`}</div>
        <img class="ly ly-base" src="img/hero/${k}-base.webp" alt="" width="${M.w}" height="${M.h}" decoding="async" fetchpriority="high">
        ${LAYERS[k].map(([n, z, tag]) => {
          const [x, y, w, h] = M.layers[n];
          return `<div class="ly ly-${n}" data-z="${z}" style="left:${pct(x, M.w)};top:${pct(y, M.h)};width:${pct(w, M.w)};height:${pct(h, M.h)}"><img src="img/hero/${k}-${n}.webp" alt="" decoding="async">${tag ? `<span class="tag">${esc(tag)}</span>` : ''}</div>`;
        }).join('')}
        <div class="ly ly-flat"><img src="img/show/ferrepehua-${k}.webp" alt="Página web de Ferrepehua, ferretería de Pehuajó, diseñada por TuPaginaYa" decoding="async"></div>
      </div>`;
};

/* ---------------------------------------------------------------------
   Vitrina: seis webs reales, una por rubro
   ------------------------------------------------------------------- */
const SHOW = [
  { s: 'electrogipa', big: ['Un electricista', 'matriculado.'], note: 'Tablero de térmicas interactivo: el cliente toca lo que se cortó y te escribe.' },
  { s: 'arqbelo', big: ['Un estudio de', 'arquitectura.'], note: 'Identidad editorial para mostrar obras, del primer croquis a la obra terminada.' },
  { s: 'mendozatransfer', big: ['Tours y traslados', 'en Mendoza.'], note: 'Bodegas y excursiones con reservas directas por WhatsApp.' },
  { s: 'talleros', big: ['Un software para', 'talleres.'], note: 'Landing de producto con planes, prueba gratis y registro a un clic.' },
  { s: 'liliananasuti', big: ['Una terapeuta en', 'Mar del Plata.'], note: 'Terapias explicadas una por una y reserva de turno por WhatsApp.' },
  { s: 'boro', big: ['Puentes grúa', 'en Tucumán.'], note: 'La navegación se inspira en el puente grúa que fabrican.' },
];

const rubrosActivos = RUBROS.map((r) => ({ ...r, sitios: ACTIVOS.filter((x) => x.r === r.slug) })).filter((r) => r.sitios.length);

const PASOS = [
  ['00', 'h', 'Nos contás de tu negocio', 'Qué hacés, dónde, tu logo, fotos y redes si tenés. Diez minutos de chat por WhatsApp.'],
  ['24', 'h', 'Ves tu demo, gratis', 'Una primera versión real de tu web, diseñada para tu rubro. Pedís cambios sin compromiso.'],
  ['48', 'h', 'Online con tu dominio', 'Aprobás, pagás la activación, registramos tu .com.ar y la publicamos lista para Google.'],
  ['∞', '', 'La mantenemos viva', 'Hosting, soporte y 5 actualizaciones por mes: precios, fotos, horarios, lo que necesites.'],
];

const marqueeRow = (list) => list.map((x) => `
      <a class="mq-card" href="https://${x.d}/" target="_blank" rel="noopener"><img src="img/port/${x.s}.webp" alt="Página web de ${esc(x.n)}" width="640" height="400" loading="lazy" decoding="async"><span><b>${esc(x.n)}</b>${esc(x.tipo)}${x.loc ? ` · ${esc(x.loc.split(',')[0])}` : ''}</span></a>`).join('');
const half = Math.ceil(N / 2);
const ROW1 = ACTIVOS.slice(0, half), ROW2 = ACTIVOS.slice(half);

const title = 'TuPaginaYa · Páginas web premium para negocios de toda Argentina';
const desc = 'Diseñamos la página web de tu negocio a medida, con movimiento, WhatsApp y chat 24/7. Demo gratis antes de pagar y online en 48 horas, en toda Argentina.';

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService', '@id': SITE.url + '/#org', name: SITE.name, url: SITE.url + '/',
      description: SITE.description, telephone: SITE.telE164, areaServed: { '@type': 'Country', name: 'Argentina' },
      logo: SITE.url + '/brand/icon-512.png', image: OG,
      priceRange: `${money(PLANES[0].monthly)} a ${money(PLANES[1].monthly)} por mes`,
    },
    ...PLANES.map((p) => ({
      '@type': 'Offer', '@id': SITE.url + '/#plan-' + p.id, name: p.name, description: p.short,
      price: p.monthly, priceCurrency: 'ARS', seller: { '@id': SITE.url + '/#org' },
      priceSpecification: { '@type': 'UnitPriceSpecification', price: p.monthly, priceCurrency: 'ARS', unitText: 'MONTH' },
    })),
    {
      '@type': 'FAQPage', '@id': SITE.url + '/#faq',
      mainEntity: FAQ.slice(0, 8).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
};

const html = `<!doctype html>
<html lang="es-AR" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE.url}/">
<meta name="robots" content="${PROD ? 'index, follow, max-image-preview:large' : 'noindex, nofollow'}">
<meta name="theme-color" content="#06041A">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_AR">
<meta property="og:site_name" content="TuPaginaYa">
<meta property="og:title" content="Páginas web premium para negocios de toda Argentina">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE.url}/">
<meta property="og:image" content="${OG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Páginas web premium para negocios de toda Argentina">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${OG}">
<link rel="icon" href="brand/favicon.svg" type="image/svg+xml">
<link rel="icon" href="brand/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="brand/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wdth,wght@75..100,400..700&family=Instrument+Serif:ital@1&family=JetBrains+Mono:wght@400;500;600&display=swap">
<link rel="preload" as="image" href="img/hero/d-base.webp" media="(min-width: 761px)">
<link rel="preload" as="image" href="img/hero/m-base.webp" media="(max-width: 760px)">
<link rel="stylesheet" href="assets/chat.css?v=${ASSET_V}">
<link rel="stylesheet" href="assets/v4.css?v=${ASSET_V}">
<script>
(function(){var d=document.documentElement,q=location.search;d.className=d.className.replace('no-js','js');
var lite=/[?&]lite/.test(q)||(!/[?&]full/.test(q)&&(function(){try{return sessionStorage.getItem('tpy4-lite')==='1'}catch(e){return false}})());
if(!lite&&!/[?&]full/.test(q)){try{var c=document.createElement('canvas'),g=c.getContext('webgl')||c.getContext('experimental-webgl');if(!g)lite=true;else{var i=g.getExtension('WEBGL_debug_renderer_info');var r=i?g.getParameter(i.UNMASKED_RENDERER_WEBGL):'';if(/swiftshader|llvmpipe|software|basic render/i.test(r))lite=true;}}catch(e){lite=true}}
if(lite)d.classList.add('lite');if(matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('rm');if(/[?&]qa/.test(q))d.classList.add('qa');})();
</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<a class="skip" href="#main">Saltar al contenido</a>
<canvas id="nebula" aria-hidden="true"></canvas>
<div class="grain" aria-hidden="true"></div>
<div class="cursor" aria-hidden="true"><i></i></div>

<div class="loader" aria-hidden="true">
  <img src="brand/symbol.svg" alt="" width="56" height="56">
  <p class="mono"><span class="ld-n">0</span>% · armando tu web</p>
  <div class="ld-bar"><i></i></div>
</div>

<header class="nav" id="top">
  <a class="nav-logo" href="./" aria-label="TuPaginaYa, inicio"><img src="brand/logo-horizontal.svg" alt="TuPaginaYa" width="170" height="34"></a>
  <nav class="nav-links" aria-label="Principal">
    <a href="#trabajos">Trabajos</a><a href="#proceso">Cómo funciona</a><a href="#asistente">Chat 24/7</a><a href="#planes">Planes</a><a href="#faq">Preguntas</a>
  </nav>
  <a class="btn btn-glow btn-sm" href="${wa('Hola TuPaginaYa! Quiero mi demo gratis')}" target="_blank" rel="noopener">${ICON.wa}<span>Demo gratis</span></a>
  <button class="nav-burger" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu"><i></i><i></i></button>
</header>
<div class="menu" id="menu" hidden>
  <nav aria-label="Menú móvil">
    <a href="#trabajos">Trabajos</a><a href="#proceso">Cómo funciona</a><a href="#asistente">Chat 24/7</a><a href="#planes">Planes</a><a href="#faq">Preguntas</a>
  </nav>
  <a class="btn btn-glow" href="${wa('Hola TuPaginaYa! Quiero mi demo gratis')}" target="_blank" rel="noopener">${ICON.wa}<span>Pedir mi demo gratis</span></a>
  <p class="mono">WhatsApp ${SITE.waDisplay}</p>
</div>

<main id="main">

<!-- ============ HERO: la web que se arma ============ -->
<section class="hero" id="hero">
  <div class="hero-pin">
    <div class="hero-copy">
      <p class="prompt"><span>tupaginaya.com.ar</span><span class="sep">·</span><span>${N} webs en vivo en Argentina</span></p>
      <h1><span class="h1-a">Páginas web premium</span> <span class="h1-b">para tu negocio,</span> <span class="ya">online en 48&nbsp;h.</span></h1>
      <p class="lead">Diseñamos la web de tu negocio a medida, para cualquier rubro y en toda Argentina: con movimiento, WhatsApp, catálogo y un chat que atiende 24/7. Primero ves la demo gratis; pagás solo si te gusta.</p>
      <div class="cta-row">
        <a class="btn btn-glow" href="${wa('Hola TuPaginaYa! Quiero mi demo gratis')}" target="_blank" rel="noopener">${ICON.wa}<span>Pedir mi demo gratis</span></a>
        <a class="btn btn-ghost" href="#trabajos"><span>Ver ${N} webs en vivo</span>${ICON.arrow}</a>
      </div>
      <p class="micro mono">Desde ${money(PLANES[0].monthly)}/mes + activación · sin permanencia</p>
    </div>
    <div class="scene" aria-hidden="true">
      <div class="fit fit-d">${rig('d')}</div>
      <div class="fit fit-m">${rig('m')}</div>
    </div>
    <div class="hero-cap">
      <p><span class="mono">caso real</span><b>Ferrepehua</b> · ferretería en Pehuajó, Buenos Aires</p>
      <a href="https://ferrepehua.com.ar/" target="_blank" rel="noopener">Ver la web en vivo ${ICON.out}</a>
    </div>
    <p class="hint mono" aria-hidden="true"><i></i>Scrolleá: mirá cómo se arma una web</p>
  </div>
</section>

<!-- ============ PREGUNTA ============ -->
<section class="ask" aria-labelledby="ask-t">
  <h2 id="ask-t" class="words">¿Cuánto vale una web <em>así</em> para tu negocio?</h2>
</section>

<!-- ============ VITRINA ============ -->
<section class="show" id="trabajos" aria-labelledby="show-t">
  <h2 id="show-t" class="sr">Webs reales diseñadas por TuPaginaYa</h2>
  <div class="show-pin">
    <div class="show-count mono"><span class="sc-n">01</span> / 0${SHOW.length}</div>
    <div class="show-bar"><i></i></div>
    ${SHOW.map((x, i) => {
      const s = bySlug[x.s];
      return `
    <article class="slide" data-i="${i}">
      <div class="slide-txt">
        <p class="mono slide-k">${esc(s.tipo)}${s.loc ? ` · ${esc(s.loc)}` : ''}</p>
        <h3 class="slide-h"><span>${esc(x.big[0])}</span> <span class="grad">${esc(x.big[1])}</span></h3>
        <p class="slide-p">${esc(x.note)}</p>
        <a class="slide-a" href="https://${s.d}/" target="_blank" rel="noopener">${esc(s.d)} ${ICON.out}</a>
      </div>
      <div class="device">
        <div class="dv-browser"><div class="dv-bar"><i></i><i></i><i></i><span>${esc(s.d)}</span></div><div class="dv-screen"><img src="img/show/${s.s}-d.webp" alt="Página web de ${esc(s.n)}" loading="lazy" decoding="async"></div></div>
        <div class="dv-phone"><div class="dv-screen"><img src="img/show/${s.s}-m.webp" alt="" loading="lazy" decoding="async"></div></div>
      </div>
    </article>`;
    }).join('')}
  </div>
</section>

<!-- ============ RESPUESTA ============ -->
<section class="answer" aria-labelledby="ans-t">
  <p class="mono answer-k">la respuesta</p>
  <h2 id="ans-t" class="words">Menos de lo que pensás: <em>${money(PLANES[0].activation)}</em> de activación y <em>${money(PLANES[0].monthly)}</em> por mes.</h2>
  <p class="lead">Dominio .com.ar, hosting, soporte, chat 24/7 y 5 cambios por mes incluidos. Y la demo, gratis: la ves antes de pagar nada.</p>
  <a class="btn btn-glow" href="#planes"><span>Ver qué incluye cada plan</span>${ICON.arrow}</a>
</section>

<!-- ============ MARQUESINA ============ -->
<section class="mq" aria-labelledby="mq-t">
  <div class="mq-head">
    <h2 id="mq-t"><span class="big-n">${N}</span> webs en vivo.<br><span class="ya">Ninguna se parece a otra.</span></h2>
    <p class="lead">Cada una diseñada para su rubro, con material real del negocio. Tocá cualquiera y abrila.</p>
  </div>
  <div class="mq-row" data-dir="-1"><div class="mq-track">${marqueeRow(ROW1)}${marqueeRow(ROW1)}</div></div>
  <div class="mq-row" data-dir="1"><div class="mq-track">${marqueeRow(ROW2)}${marqueeRow(ROW2)}</div></div>
</section>

<!-- ============ PROCESO 48 H ============ -->
<section class="proc" id="proceso" aria-labelledby="proc-t">
  <div class="proc-pin">
    <div class="proc-l">
      <p class="prompt"><span>#proceso</span><span class="sep">·</span><span>todo por WhatsApp</span></p>
      <h2 id="proc-t">De tu mensaje a tu web online, <span class="ya">en 48 horas.</span></h2>
      <div class="clock" aria-hidden="true"><span class="clock-n">00</span><span class="clock-u">h</span></div>
    </div>
    <ol class="proc-steps">
      ${PASOS.map(([n, u, h, p], i) => `<li class="pstep" data-i="${i}"><span class="mono">${n === '∞' ? 'todos los meses' : `hora ${n}`}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}
    </ol>
    <div class="proc-line" aria-hidden="true"><i></i></div>
  </div>
</section>

<!-- ============ ASISTENTE 24/7 ============ -->
<section class="bot" id="asistente" aria-labelledby="bot-t">
  <div class="bot-pin">
    <div class="bot-txt">
      <p class="prompt"><span>#asistente</span><span class="sep">·</span><span>incluido en los dos planes</span></p>
      <h2 id="bot-t">Tu web atiende sola, 24/7. <span class="ya">Vos solo confirmás la venta.</span></h2>
      <p class="lead">Un asistente de chat responde al instante las preguntas de siempre de tu rubro y, cuando el cliente está listo, te lo pasa por WhatsApp con su nombre y lo que necesita.</p>
      <ul class="ticks">
        <li>${ICON.check}Responde a cualquier hora, aunque estés atendiendo o durmiendo.</li>
        <li>${ICON.check}Las respuestas las armamos con vos, con datos reales de tu negocio.</li>
        <li>${ICON.check}No es una persona ni una IA: es un guion de tu rubro, sin sorpresas.</li>
      </ul>
      <button class="btn btn-glow" type="button" data-tpyc-open="inicio">${ICON.chat}<span>Probalo acá</span></button>
    </div>
    <div class="phone" aria-hidden="true">
      <div class="ph-head"><img src="brand/icon-192.png" alt="" width="32" height="32"><div><b>TuPaginaYa</b><span>En línea · 24 h</span></div></div>
      <div class="ph-body">
        <p class="mono ph-time">23:47 · ejemplo</p>
        <div class="msg in">¡Hola! 👋 ¿Querés saber cuánto sale tu web o pedir la demo gratis?</div>
        <div class="msg out">💰 Precios y planes</div>
        <div class="msg in">El Plan Profesional cuesta ${money(PLANES[0].monthly)} por mes + ${money(PLANES[0].activation)} de activación. Sin permanencia.</div>
        <div class="msg out">🎁 Quiero mi demo gratis</div>
        <div class="msg in">¡Genial! ¿Cómo se llama tu negocio y de qué rubro es?</div>
        <div class="msg out">Panadería, en Lanús</div>
        <div class="handoff">${ICON.wa}<div><b>Te llega a tu WhatsApp</b><span>Rubro: Panadería · Zona: Lanús · Quiere: demo gratis</span></div></div>
      </div>
    </div>
  </div>
</section>

<!-- ============ RUBROS ============ -->
<section class="rub" aria-labelledby="rub-t">
  <div class="wrap">
    <p class="prompt"><span>/rubros</span></p>
    <h2 id="rub-t">Hecha para tu rubro.</h2>
    <p class="lead">No es lo mismo vender herramientas que atender pacientes. Pasá por cada rubro y mirá una web real.</p>
    <ul class="rub-list">
      ${rubrosActivos.map((r, i) => `<li><a href="${PROD_URL(`/rubros/${r.slug}/`)}" data-img="img/port/${r.sitios[0].s}.webp"><span class="mono">${String(i + 1).padStart(2, '0')}</span><b>${esc(r.short)}</b><em>${r.sitios.length} ${r.sitios.length === 1 ? 'web' : 'webs'} en vivo</em>${ICON.arrow}<img class="rub-thumb" src="img/port/${r.sitios[0].s}.webp" alt="" loading="lazy" width="640" height="400"></a></li>`).join('')}
    </ul>
  </div>
  <img class="rub-float" alt="" aria-hidden="true">
</section>

<!-- ============ PLANES ============ -->
<section class="plans" id="planes" aria-labelledby="plans-t">
  <div class="wrap">
    <p class="prompt"><span>/planes</span><span class="sep">·</span><span>sin permanencia</span></p>
    <h2 id="plans-t">Dos planes. <span class="ya">Todo incluido.</span></h2>
    <div class="plan-grid">
      ${PLANES.map((p) => `
      <article class="plan${p.popular ? ' plan-pop' : ''}">
        <div class="plan-glow" aria-hidden="true"></div>
        ${p.popular ? '<p class="plan-badge mono">el más pedido</p>' : ''}
        <h3>${esc(p.name)}</h3>
        <p class="plan-short">${esc(p.short)}</p>
        <p class="plan-price"><b>${money(p.monthly)}</b><span>/mes</span></p>
        <p class="plan-act mono">+ ${money(p.activation)} de activación, una sola vez</p>
        <ul>${p.feats.map((f) => `<li>${ICON.check}${esc(f)}</li>`).join('')}</ul>
        <a class="btn ${p.popular ? 'btn-glow' : 'btn-ghost'}" href="${wa(p.wa)}" target="_blank" rel="noopener">${ICON.wa}<span>Quiero este plan</span></a>
      </article>`).join('')}
    </div>
    <p class="plans-note">Primero ves tu demo gratis. Si no te convence, no pagás nada.</p>
  </div>
</section>

<!-- ============ FAQ ============ -->
<section class="faq" id="faq" aria-labelledby="faq-t">
  <div class="wrap faq-wrap">
    <div>
      <p class="prompt"><span>/preguntas-frecuentes</span></p>
      <h2 id="faq-t">Lo que todos preguntan.</h2>
      <a class="btn btn-ghost" href="${PROD_URL('/preguntas-frecuentes/')}"><span>Ver todas</span>${ICON.arrow}</a>
    </div>
    <div class="faq-list">
      ${FAQ.slice(0, 8).map(([q, a]) => `<details><summary>${esc(q)}<i aria-hidden="true"></i></summary><p>${esc(a)}</p></details>`).join('')}
    </div>
  </div>
</section>

<!-- ============ CIERRE ============ -->
<section class="end" id="demo" aria-labelledby="end-t">
  <div class="end-orb" aria-hidden="true"></div>
  <p class="mono end-k">es el tipo de web que tu negocio necesita</p>
  <h2 id="end-t">Tu negocio también<br>puede tener <span class="ya">una así.</span></h2>
  <form class="urlbar" id="urlbar" autocomplete="off">
    <div class="urlbar-top" aria-hidden="true"><i></i><i></i><i></i><div class="urlbar-url">${ICON.lock}https://www.<b id="urlName">tunegocio</b>.com.ar</div></div>
    <div class="urlbar-form">
      <label for="negocio">¿Cómo se llama tu negocio?</label>
      <input id="negocio" name="negocio" placeholder="Escribí el nombre de tu negocio" maxlength="60">
      <button class="btn btn-glow" type="submit">${ICON.wa}<span>Pedir mi demo gratis</span></button>
    </div>
  </form>
  <p class="micro mono">Demo gratis · online en 48 h · WhatsApp ${SITE.waDisplay}</p>
</section>

</main>

<footer class="foot">
  <div class="wrap foot-in">
    <div>
      <img src="brand/logo-horizontal.svg" alt="TuPaginaYa" width="170" height="34" loading="lazy">
      <p>${esc(SITE.tagline)}</p>
    </div>
    <nav aria-label="Secundaria">
      <a href="${PROD_URL('/trabajos/')}">Trabajos</a><a href="${PROD_URL('/rubros/')}">Rubros</a><a href="${PROD_URL('/planes/')}">Planes</a><a href="${PROD_URL('/cobros/')}">CobrOS</a><a href="${PROD_URL('/guias/')}">Guías</a><a href="${PROD_URL('/referidos/')}">Referidos</a><a href="${PROD_URL('/contacto/')}">Contacto</a>
    </nav>
    <p class="mono">WhatsApp <a href="${wa('Hola TuPaginaYa!')}" target="_blank" rel="noopener">${SITE.waDisplay}</a> · © 2026 TuPaginaYa</p>
  </div>
</footer>

<div class="autos" data-state="play">
  <div class="autos-sp" role="group" aria-label="Velocidad del recorrido"><button type="button" aria-pressed="false">1×</button><button type="button" aria-pressed="true">2×</button><button type="button" aria-pressed="false">3×</button></div>
  <span class="autos-lb" aria-hidden="true">Recorrer</span>
  <button class="autos-btn" type="button" aria-label="Recorrer">
    <svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>
    <svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>
    <svg class="i-top" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M12 19V5M6 11l6-6 6 6"/></svg>
  </button>
</div>

<script src="vendor/gsap.min.js?v=${ASSET_V}" defer></script>
<script src="vendor/ScrollTrigger.min.js?v=${ASSET_V}" defer></script>
<script src="vendor/lenis.min.js?v=${ASSET_V}" defer></script>
<script src="assets/v4.js?v=${ASSET_V}" defer></script>
<script type="module" src="assets/nebula.js?v=${ASSET_V}"></script>
<script src="assets/chat.js?v=${ASSET_V}" defer></script>
<script src="assets/chat-tpy.js?v=${ASSET_V}" defer></script>
</body>
</html>
`;

/* ---------------------------------------------------------------------
   salida
   ------------------------------------------------------------------- */
fs.mkdirSync(OUT, { recursive: true });
for (const e of fs.readdirSync(OUT)) fs.rmSync(path.join(OUT, e), { recursive: true, force: true });
const write = (rel, data) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };
const copy = (from, rel) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.copyFileSync(from, f); };
const copyDir = (from, rel) => { for (const e of fs.readdirSync(from, { withFileTypes: true })) e.isDirectory() ? copyDir(path.join(from, e.name), `${rel}/${e.name}`) : copy(path.join(from, e.name), `${rel}/${e.name}`); };

const htmlOut = html.replace(/(["(])(img|assets|vendor)\//g, `$1${A}$2/`).replace(/"brand\//g, `"${BR}`);
write('index.html', htmlOut);
const AD = PROD ? 'home-v4/' : '';
for (const f of ['v4.css', 'v4.js', 'nebula.js']) copy(path.join(ROOT, 'src', f), `${AD}assets/${f}`);
for (const f of ['chat.js', 'chat.css']) copy(path.join(CHAT_KIT, f), `${AD}assets/${f}`);
write(`${AD}assets/chat-tpy.js`, fs.readFileSync(path.join(V3, 'src/assets/chat-tpy.js'), 'utf8')
  .replace('"/brand/icon-192.png"', `"${BR}icon-192.png"`)
  .replace('/*__DATA__*/null', JSON.stringify({
    wa: SITE.waNumber,
    nSitios: N,
    planes: PLANES.map((p) => ({ id: p.id, name: p.name, monthly: money(p.monthly), activation: money(p.activation) })),
    faq: FAQ,
    rubros: RUBROS.map((r) => ({ slug: r.slug, short: r.short, n: ACTIVOS.filter((x) => x.r === r.slug).length })),
  })));
copyDir(path.join(ROOT, 'src/img'), `${AD}img`);
copyDir(path.join(ROOT, 'vendor'), `${AD}vendor`);
if (PROD) copy(path.join(ROOT, 'src/og/home-v4.jpg'), 'og/home-v4.jpg');
if (!PROD) for (const f of ['favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'icon-192.png', 'symbol.svg', 'logo-horizontal.svg']) copy(path.join(V3, 'brand', f), `brand/${f}`);
console.log(`dist/ listo · ${N} webs activas · ${PROD ? 'PROD' : 'preview (noindex)'}`);
