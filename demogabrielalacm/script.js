(function(){
  var WA = '5493873436756';
  function waUrl(t){ return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }

  document.querySelectorAll('[data-wa]').forEach(function(a){
    a.href = waUrl(a.getAttribute('data-wa'));
    a.target = '_blank'; a.rel = 'noopener';
  });

  var burger = document.getElementById('burger'), nav = document.getElementById('nav');
  function closeNav(){ nav.classList.remove('open'); burger.setAttribute('aria-expanded','false'); }
  burger.addEventListener('click', function(){
    var o = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
  nav.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', closeNav); });

  var rv = document.querySelectorAll('.sec .wrap, .hero-txt, .phone');
  rv.forEach(function(el){ el.classList.add('rv'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .08 });
    rv.forEach(function(el, i){ el.style.transitionDelay = (i % 3) * 60 + 'ms'; io.observe(el); });
  } else { rv.forEach(function(el){ el.classList.add('in'); }); }

  /* ---------- Calendario de contenido ---------- */
  var DAYS = ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
  var SLOTS = { '3': [0,2,4], '4': [0,1,3,5], '5': [0,1,2,3,4] };
  var IDEAS = {
    'Que me conozcan': ['Presentación de la marca','Detrás de escena','Quién está detrás','Historia de la marca','Un día en la marca'],
    'Vender más': ['Producto o servicio','Beneficio clave','Oferta o novedad','Cómo se usa / cómo funciona','Respuesta a una duda'],
    'Fidelizar clientes': ['Cliente real','Consejo útil','Pregunta a la comunidad','Agradecimiento','Novedad para clientes'],
    'Ordenar mi marca': ['Mensaje de marca','Estilo visual','Contenido de valor','Presentación del servicio','Pieza de identidad']
  };
  var FORMATS = ['Reel','Carrusel','Historia','Foto','Post'];
  var state = { meta: 'Que me conozcan', freq: '4', redes: ['Instagram'] };

  function read(){
    document.querySelectorAll('#calForm .opts').forEach(function(g){
      var on = Array.prototype.map.call(g.querySelectorAll('.opt.on'), function(b){ return b.getAttribute('data-v'); });
      var n = g.getAttribute('data-name');
      if (n === 'redes') state.redes = on.length ? on : ['Instagram'];
      else state[n] = on[0];
    });
  }

  function render(){
    read();
    var slots = SLOTS[state.freq], ideas = IDEAS[state.meta], board = document.getElementById('board');
    board.innerHTML = '';
    var k = 0, lines = [];
    DAYS.forEach(function(d, i){
      var col = document.createElement('div'); col.className = 'day';
      col.innerHTML = '<b>' + d + '</b>';
      if (slots.indexOf(i) > -1) {
        var red = state.redes[k % state.redes.length], idea = ideas[k % ideas.length], fmt = FORMATS[(k + i) % FORMATS.length];
        var p = document.createElement('div'); p.className = 'pill';
        p.style.animationDelay = (k * 70) + 'ms';
        p.innerHTML = fmt + '<small>' + idea + '</small><small>' + red + '</small>';
        col.classList.add('has'); col.appendChild(p);
        lines.push(d + ': ' + fmt + ' · ' + idea + ' (' + red + ')');
        k++;
      }
      board.appendChild(col);
    });
    document.getElementById('boardNote').textContent =
      state.freq + ' publicaciones por semana en ' + state.redes.join(', ') + ' con el objetivo de "' + state.meta.toLowerCase() + '".';
    state.lines = lines;
  }

  document.querySelectorAll('#calForm .opts').forEach(function(g){
    var multi = g.classList.contains('multi');
    g.addEventListener('click', function(e){
      var b = e.target.closest('.opt'); if (!b) return;
      if (multi) {
        b.classList.toggle('on');
        if (!g.querySelector('.opt.on')) b.classList.add('on');
      } else {
        g.querySelectorAll('.opt').forEach(function(x){ x.classList.remove('on'); });
        b.classList.add('on');
      }
      render();
    });
  });

  document.getElementById('calSend').addEventListener('click', function(){
    var marca = document.getElementById('calMarca').value.trim();
    var t = 'Hola Gabriela! ' + (marca ? 'Mi marca es ' + marca + '. ' : '') +
      'Armé este calendario en tu web (' + state.freq + ' por semana, objetivo: ' + state.meta.toLowerCase() + '):\n' +
      state.lines.join('\n') + '\nMe gustaría charlarlo con vos.';
    window.open(waUrl(t), '_blank', 'noopener');
  });
  render();

  document.getElementById('cform').addEventListener('submit', function(){
    var n = document.getElementById('cNombre').value.trim();
    if (!n) { document.getElementById('cNombre').focus(); return; }
    var m = document.getElementById('cMarca').value.trim();
    var q = document.getElementById('cQue').value;
    var t = 'Hola Gabriela! Soy ' + n + (m ? ' (marca: ' + m + ')' : '') + '. Quiero consultarte por: ' + q + '.';
    window.open(waUrl(t), '_blank', 'noopener');
  });
})();
