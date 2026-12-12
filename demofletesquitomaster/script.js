(function(){
'use strict';
var NUM='593969204526';
var root=document.documentElement;
var still=/\b(rm|qa)\b/.test(root.className);
var $=function(i){return document.getElementById(i);};

/* menú */
var burger=$('burger'),nav=$('nav');
burger.addEventListener('click',function(){
  var o=nav.classList.toggle('open');
  burger.setAttribute('aria-expanded',o?'true':'false');
});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});

/* hoja de carga */
var pasos=[].slice.call(document.querySelectorAll('.paso')),prog=[].slice.call(document.querySelectorAll('#prog li'));
var cur=0,S={tipo:'Mudanza de hogar',acceso:'casa o planta baja'};
function show(n){
  cur=n;
  pasos.forEach(function(p,i){p.hidden=i!==n;});
  prog.forEach(function(l,i){l.classList.toggle('on',i===n);l.classList.toggle('hecho',i<n);});
  $('atras').hidden=n===0;$('sigue').hidden=n===2;$('envia').hidden=n!==2;
}
function setT(id,v,vacio){var e=$(id);e.textContent=v||'Sin completar';e.classList.toggle('vacio',!v&&vacio!==false);}
function opts(id,key,tid){
  var bs=[].slice.call($(id).querySelectorAll('.o'));
  bs.forEach(function(b){b.addEventListener('click',function(){
    bs.forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b?'true':'false');});
    S[key]=b.dataset.v;var t=b.dataset.v;$(tid).textContent=t.charAt(0).toUpperCase()+t.slice(1);
  });});
}
opts('oTipo','tipo','tTipo');opts('oAcceso','acceso','tAcceso');
[['fDetalle','tDetalle'],['fPisos',null],['fDesde','tDesde'],['fHasta','tHasta'],['fFecha','tFecha']].forEach(function(p){
  $(p[0]).addEventListener('input',function(){
    if(p[1])setT(p[1],this.value.trim());
    else{var a=S.acceso.charAt(0).toUpperCase()+S.acceso.slice(1),x=this.value.trim();$('tAcceso').textContent=a+(x?' · '+x:'');}
  });
});
$('oAcceso').addEventListener('click',function(){var x=$('fPisos').value.trim();if(x){var a=S.acceso.charAt(0).toUpperCase()+S.acceso.slice(1);$('tAcceso').textContent=a+' · '+x;}});
$('sigue').addEventListener('click',function(){show(Math.min(2,cur+1));});
$('atras').addEventListener('click',function(){show(Math.max(0,cur-1));});
$('wiz').addEventListener('submit',function(e){
  e.preventDefault();
  var v=function(i){return $(i).value.trim();};
  var m='Hola, los vi en Google (Fletes y Mudanzas Quito Master). Quiero cotizar un flete.';
  m+='\nQué se mueve: '+S.tipo.toLowerCase()+(v('fDetalle')?' ('+v('fDetalle')+')':'')+'.';
  m+='\nAcceso: '+S.acceso+(v('fPisos')?', '+v('fPisos'):'')+'.';
  if(v('fDesde'))m+='\nRetiro en: '+v('fDesde')+'.';
  if(v('fHasta'))m+='\nEntrega en: '+v('fHasta')+'.';
  if(v('fFecha'))m+='\nPara cuándo: '+v('fFecha')+'.';
  m+='\n¿Me confirman el vehículo, el horario y el valor?';
  window.open('https://wa.me/'+NUM+'?text='+encodeURIComponent(m),'_blank','noopener');
});
show(0);

/* camión que avanza con el scroll */
var ruta=$('ruta'),cam=$('camion');
function drive(){
  var r=ruta.getBoundingClientRect(),vh=window.innerHeight;
  var p=Math.min(1,Math.max(0,(vh-r.top)/(vh+r.height)));
  var max=ruta.clientWidth-90-10;
  cam.style.setProperty('--x',(10+max*p)+'px');
}
if(still){cam.style.setProperty('--x','40vw');}
else{window.addEventListener('scroll',drive,{passive:true});window.addEventListener('resize',drive);drive();}

/* aparición */
var rv=[].slice.call(document.querySelectorAll('.hoja-head,.mv,.res-list li,.faq-list details,.donde-grid>*'));
rv.forEach(function(el){el.classList.add('rv');});
if('IntersectionObserver' in window&&!still){
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.1});
  rv.forEach(function(el){io.observe(el);});
}else{rv.forEach(function(el){el.classList.add('in');});}
})();
