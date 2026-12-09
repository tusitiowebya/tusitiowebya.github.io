(function(){
  var WA='5491165393606';
  var burger=document.getElementById('burger'),nav=document.getElementById('nav');
  burger.addEventListener('click',function(){
    var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);
  });
  nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});

  var C={
    aire:['Canales de aire','La televisión argentina de todos los días, en vivo y desde tus dispositivos.','los canales de aire'],
    futbol:['Pack Fútbol','Los partidos en vivo. El Pack Fútbol está incluido en la suscripción mensual.','el Pack Fútbol'],
    deportes:['Deportes','Canales de deportes y transmisiones para seguir lo que te gusta.','los canales de deportes'],
    pelis:['Películas','Películas para elegir cuándo mirar, sin salir del sillón.','las películas'],
    series:['Series','Series para la maratón del finde o para el día a día.','las series'],
    cultura:['Cultura','Canales de cultura para mirar en familia.','los canales de cultura'],
    eventos:['Eventos','Eventos para seguir en vivo desde tu pantalla.','los eventos']
  };
  var cur='aire',n=1;
  var screen=document.getElementById('zapScreen'),wa=document.getElementById('zapWa'),dev=document.getElementById('zapDev'),out=document.getElementById('devN');
  function msg(){
    var t='Hola! Quiero suscribirme a TV Digital. Me interesa '+C[cur][2]+'. Lo voy a ver en: '+dev.value+' ('+n+(n===1?' dispositivo':' dispositivos')+').';
    wa.href='https://wa.me/'+WA+'?text='+encodeURIComponent(t);
  }
  document.querySelectorAll('.zap-remote button').forEach(function(b){
    b.addEventListener('click',function(){
      cur=b.dataset.c;
      document.querySelectorAll('.zap-remote button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});
      screen.dataset.c=cur;
      document.getElementById('zapNum').textContent='CH '+b.dataset.n;
      document.getElementById('zapName').textContent=C[cur][0];
      document.getElementById('zapTitle').textContent=C[cur][0];
      document.getElementById('zapText').textContent=C[cur][1];
      msg();
    });
  });
  document.getElementById('devMinus').addEventListener('click',function(){n=Math.max(1,n-1);out.textContent=n;msg();});
  document.getElementById('devPlus').addEventListener('click',function(){n=Math.min(4,n+1);out.textContent=n;msg();});
  dev.addEventListener('change',msg);msg();

  document.getElementById('form').addEventListener('submit',function(e){
    e.preventDefault();
    var f=e.target,nom=f.n.value.trim();
    var t='Hola! '+(nom?'Soy '+nom+'. ':'')+'Quiero suscribirme a TV Digital. Me interesa: '+f.q.value+'. Dispositivo: '+f.d.value+'.';
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(t),'_blank','noopener');
  });

  var els=document.querySelectorAll('.sec>.wrap,.band');
  els.forEach(function(el,i){el.classList.add('fade');});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}})},{threshold:.08});
    els.forEach(function(el){io.observe(el)});
  }else els.forEach(function(el){el.classList.add('in')});
})();
