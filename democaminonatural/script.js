(function () {
  var NUM = '5491123982212';
  function wa(t) { return 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(t); }
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = wa(a.getAttribute('data-wa'));
    a.target = '_blank';
    a.rel = 'noopener';
  });

  var burger = document.getElementById('burger'), menu = document.getElementById('menu');
  function closeMenu() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var o = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') closeMenu(); });

  var DATA = {
    espalda: { t: 'Masaje descontracturante, tuina y ventosas', p: 'Para zonas cargadas de espalda, cuello y hombros combinamos masaje basado en medicina china con ventosas. Si hace falta, sumamos acupuntura.', m: 'Hola Camino Natural! Tengo dolor de espalda, cuello u hombros. Quiero pedir un turno.' },
    estres: { t: 'Masaje relajante y auriculoterapia', p: 'Para bajar revoluciones y armonizar la energía: masaje relajante y puntos en la oreja. Acupuntura si la sesión lo pide.', m: 'Hola Camino Natural! Vengo con estrés o ansiedad. Quiero pedir un turno.' },
    sueno: { t: 'Acupuntura y auriculoterapia', p: 'Trabajamos el equilibrio entre Yin y Yang con acupuntura y puntos de auriculoterapia, más un masaje relajante si querés cerrar la sesión.', m: 'Hola Camino Natural! No duermo bien. Quiero consultar y pedir un turno.' },
    cansancio: { t: 'Acupuntura y masaje tuina', p: 'Cuando el cansancio no se va, buscamos dónde se bloquea el flujo del Qi. Lo evaluamos en la primera consulta y armamos el recorrido.', m: 'Hola Camino Natural! Estoy con cansancio constante. Quiero pedir un turno.' },
    carrera: { t: 'La carrera de Medicina Tradicional China', p: 'Formamos profesionales con una mirada integral. Escribinos y te pasamos programa, requisitos e inscripción.', m: 'Hola Camino Natural! Quiero información sobre la carrera de Medicina Tradicional China.' }
  };
  var opts = document.querySelectorAll('.opts button');
  function show(k) {
    var d = DATA[k];
    document.getElementById('res-t').textContent = d.t;
    document.getElementById('res-p').textContent = d.p;
    var a = document.getElementById('res-a');
    a.setAttribute('data-wa', d.m);
    a.href = wa(d.m);
    a.target = '_blank';
    a.rel = 'noopener';
    opts.forEach(function (b) { b.setAttribute('aria-checked', b.getAttribute('data-k') === k ? 'true' : 'false'); });
  }
  opts.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-k')); }); });
  show('espalda');

  document.getElementById('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, n = f.n.value.trim();
    if (!n) { f.n.focus(); return; }
    var t = 'Hola Camino Natural! Soy ' + n + '. Quiero consultar por: ' + f.q.value + '.' + (f.m.value.trim() ? ' ' + f.m.value.trim() : '');
    window.open(wa(t), '_blank', 'noopener');
  });

  var rm = document.documentElement.classList.contains('rm');
  if (!rm && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.list li, .pasos li, .mtc-fig, .car-fig img, .faq details').forEach(function (el) { el.classList.add('rv'); io.observe(el); });
  }
})();
