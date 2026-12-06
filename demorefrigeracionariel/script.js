(function(){
  var WA='5493764108472';
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* menú */
  var burger=$('#burger'),nav=$('#nav');
  function closeNav(){nav.classList.remove('is-open');burger.setAttribute('aria-expanded','false')}
  burger.addEventListener('click',function(){var o=nav.classList.toggle('is-open');burger.setAttribute('aria-expanded',o)});
  $$('a',nav).forEach(function(a){a.addEventListener('click',closeNav)});

  /* termómetro del hero: baja de 12 a 4 */
  var lcd=$('#lcd');
  if(lcd&&!window.matchMedia('(prefers-reduced-motion:reduce)').matches){
    var t=12,tick=setInterval(function(){t=Math.max(4,t-0.4);lcd.textContent=t.toFixed(1)+'°C';if(t<=4)clearInterval(tick)},180);
  }else if(lcd){lcd.textContent='4.0°C'}

  /* consulta rápida */
  var hints={
    enfria:'Puede ser falta de gas, un problema del compresor o el sistema de ventilación. Se confirma midiendo en el equipo.',
    hielo:'Suele relacionarse con burletes que no sellan o con el sistema de descongelado. Conviene revisarlo antes de que tape la salida de aire.',
    agua:'Muchas veces es el desagüe tapado o una bandeja desbordada. Se revisa en el lugar.',
    ruido:'Puede venir del ventilador, del compresor o de una pieza floja. Mejor revisarlo antes de que escale.',
    ciclo:'Un equipo que arranca y corta seguido puede tener un problema de termostato, de relé o de carga de gas.',
    arranca:'Se empieza por la alimentación eléctrica, el relé y el arranque del compresor.'
  };
  var state={equipo:'Heladera con freezer',sintoma:'no enfría',k:'enfria',urgente:'Sí, es urgente: tengo mercadería adentro'};
  function msg(){
    var b=($('#barrio').value||'').trim();
    var m='Hola Ariel, necesito un técnico en refrigeración. Equipo: '+state.equipo+'. Problema: '+state.sintoma+'. '+state.urgente+'.';
    if(b)m+=' Estoy en '+b+', Posadas.';else m+=' Estoy en Posadas.';
    return m;
  }
  function render(){
    var m=msg();
    $('#ticketMsg').textContent=m;
    $('#ticketHint').textContent=hints[state.k];
    $('#ticketWa').href='https://wa.me/'+WA+'?text='+encodeURIComponent(m);
  }
  $$('.opts').forEach(function(g){
    g.addEventListener('click',function(e){
      var b=e.target.closest('.opt');if(!b)return;
      $$('.opt',g).forEach(function(x){x.classList.remove('is-on')});
      b.classList.add('is-on');
      var n=g.getAttribute('data-name');
      if(n==='equipo')state.equipo=b.dataset.v;
      if(n==='sintoma'){state.sintoma=b.dataset.v;state.k=b.dataset.k}
      if(n==='urgente')state.urgente=b.dataset.v;
      render();
    });
  });
  $('#barrio').addEventListener('input',render);
  render();

  /* botones Consultar → preselecciona equipo del formulario */
  $$('[data-pre]').forEach(function(a){
    a.addEventListener('click',function(){
      var v=a.dataset.pre,s=$('#contactForm select');
      $$('option',s).forEach(function(o){if(v.indexOf(o.textContent.split(' ')[0])===0)s.value=o.value});
    });
  });

  /* formulario de contacto */
  $('#contactForm').addEventListener('submit',function(e){
    e.preventDefault();
    var f=e.target,n=f.nombre.value.trim(),err=$('#formErr');
    if(!n){err.hidden=false;f.nombre.focus();return}
    err.hidden=true;
    var m='Hola Ariel, soy '+n+'. Necesito service para: '+f.equipo.value+'.';
    if(f.detalle.value.trim())m+=' Problema: '+f.detalle.value.trim()+'.';
    if(f.barrio.value.trim())m+=' Barrio: '+f.barrio.value.trim()+', Posadas.';
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank','noopener');
  });

  /* filtros de galería */
  $$('.flt').forEach(function(b){
    b.addEventListener('click',function(){
      $$('.flt').forEach(function(x){x.classList.remove('is-on');x.setAttribute('aria-selected','false')});
      b.classList.add('is-on');b.setAttribute('aria-selected','true');
      var f=b.dataset.f;
      $$('#gal .g').forEach(function(g){g.classList.toggle('is-hide',f!=='all'&&g.dataset.c!==f)});
    });
  });
  $$('#gal figure').forEach(function(g){g.classList.add('g')});

  /* aparición escalonada */
  var els=$$('.card,.proc__list li,.signs li,.why__stats div,details,.g');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
    els.forEach(function(el,i){el.classList.add('rv');el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
  }
})();
