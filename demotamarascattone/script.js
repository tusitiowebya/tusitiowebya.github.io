// Dra. Tamara M. Scattone — demo TuPaginaYa
(function () {
  'use strict';
  var WA = '5491126054242';
  var waLink = function (t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  // WhatsApp con mensaje específico (respeta el número de cada link)
  $$('[data-wa]').forEach(function (a) {
    var num = (a.getAttribute('href').match(/wa\.me\/(\d+)/) || [0, WA])[1];
    a.href = 'https://wa.me/' + num + '?text=' + encodeURIComponent(a.getAttribute('data-wa'));
    a.target = '_blank'; a.rel = 'noopener';
  });

  // Menú mobile
  var burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }); });

  // Video del hero: pausa fuera de pantalla
  var v = $('.hoja-video');
  if (v && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }).observe(v);
  }

  // Aparición al scroll
  var rvs = $$('.sec-head, .ar, .div-copy, .div-placa, .rs-tabs, .rs-card, .check, .azar-placa, .pasos li, .sobre-foto, .sobre-copy, .gu-grid figure, .acc details, .ct-form, .ct-copy');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rvs.forEach(function (el, i) { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el); });
  }

  // ===== ¿Qué necesitás resolver? =====
  var CASOS = {
    divorcio: {
      tag: 'Divorcio', tit: 'Me quiero divorciar',
      txt: 'Un divorcio no es solamente terminar un matrimonio: hay decisiones que afectan tu presente y tu futuro. Se puede hacer en modalidad express, 100% virtual, con sentencia entre 30 y 90 días.',
      def: ['Cuidado personal de los hijos', 'Régimen de comunicación', 'Cuota alimentaria', 'Vivienda y división de bienes'],
      doc: ['DNI de ambos', 'Acta de matrimonio', 'Partidas de nacimiento de los hijos, si hay', 'Último domicilio conyugal'],
      mod: 'Modalidad: 100% virtual. Planes en hasta 12 cuotas sin tarjeta.',
      wa: 'Hola Dra. Scattone! Me quiero divorciar y quisiera saber cómo es el divorcio express.'
    },
    cuota: {
      tag: 'Cuota alimentaria', tit: 'No me pasan la cuota (o no alcanza)',
      txt: 'La obligación alimentaria corresponde a ambos progenitores, según sus posibilidades económicas y las necesidades de los hijos. Si no se cumple, existen herramientas legales para hacerla valer.',
      def: ['Solicitar una cuota', 'Pedir un aumento', 'Reclamar una deuda alimentaria'],
      doc: ['Partidas de nacimiento de los hijos', 'Gastos de los chicos (colegio, salud, actividades)', 'Lo que se pagó hasta ahora, si hay registro'],
      mod: 'Modalidad: presencial o virtual. Primera consulta por WhatsApp.',
      wa: 'Hola Dra. Scattone! Necesito asesoramiento por la cuota alimentaria de mis hijos.'
    },
    hijos: {
      tag: 'Responsabilidad parental', tit: 'No nos ponemos de acuerdo con los chicos',
      txt: 'La separación no elimina las responsabilidades parentales ni el derecho de los chicos a mantener el vínculo con ambos. La organización debe priorizar su bienestar y su interés superior.',
      def: ['Con quién viven y cómo se reparte el cuidado', 'Días, fiestas y vacaciones', 'Quién afronta qué gastos'],
      doc: ['Partidas de nacimiento', 'Acuerdos previos, si existen (aunque sean informales)', 'Horarios de colegio y actividades'],
      mod: 'Buscamos primero un acuerdo; si no lo hay, lo resolvemos por la vía que corresponda.',
      wa: 'Hola Dra. Scattone! Con el otro progenitor no nos ponemos de acuerdo con los chicos y necesito asesoramiento.'
    },
    viaje: {
      tag: 'Viajes con menores', tit: 'Quiero viajar al exterior con mi hijo',
      txt: 'Si viajás con un hijo menor de edad sin el otro progenitor, necesitás la autorización correspondiente. Si hay desacuerdo entre los padres, la cuestión se puede resolver judicialmente.',
      def: ['Autorización de viaje', 'Destino y fechas', 'Qué pasa si el otro progenitor no firma'],
      doc: ['DNI y pasaporte del menor', 'Partida de nacimiento', 'Fechas y destino del viaje'],
      mod: 'Consejo: verlo antes de comprar los pasajes.',
      wa: 'Hola Dra. Scattone! Quiero viajar al exterior con mi hijo menor y necesito saber qué autorización necesito.'
    },
    auto: {
      tag: 'Sucesión automotor', tit: 'Falleció el titular de un auto',
      txt: 'Si el vehículo está inscripto a nombre de una persona fallecida, generalmente hay que iniciar la sucesión para poder transferirlo, aunque el auto sea el único bien que dejó.',
      def: ['Quiénes son los herederos', 'Inicio de la sucesión', 'Transferencia del vehículo'],
      doc: ['Partida de defunción', 'Título del automotor', 'Partidas que acrediten el vínculo familiar'],
      mod: 'No dejes pasar el tiempo ni hagas trámites sin asesorarte antes.',
      wa: 'Hola Dra. Scattone! Falleció el titular de un auto y quiero transferirlo. ¿Cómo hago?'
    },
    sucesion: {
      tag: 'Sucesiones', tit: 'Falleció un familiar con bienes',
      txt: 'La sucesión ordena quiénes heredan y cómo se distribuyen los bienes: casa, auto, cuentas. Te acompaño en todo el trámite para que quede en regla.',
      def: ['Declaratoria de herederos', 'Inventario de bienes', 'Distribución entre los herederos'],
      doc: ['Partida de defunción', 'Partidas que acrediten el vínculo', 'Escrituras, títulos o datos de los bienes'],
      mod: 'Modalidad: presencial o virtual. Planes de pago a consultar.',
      wa: 'Hola Dra. Scattone! Falleció un familiar y necesito iniciar la sucesión.'
    }
  };
  var card = $('#rsCard');
  function li(arr) { return arr.map(function (x) { return '<li>' + x + '</li>'; }).join(''); }
  function show(k, anim) {
    var c = CASOS[k];
    $('#rsTag').textContent = c.tag;
    $('#rsTit').textContent = c.tit;
    $('#rsTxt').textContent = c.txt;
    $('#rsDef').innerHTML = li(c.def);
    $('#rsDoc').innerHTML = li(c.doc);
    $('#rsMod').textContent = c.mod;
    var w = $('#rsWa'); w.href = waLink(c.wa); w.target = '_blank'; w.rel = 'noopener';
    if (anim) { card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap'); }
  }
  $$('.rs-tab').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.rs-tab').forEach(function (x) { x.classList.remove('is-on'); x.setAttribute('aria-selected', 'false'); });
      b.classList.add('is-on'); b.setAttribute('aria-selected', 'true');
      show(b.getAttribute('data-k'), true);
      if (window.innerWidth <= 900) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  show('divorcio', false);

  // ===== 6 cosas que no podés dejar al azar =====
  var cks = $$('.ck input');
  function upd() {
    var faltan = cks.filter(function (c) { return !c.checked; }).map(function (c) { return c.value; });
    var hechos = cks.length - faltan.length;
    $('#ckBar').style.width = (hechos / cks.length * 100) + '%';
    var txt, msg;
    if (!faltan.length) {
      txt = 'Tienen todo acordado. Conviene dejarlo por escrito y homologado.';
      msg = 'Hola Dra. Scattone! Me estoy divorciando y ya tenemos todo acordado. Quisiera dejarlo por escrito y homologado.';
    } else {
      txt = faltan.length === 1 ? 'Te queda 1 tema por acordar: ' + faltan[0] + '.' : 'Te quedan ' + faltan.length + ' temas por acordar.';
      msg = 'Hola Dra. Scattone! Me estoy divorciando. Ya tenemos acordado: ' + (hechos ? cks.filter(function (c) { return c.checked; }).map(function (c) { return c.value; }).join(', ') : 'nada todavía') + '. Nos falta: ' + faltan.join(', ') + '.';
    }
    $('#ckTxt').textContent = txt;
    var w = $('#ckWa'); w.href = waLink(msg); w.target = '_blank'; w.rel = 'noopener';
  }
  cks.forEach(function (c) { c.addEventListener('change', upd); });
  upd();

  // ===== Formulario → WhatsApp =====
  $('#ctForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, n = f.nombre.value.trim();
    if (!n) { f.nombre.classList.add('err'); f.nombre.focus(); return; }
    f.nombre.classList.remove('err');
    var msg = 'Hola Dra. Scattone! Soy ' + n + '.\n• Tema: ' + f.tema.value + '\n• Consulta: ' + f.modo.value +
      (f.msg.value.trim() ? '\n• ' + f.msg.value.trim() : '');
    window.open(waLink(msg), '_blank', 'noopener');
  });
})();
