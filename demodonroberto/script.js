(function(){
  var WA = '5493512181144';
  function waUrl(t){ return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
  document.querySelectorAll('[data-wa]').forEach(function(a){ a.href = waUrl(a.getAttribute('data-wa')); a.target = '_blank'; a.rel = 'noopener'; });

  var burger = document.getElementById('burger'), nav = document.getElementById('nav');
  function closeNav(){ nav.classList.remove('open'); burger.setAttribute('aria-expanded','false'); }
  burger.addEventListener('click', function(){ var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  nav.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', closeNav); });

  var rv = document.querySelectorAll('.sec .wrap');
  rv.forEach(function(el){ el.classList.add('rv'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .05 });
    rv.forEach(function(el){ io.observe(el); });
  } else { rv.forEach(function(el){ el.classList.add('in'); }); }

  /* ---------- Elegí tu carta ---------- */
  var ARC = [
    ['El Mago','Iniciativa y recursos propios: tenés más herramientas de las que creés para empezar.'],
    ['La Sacerdotisa','Intuición y silencio: momento de escuchar lo que todavía no se dice.'],
    ['La Emperatriz','Abundancia y cuidado: algo se desarrolla si lo nutrís con paciencia.'],
    ['El Emperador','Orden y estructura: tiempo de poner límites claros y sostener decisiones.'],
    ['Los Enamorados','Elección: una decisión del corazón que pide coherencia con tus valores.'],
    ['El Carro','Avance: con foco y dirección, se supera un obstáculo.'],
    ['La Fuerza','Calma interior: la templanza pesa más que el impulso.'],
    ['El Ermitaño','Búsqueda interior: conviene frenar, reflexionar y pedir consejo con criterio.'],
    ['La Rueda de la Fortuna','Cambio de ciclo: lo que parecía fijo se mueve; adaptarse es clave.'],
    ['La Justicia','Equilibrio: decisiones claras y conscientes de sus consecuencias.'],
    ['La Templanza','Armonía: combinar, esperar y buscar el punto medio.'],
    ['La Estrella','Esperanza: una etapa de renovación y confianza en lo que viene.'],
    ['La Luna','Dudas e intuiciones: no todo es lo que parece; mirar con calma antes de decidir.'],
    ['El Sol','Claridad y vitalidad: buen momento para mostrarte y celebrar.'],
    ['El Juicio','Balance: llamado a cerrar una etapa y renacer con otra mirada.'],
    ['El Mundo','Cierre y logro: un ciclo se completa y se abre otro.']
  ];
  var topic = 'el amor', picked = false;
  var deck = document.getElementById('deck'), cards = deck.querySelectorAll('.tcard');
  var body = document.getElementById('resBody'), hint = document.getElementById('hint');
  document.querySelectorAll('#topics .opt').forEach(function(b){
    b.addEventListener('click', function(){
      document.querySelectorAll('#topics .opt').forEach(function(x){ x.classList.remove('on'); });
      b.classList.add('on'); topic = b.getAttribute('data-v'); if (picked) { reset(); }
    });
  });
  function reset(){
    picked = false; body.hidden = true; hint.hidden = false;
    cards.forEach(function(c){ c.classList.remove('flip','dim'); });
  }
  cards.forEach(function(c){
    c.addEventListener('click', function(){
      if (picked) return; picked = true;
      var a = ARC[Math.floor(Math.random() * ARC.length)];
      c.classList.add('flip');
      cards.forEach(function(o){ if (o !== c) o.classList.add('dim'); });
      document.getElementById('resName').textContent = a[0];
      document.getElementById('resTxt').textContent = 'Para ' + topic + ': ' + a[1];
      document.getElementById('resWa').href = waUrl('Hola Don Roberto! Hice la tirada en tu web, me salió "' + a[0] + '" consultando por ' + topic + '. Quiero que me la interprete en una consulta.');
      document.getElementById('resWa').target = '_blank'; document.getElementById('resWa').rel = 'noopener';
      hint.hidden = true; body.hidden = false;
    });
  });
  document.getElementById('again').addEventListener('click', reset);

  /* ---------- Galería ---------- */
  var fs = document.querySelectorAll('#filters .opt');
  fs.forEach(function(b){
    b.addEventListener('click', function(){
      fs.forEach(function(x){ x.classList.remove('on'); }); b.classList.add('on');
      var f = b.getAttribute('data-f');
      document.querySelectorAll('#gal figure').forEach(function(g){ g.classList.toggle('hide', f !== 'all' && g.getAttribute('data-c') !== f); });
    });
  });

  /* ---------- Formulario ---------- */
  document.getElementById('form').addEventListener('submit', function(){
    var n = document.getElementById('fNombre').value.trim(), t = document.getElementById('fTema').value, m = document.getElementById('fMsg').value.trim();
    var txt = 'Hola Don Roberto!' + (n ? ' Soy ' + n + '.' : '') + ' Quiero hacer una consulta de tarot sobre: ' + t + '.' + (m ? ' ' + m : '');
    window.open(waUrl(txt), '_blank', 'noopener');
  });
})();
