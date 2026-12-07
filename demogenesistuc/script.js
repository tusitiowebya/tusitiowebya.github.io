// Escuela de Instrucción Génesis — demo TuPaginaYa
(function () {
  'use strict';
  var WA = '5493813375211';
  var waLink = function (txt) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(txt); };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  // Links de WhatsApp con mensaje específico
  $$('[data-wa]').forEach(function (a) { a.href = waLink(a.getAttribute('data-wa')); a.target = '_blank'; a.rel = 'noopener'; });

  // Menú mobile
  var burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }); });

  // Fotos del legajo (hero): rotan solas
  var fotos = $$('.legajo-photo img'), fi = 0;
  if (fotos.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(function () {
      fotos[fi].classList.remove('is-on');
      fi = (fi + 1) % fotos.length;
      fotos[fi].classList.add('is-on');
    }, 4200);
  }

  // Aparición al hacer scroll
  var rvs = $$('.sec-head, .fz, .areas li, .afiche, .parte-form fieldset, .parte-out, .pilares-list li, .gal figure, .pasos li, .egr-photos, .egr-copy, .sede-card, .mapa, .acc details, .ct-form, .ct-copy');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rvs.forEach(function (el, i) { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  }

  // ===== Parte de aptitud (autoevaluación) =====
  var st = { fuerza: 'Policía de Tucumán', cuando: 'entre 3 y 6 meses', meses: 4, teo: 1, psi: 0 };
  var NIV = ['A reforzar', 'En camino', 'Firme'];

  $$('#parteForm .chips').forEach(function (g) {
    var name = g.getAttribute('data-name');
    $$('.chip', g).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.chip', g).forEach(function (x) { x.classList.remove('is-on'); });
        b.classList.add('is-on');
        var v = b.getAttribute('data-v');
        if (name === 'teo' || name === 'psi') st[name] = +v;
        else st[name] = v;
        if (name === 'cuando') st.meses = +b.getAttribute('data-m');
        calc(true);
      });
    });
  });

  var rngs = $$('#parteForm input[type=range]');
  rngs.forEach(function (r) {
    var paint = function () {
      r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
      r.nextElementSibling.textContent = r.value;
    };
    r.addEventListener('input', function () { paint(); calc(false); });
    paint();
  });

  // Puntaje físico 0-100 con referencias de entrenamiento (no son tablas oficiales)
  function fisico() {
    var f = Math.min(+$('#flex').value / 30, 1);
    var a = Math.min(+$('#abd').value / 40, 1);
    var c = Math.min(+$('#run').value / 20, 1);
    return Math.round((f * 0.33 + a * 0.27 + c * 0.4) * 100);
  }
  function nivel(p) { return p < 45 ? 0 : p < 75 ? 1 : 2; }

  function calc(bump) {
    var pf = fisico();
    var pt = [20, 55, 90][st.teo];
    var pp = [15, 55, 90][st.psi];
    var lv = { fis: nivel(pf), teo: nivel(pt), psi: nivel(pp) };
    set('fis', 'Fis', pf, lv.fis);
    set('teo', 'Teo', pt, lv.teo);
    set('psi', 'Psi', pp, lv.psi);
    $('#poFuerza').textContent = st.fuerza === 'Todavía no sé' ? 'Fuerza a definir' : st.fuerza;

    var flojas = [lv.fis, lv.teo, lv.psi].filter(function (x) { return x === 0; }).length;
    var prog, why;
    if (st.meses <= 2) {
      prog = 'Programa de 3 meses';
      why = 'Rendís pronto: conviene arrancar ya y concentrar el trabajo en lo que más te cuesta.';
    } else if (st.meses >= 6 && flojas >= 1) {
      prog = 'Programa de 6 meses';
      why = 'Tenés tiempo para construir la base desde abajo y llegar firme en las tres áreas.';
    } else if (flojas >= 2) {
      prog = 'Programa de 6 meses';
      why = 'Hay más de un área para reforzar: con 6 meses llegás sin correr.';
    } else {
      prog = 'Programa de 3 meses';
      why = 'Tu base es buena: 3 meses para pulir y llegar en tu mejor nivel.';
    }
    var nombres = { fis: 'el físico', teo: 'lo teórico', psi: 'el psicotécnico' };
    var orden = Object.keys(lv).sort(function (a, b) { return lv[a] - lv[b]; });
    var first = lv[orden[0]] === 2 ? 'Vas bien en todo: a sostener el ritmo.' : 'Primero: ' + nombres[orden[0]] + '.';
    $('#poProg').textContent = prog;
    $('#poWhy').textContent = why;
    $('#poFirst').textContent = first;

    var stamp = $('#poStamp');
    stamp.innerHTML = flojas === 0 ? 'Buen<br>punto de partida' : 'Listo para<br>arrancar';
    if (bump) { stamp.classList.remove('bump'); void stamp.offsetWidth; stamp.classList.add('bump'); }

    var msg = 'Hola Génesis! Hice la autoevaluación en la web.\n' +
      '• Fuerza: ' + st.fuerza + '\n' +
      '• Rindo: ' + st.cuando + '\n' +
      '• Físico: ' + $('#flex').value + ' flexiones, ' + $('#abd').value + ' abdominales en 1 min, ' + $('#run').value + ' min corriendo (' + NIV[lv.fis] + ')\n' +
      '• Teórico: ' + NIV[lv.teo] + ' · Psicotécnico: ' + NIV[lv.psi] + '\n' +
      'Me sugirió el ' + prog.toLowerCase() + '. ¿Me pasan sedes, horarios y valores?';
    $('#poWa').href = waLink(msg);
  }
  function set(area, id, p, l) {
    var li = $('.po-areas li[data-area="' + area + '"]');
    li.setAttribute('data-lv', l);
    $('#po' + id).textContent = NIV[l];
    $('#bar' + id).style.width = Math.max(8, p) + '%';
  }
  $('#poWa').target = '_blank';
  $('#poWa').rel = 'noopener';
  calc(false);

  // ===== Filtro de galería =====
  $$('.filtros .chip').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.filtros .chip').forEach(function (x) { x.classList.remove('is-on'); });
      b.classList.add('is-on');
      var f = b.getAttribute('data-f');
      $$('#gal figure').forEach(function (fig) {
        var show = f === 'todo' || fig.getAttribute('data-c') === f;
        fig.classList.toggle('is-off', !show);
        if (show) fig.classList.add('in');
      });
    });
  });

  // ===== Sedes =====
  var SEDES = [
    { n: 'Sede Parque 9 de Julio', t: 'San Miguel de Tucumán. Entrenamos en el parque, con circuito, césped y espacio para trabajar en grupo.', q: 'Parque 9 de Julio, San Miguel de Tucumán', wa: 'Hola Génesis! Quiero entrenar en la sede Parque 9 de Julio. ¿Qué horarios tienen?' },
    { n: 'Sede Alderetes', t: 'Alderetes, Tucumán. La opción más cómoda si vivís para el lado este del Gran Tucumán.', q: 'Alderetes, Tucumán', wa: 'Hola Génesis! Quiero entrenar en la sede de Alderetes. ¿Qué horarios tienen?' }
  ];
  $$('.sedes-tabs .chip').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.sedes-tabs .chip').forEach(function (x) { x.classList.remove('is-on'); x.setAttribute('aria-selected', 'false'); });
      b.classList.add('is-on'); b.setAttribute('aria-selected', 'true');
      var s = SEDES[+b.getAttribute('data-sede')];
      $('#sedeNombre').textContent = s.n;
      $('#sedeTxt').textContent = s.t;
      $('#mapa').src = 'https://www.google.com/maps?q=' + encodeURIComponent(s.q) + '&output=embed';
      $('#sedeWa').href = waLink(s.wa);
    });
  });

  // ===== Formulario de contacto → WhatsApp =====
  $('#ctForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, nom = f.nombre.value.trim();
    if (!nom) { f.nombre.classList.add('err'); f.nombre.focus(); return; }
    f.nombre.classList.remove('err');
    var msg = 'Hola Génesis! Soy ' + nom + '.\n• Fuerza: ' + f.fuerza.value + '\n• Sede: ' + f.sede.value +
      (f.msg.value.trim() ? '\n• Consulta: ' + f.msg.value.trim() : '') + '\n¿Me pasan horarios y valores?';
    window.open(waLink(msg), '_blank', 'noopener');
  });
})();
