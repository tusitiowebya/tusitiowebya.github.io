/* Etiqueta Negra Vinoteca — catálogo completo
   Filtros por categoría y ocasión, buscador y orden. Los filtros viajan en
   la URL (?cat= ?plan= ?q=). Comparte carrito y productos con el home (store.js). */
(function () {
  'use strict';
  var EN = window.EN;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = EN.esc;

  var params = new URLSearchParams(location.search);
  var filtro = { cat: params.get('cat') || '', plan: params.get('plan') || '', q: params.get('q') || '', orden: 'dest' };

  function visibles() {
    var q = EN.sinAcentos(filtro.q.trim());
    return EN.productos().filter(function (p) {
      if (filtro.cat && p.cat !== filtro.cat) return false;
      if (filtro.plan && (p.planes || []).indexOf(filtro.plan) < 0) return false;
      if (q && EN.sinAcentos([p.nombre, p.catNom, p.tela, (p.talles || []).join(' ')].join(' ')).indexOf(q) < 0) return false;
      return true;
    }).sort(function (a, b) {
      if (filtro.orden === 'precio-asc') return a.precio - b.precio;
      if (filtro.orden === 'precio-desc') return b.precio - a.precio;
      if (filtro.orden === 'nombre') return a.nombre.localeCompare(b.nombre, 'es');
      return (b.dest ? 1 : 0) - (a.dest ? 1 : 0) || a.nombre.localeCompare(b.nombre, 'es');
    });
  }

  function url() {
    var u = new URLSearchParams();
    ['cat', 'plan', 'q'].forEach(function (k) { if (filtro[k]) u.set(k, filtro[k]); });
    var s = u.toString();
    history.replaceState(null, '', s ? '?' + s : location.pathname);
  }

  function pintarFiltros() {
    var prods = EN.productos(), cats = [], vistos = {};
    prods.forEach(function (p) { if (!vistos[p.cat]) { vistos[p.cat] = { n: 0, nom: p.catNom }; cats.push(p.cat); } vistos[p.cat].n++; });
    $('#fCats').innerHTML = '<button type="button" class="chip' + (filtro.cat ? '' : ' on') + '" data-cat="">Todo (' + prods.length + ')</button>' +
      cats.map(function (c) {
        return '<button type="button" class="chip' + (filtro.cat === c ? ' on' : '') + '" data-cat="' + esc(c) + '">' + esc(vistos[c].nom) + ' (' + vistos[c].n + ')</button>';
      }).join('');
    $('#fPlanes').innerHTML = EN.PLANES.filter(function (pl) { return EN.porPlan(pl.id).length; }).map(function (pl) {
      return '<button type="button" class="chip' + (filtro.plan === pl.id ? ' on' : '') + '" data-plan="' + esc(pl.id) + '" aria-pressed="' + (filtro.plan === pl.id) + '">' + esc(pl.nombre) + '</button>';
    }).join('');
  }

  function render() {
    var lista = visibles(), grid = $('#catGrid');
    grid.innerHTML = lista.map(EN.tarjeta).join('');
    $$('.card', grid).forEach(function (el, i) { setTimeout(function () { el.classList.add('in'); }, Math.min(i, 10) * 35); });
    $('#vacio').hidden = lista.length > 0;
    grid.hidden = !lista.length;
    var total = EN.productos().length;
    $('#conteo').textContent = lista.length === total ? total + ' productos en el catálogo' : lista.length + ' de ' + total + ' productos';
    pintarFiltros();
  }

  EN.bindTarjetas(function () { render(); });

  document.addEventListener('click', function (e) {
    var c = e.target.closest('#fCats [data-cat]');
    if (c) { filtro.cat = c.dataset.cat; url(); render(); return; }
    var p = e.target.closest('#fPlanes [data-plan]');
    if (p) { filtro.plan = filtro.plan === p.dataset.plan ? '' : p.dataset.plan; url(); render(); }
  });

  var q = $('#q'), t;
  q.value = filtro.q;
  q.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { filtro.q = q.value; url(); render(); }, 180); });
  $('#orden').addEventListener('change', function () { filtro.orden = this.value; render(); });

  var nav = $('#nav');
  $('#burger').addEventListener('click', function () { nav.classList.toggle('open'); });
  $$('.nav-links a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); }); });
  $('#waVacio').href = EN.linkWA('Hola Etiqueta Negra! Estaba mirando el catálogo y no encontré lo que buscaba. ¿Me ayudan?');
  $('#waFloat').href = EN.linkWA('Hola Etiqueta Negra, quiero consultar por la tienda online.');
  $('#year').textContent = new Date().getFullYear();

  EN.montarCarrito();
  EN.alCambiar(function () {});
  render();
  EN.iniciar().then(render);
})();
