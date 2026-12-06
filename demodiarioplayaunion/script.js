(function(){
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var WA='5492804708892';

  // fecha en hora argentina
  var f=new Date().toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'America/Argentina/Buenos_Aires'});
  $('#fecha').textContent=f.charAt(0).toUpperCase()+f.slice(1);

  // barra de lectura + link activo
  var bar=$('#readbar');
  window.addEventListener('scroll',function(){
    var h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';
  },{passive:true});

  // menú móvil
  var tg=$('#navToggle'),lk=$('#navLinks');
  tg.addEventListener('click',function(){var o=lk.classList.toggle('open');tg.setAttribute('aria-expanded',o)});
  $$('a',lk).forEach(function(a){a.addEventListener('click',function(){lk.classList.remove('open');tg.setAttribute('aria-expanded',false)})});

  // reveal
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08}):null;
  $$('.reveal').forEach(function(el){io?io.observe(el):el.classList.add('in')});

  // filtro + buscador de notas
  var filtro='todas',q='';
  function aplicar(){
    var n=0;
    $$('#notas .nota').forEach(function(a){
      var ok=(filtro==='todas'||a.dataset.s===filtro)&&(!q||a.textContent.toLowerCase().indexOf(q)>-1);
      a.hidden=!ok;if(ok)n++;
    });
    $('#vacio').hidden=n>0;
  }
  $$('.chip').forEach(function(c){c.addEventListener('click',function(){
    $$('.chip').forEach(function(x){x.classList.remove('is-on')});c.classList.add('is-on');filtro=c.dataset.f;aplicar();
  })});
  var mapa={'#regionales':'reg','#deportes':'dep','#policiales':'pol2'};
  $$('a[href="#regionales"],a[href="#deportes"],a[href="#policiales"]').forEach(function(a){a.addEventListener('click',function(){
    var f=mapa[a.getAttribute('href')];var c=document.querySelector('.chip[data-f="'+f+'"]');if(c)c.click();
  })});
  $('#buscar').addEventListener('input',function(e){q=e.target.value.trim().toLowerCase();aplicar()});

  // formulario → WhatsApp
  $('#form').addEventListener('submit',function(e){
    e.preventDefault();
    var n=$('#fNombre').value.trim(),m=$('#fMsg').value.trim(),t=$('#fTipo').value;
    if(!n||!m){$('#formErr').hidden=false;return}
    $('#formErr').hidden=true;
    var txt='Hola Diario Playa Unión! Soy '+n+'. Tipo de info: '+t+'. '+m;
    var w=window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(txt),'_blank');if(w)w.opener=null;
  });

  // FAQ: abrir una a la vez
  $$('details').forEach(function(d){d.addEventListener('toggle',function(){if(d.open)$$('details').forEach(function(o){if(o!==d)o.open=false})})});

  // player de ejemplo (sin audio real)
  var pl=$('#player'),pb=$('#playBtn'),pe=$('#playEstado');
  pb.addEventListener('click',function(){
    var on=pl.classList.toggle('on');
    pb.textContent=on?'❚❚':'▶';
    pe.textContent=on?'Sonando una demostración visual. Acá va tu audio real.':'Cuando tengas tus audios, se cargan acá.';
  });

  // parte del mar + clima (Open-Meteo, Rawson / Playa Unión)
  var LAT=-43.3167,LON=-65.0333;
  var COD={0:'Despejado',1:'Despejado',2:'Parcial',3:'Nublado',45:'Niebla',48:'Niebla',51:'Llovizna',53:'Llovizna',55:'Llovizna',61:'Lluvia',63:'Lluvia',65:'Lluvia',80:'Chubascos',81:'Chubascos',82:'Chubascos',95:'Tormenta'};
  var pts=['N','NE','E','SE','S','SO','O','NO'];
  function get(u,ms){var c=new AbortController();var t=setTimeout(function(){c.abort()},ms||8000);return fetch(u,{signal:c.signal}).then(function(r){clearTimeout(t);if(!r.ok)throw 0;return r.json()})}
  var vel=$('#veredicto');
  Promise.all([
    get('https://api.open-meteo.com/v1/forecast?latitude='+LAT+'&longitude='+LON+'&current=temperature_2m,wind_speed_10m,wind_direction_10m,weather_code&wind_speed_unit=kmh&timezone=America%2FArgentina%2FBuenos_Aires'),
    get('https://marine-api.open-meteo.com/v1/marine?latitude='+LAT+'&longitude='+LON+'&current=wave_height,wave_period&timezone=America%2FArgentina%2FBuenos_Aires').catch(function(){return null})
  ]).then(function(r){
    var c=r[0].current,m=r[1]&&r[1].current;
    var t=Math.round(c.temperature_2m),v=Math.round(c.wind_speed_10m),d=pts[Math.round(c.wind_direction_10m/45)%8];
    $('#mTemp').textContent=t+'°C';$('#mViento').textContent=v+' km/h';$('#mDir').textContent='del '+d;
    $('#mCielo').textContent=COD[c.weather_code]||'Variable';
    $('#climaTop').textContent='Playa Unión · '+t+'°C · viento '+v+' km/h '+d;
    var ola=null;
    if(m&&m.wave_height!=null){ola=m.wave_height;$('#mOla').textContent=ola.toFixed(1)+' m';$('#mPer').textContent=m.wave_period?'período '+Math.round(m.wave_period)+' s':''}
    else{$('#mOla').textContent='s/d'}
    var msg;
    if(v>=40||(ola!==null&&ola>=2.5))msg='Mar y viento fuertes: precaución para salir a navegar o pescar desde costa.';
    else if(v>=25||(ola!==null&&ola>=1.5))msg='Condiciones moderadas: se puede salir, con atención al viento y a las olas.';
    else msg='Condiciones tranquilas para caminar la costa o salir a pescar.';
    vel.textContent=msg;
  }).catch(function(){
    $('#climaTop').textContent='Playa Unión';
    vel.textContent='No pudimos cargar el parte del mar ahora. Reintentá en unos minutos.';
    ['mTemp','mViento','mOla','mCielo'].forEach(function(i){$('#'+i).textContent='s/d'});
  });
})();
