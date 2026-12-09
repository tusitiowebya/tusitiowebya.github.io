/* Etiqueta Negra Vinoteca — home
   Nav, aparición por sección, armador "Elegí tu selección", tienda
   destacada y formulario a WhatsApp. Carrito y catálogo: store.js. */
(function () {
  'use strict';
  var EN = window.EN, CFG = EN.CFG;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var money = EN.money, esc = EN.esc;

  /* ── Nav ── */
  var nav = $('#nav');
  $('#burger').addEventListener('click', function () { nav.classList.toggle('open'); });
  $$('.nav-links a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); }); });
  $('#year').textContent = new Date().getFullYear();

  /* ── Aparición ── */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' }) : null;
  function observar(el) { if (io) io.observe(el); else el.classList.add('in'); }
  $$('[data-fade]').forEach(observar);

  /* ── Enlaces a WhatsApp con mensaje propio ── */
  var wa = function (t) { return EN.linkWA(t); };
  var heroWA = $('#heroWA'); if (heroWA) heroWA.href = wa('Hola Etiqueta Negra, vi la tienda online y quiero consultar por vinos.');
  var faqWA = $('#faqWA'); if (faqWA) faqWA.href = wa('Hola Etiqueta Negra, tengo una pregunta sobre un pedido.');
  var cWA = $('#cWA'); if (cWA) cWA.href = wa('Hola Etiqueta Negra, quiero hacer un pedido.');
  var fWA = $('#fWA'); if (fWA) fWA.href = wa('Hola Etiqueta Negra, quiero hacer un pedido.');
  var waF = $('#waFloat'); if (waF) waF.href = wa('Hola Etiqueta Negra, quiero consultar por la tienda online.');

  /* ══ Armador por ocasión + presupuesto ═══════════════════ */
  var ocasion = (EN.PLANES[0] || {}).id;
  var presupuesto = 60000;
  var sel = [];                 // [{id, qty, variante}]
  var manual = false;           // true si el usuario tocó cantidades

  function candidatos(cat, plan) {
    return EN.productos().filter(function (p) { return p.cat === cat && (p.planes || []).indexOf(plan) >= 0; });
  }
  // Un producto por rol (categoría), el más caro que entre en su parte
  // del presupuesto; si sobra, se suma otra unidad del más barato.
  function armar() {
    var plan = EN.PLANES.filter(function (x) { return x.id === ocasion; })[0];
    var roles = (plan && plan.roles) || [];
    var restante = presupuesto, usados = {}, out = [];
    roles.forEach(function (cat, i) {
      var parte = restante / (roles.length - i);
      var lista = candidatos(cat, ocasion).filter(function (p) { return !usados[p.id] && p.precio <= restante; });
      if (!lista.length) return;
      var ok = lista.filter(function (p) { return p.precio <= parte * 1.25; });
      var elegido = (ok.length ? ok : lista).sort(function (a, b) { return b.precio - a.precio; })[ok.length ? 0 : lista.length - 1];
      usados[elegido.id] = 1;
      out.push({ id: elegido.id, qty: 1, variante: EN.varianteDe(elegido) });
      restante -= elegido.precio;
    });
    // Reparte lo que sobra: unidades extra, de a una por producto.
    var guard = 0;
    while (out.length && guard++ < 12) {
      var baratos = out.map(function (it) { return { it: it, p: EN.buscar(it.id) }; })
        .filter(function (x) { return x.p.precio <= restante; })
        .sort(function (a, b) { return a.it.qty - b.it.qty || a.p.precio - b.p.precio; });
      if (!baratos.length || restante < presupuesto * 0.08) break;
      baratos[0].it.qty++; restante -= baratos[0].p.precio;
    }
    sel = out;
  }

  function total() {
    return sel.reduce(function (a, it) { var p = EN.buscar(it.id); return a + (p ? p.precio * it.qty : 0); }, 0);
  }

  function pintarOcasiones() {
    $('#armOcc').innerHTML = EN.PLANES.map(function (pl) {
      return '<button type="button" class="chip' + (pl.id === ocasion ? ' on' : '') + '" role="radio" aria-checked="' +
        (pl.id === ocasion) + '" data-occ="' + esc(pl.id) + '">' + esc(pl.nombre) + '</button>';
    }).join('');
    var pl = EN.PLANES.filter(function (x) { return x.id === ocasion; })[0];
    $('#armCopy').textContent = pl ? pl.copy : '';
  }

  function pintarTicket() {
    var pl = EN.PLANES.filter(function (x) { return x.id === ocasion; })[0];
    $('#tkOcc').textContent = pl ? pl.nombre : '—';
    var ul = $('#tkList');
    if (!sel.length) {
      ul.innerHTML = '<li class="tk-empty">Con ese presupuesto no hay una selección completa para esta ocasión. Subí un poco el monto o escribinos y la armamos a mano.</li>';
    } else {
      ul.innerHTML = sel.map(function (it, i) {
        var p = EN.buscar(it.id);
        var vars = (p.talles && p.talles.length)
          ? '<select data-var="' + i + '" aria-label="' + esc(p.tallesNom || 'Opción') + '">' + p.talles.map(function (t) {
              return '<option' + (t === it.variante ? ' selected' : '') + '>' + esc(t) + '</option>';
            }).join('') + '</select>' : '';
        return '<li class="tk-row"><img src="' + esc(p.img) + '" alt="" width="56" height="70" loading="lazy">' +
          '<div><h4>' + esc(p.nombre) + '</h4><small>' + esc(p.catNom) + ' · ' + money(p.precio) + ' c/u</small>' + vars + '</div>' +
          '<div class="tk-ctl"><b>' + money(p.precio * it.qty) + '</b><div class="qty">' +
          '<button type="button" data-q="' + i + '|-1" aria-label="Quitar uno">−</button><span>' + it.qty + '</span>' +
          '<button type="button" data-q="' + i + '|1" aria-label="Agregar uno">+</button></div></div></li>';
      }).join('');
    }
    var t = total(), left = presupuesto - t;
    $('#tkTotal').textContent = money(t);
    var l = $('#tkLeft');
    l.textContent = money(Math.abs(left));
    l.classList.toggle('over', left < 0);
    $('#tkLeftLbl').textContent = left < 0 ? 'Te pasás' : 'Te queda';
    $('#tkAdd').disabled = !sel.length;
    $('#tkWA').href = wa(mensajeSel());
  }

  function mensajeSel() {
    var pl = EN.PLANES.filter(function (x) { return x.id === ocasion; })[0];
    var lineas = sel.map(function (it) {
      var p = EN.buscar(it.id);
      return '• ' + it.qty + 'x ' + p.nombre + (it.variante ? ' (' + it.variante + ')' : '');
    }).join('\n');
    return 'Hola Etiqueta Negra! Armé esta selección en la web para: ' + (pl ? pl.nombre : 'una ocasión') +
      ' (presupuesto ' + money(presupuesto) + ').\n\n' + (lineas || '(sin productos todavía)') +
      '\n\n¿Me confirmás stock y precio?';
  }

  function recalcular() { if (!manual) armar(); pintarTicket(); }

  $('#armOcc').addEventListener('click', function (e) {
    var b = e.target.closest('[data-occ]'); if (!b) return;
    ocasion = b.dataset.occ; manual = false; pintarOcasiones(); recalcular();
  });
  var rng = $('#armBudget');
  rng.addEventListener('input', function () {
    presupuesto = +rng.value; manual = false;
    $('#armBudgetOut').textContent = money(presupuesto); recalcular();
  });
  $('#tkList').addEventListener('click', function (e) {
    var q = e.target.closest('[data-q]'); if (!q) return;
    var par = q.dataset.q.split('|'), i = +par[0], d = +par[1];
    sel[i].qty = Math.max(0, sel[i].qty + d);
    sel = sel.filter(function (it) { return it.qty > 0; });
    manual = true; pintarTicket();
  });
  $('#tkList').addEventListener('change', function (e) {
    var s = e.target.closest('[data-var]'); if (!s) return;
    sel[+s.dataset.var].variante = s.value; manual = true; pintarTicket();
  });
  $('#tkAdd').addEventListener('click', function () {
    sel.forEach(function (it) { EN.agregar(it.id, it.variante, it.qty); });
    var nav = $('#navCart'); nav.classList.add('bump'); setTimeout(function () { nav.classList.remove('bump'); }, 420);
    var b = $('#tkAdd'); b.textContent = 'Listo, está en tu pedido';
    setTimeout(function () { b.textContent = 'Sumar todo a mi pedido'; }, 2200);
    $('#navCart').click();
  });

  /* ══ Tienda destacada ════════════════════════════════════ */
  var cat = '';
  function pintarTienda() {
    var prods = EN.productos();
    var cats = [], vistos = {};
    prods.forEach(function (p) { if (!vistos[p.cat]) { vistos[p.cat] = 1; cats.push(p); } });
    $('#tabs').innerHTML = '<button type="button" class="chip' + (cat ? '' : ' on') + '" data-cat="">Destacados</button>' +
      cats.map(function (p) {
        return '<button type="button" class="chip' + (cat === p.cat ? ' on' : '') + '" data-cat="' + esc(p.cat) + '">' + esc(p.catNom) + '</button>';
      }).join('');
    var lista = cat ? prods.filter(function (p) { return p.cat === cat; }) : prods.filter(function (p) { return p.dest; });
    var st = $('#gridState');
    st.hidden = lista.length > 0;
    st.textContent = 'No hay productos en esta categoría por ahora. Escribinos por WhatsApp y te contamos qué hay.';
    var g = $('#grid');
    g.innerHTML = lista.slice(0, 8).map(EN.tarjeta).join('');
    $$('.card', g).forEach(function (el, i) { setTimeout(function () { el.classList.add('in'); }, Math.min(i, 8) * 45); });
  }
  $('#tabs').addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]'); if (!b) return;
    cat = b.dataset.cat; pintarTienda();
  });
  EN.bindTarjetas(function () { pintarTienda(); });

  // Botones "Sumar" de las novedades reales
  $$('[data-add-id]').forEach(function (b) {
    b.addEventListener('click', function () {
      var p = EN.buscar(b.dataset.addId); if (!p) return;
      EN.agregar(p.id, EN.varianteDe(p), 1);
      var n = $('#navCart'); n.classList.add('bump'); setTimeout(function () { n.classList.remove('bump'); }, 420);
      var t = b.textContent; b.textContent = 'Sumado al pedido';
      setTimeout(function () { b.textContent = t; }, 1800);
    });
  });

  /* ══ Formulario → WhatsApp ═══════════════════════════════ */
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault();
    var nom = $('#fNom').value.trim(), err = $('#fErr');
    if (nom.length < 2) { err.hidden = false; $('#fNom').focus(); return; }
    err.hidden = true;
    var msg = 'Hola Etiqueta Negra! Soy ' + nom + '. Estoy buscando: ' + $('#fQue').value + '.' +
      ($('#fMsg').value.trim() ? '\n' + $('#fMsg').value.trim() : '');
    window.open(wa(msg), '_blank', 'noopener');
  });

  /* ══ Init ════════════════════════════════════════════════ */
  EN.montarCarrito();
  EN.alCambiar(function () { /* el contador lo pinta el carrito */ });
  pintarOcasiones(); armar(); pintarTicket(); pintarTienda();
  $('#armBudgetOut').textContent = money(presupuesto);
  EN.iniciar().then(function () {
    if (!manual) armar();
    pintarOcasiones(); pintarTicket(); pintarTienda();
  });
})();
