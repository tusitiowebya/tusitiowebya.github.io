(function(){
'use strict';
var NUM='593992580564';
var root=document.documentElement;
var still=/\b(rm|qa)\b/.test(root.className);

/* menú */
var burger=document.getElementById('burger'),nav=document.getElementById('nav');
burger.addEventListener('click',function(){
  var o=nav.classList.toggle('open');
  burger.setAttribute('aria-expanded',o?'true':'false');
});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});

/* tablero: qué te pasó */
var CASOS={
  casa:{t:'Te quedaste afuera de tu casa',i:'Lo que más ayuda al cerrajero es saber qué puerta es y cómo cierra, para llegar con lo necesario.',
    l:['La dirección exacta y una referencia','Si la puerta es de madera o metal, y si cierra con chapa, cerrojo o los dos','Piso o departamento, si es edificio','Algo que muestre que vives ahí'],
    e1:'Dónde estás',p1:'Barrio, calle y referencia',e2:'Tipo de puerta',p2:'Ej.: madera con cerrojo',
    m:'Me quedé afuera de mi casa.'},
  auto:{t:'Te quedaste afuera de tu auto',i:'Marca, modelo y dónde está el auto ahora dicen mucho. Si está en la calle o en un parqueadero, avísalo.',
    l:['Dónde está el auto y cómo llegar','Marca, modelo y año','Si las llaves quedaron adentro o se perdieron','La matrícula, por si te la piden'],
    e1:'Dónde estás',p1:'Barrio, calle o centro comercial',e2:'Marca, modelo y año',p2:'Ej.: Chevrolet Sail 2016',
    m:'Me quedé afuera de mi auto.'},
  perdi:{t:'Perdiste la llave del auto',i:'Si no tienes copia, hay que saber qué tipo de llave lleva tu auto. Su ficha muestra llaves con control y cilindros de encendido.',
    l:['Marca, modelo y año del auto','Si tienes otra llave o ninguna','Si la llave es simple o tiene control o chip','Dónde está el auto'],
    e1:'Dónde está el auto',p1:'Barrio, calle o parqueadero',e2:'Marca, modelo y año',p2:'Ej.: Toyota Yaris 2018',
    m:'Perdí la llave de mi auto y necesito una nueva.'},
  chapa:{t:'La chapa está trabada o dañada',i:'En su ficha dicen que reparan, cambian, ajustan y dan mantenimiento a cerraduras que fallan. Cuéntales qué hace la chapa.',
    l:['Si es una puerta de casa o de un vehículo','Qué pasa: la llave no gira, no entra o se quedó atascada','Marca o modelo, si lo sabes','Una foto de la chapa'],
    e1:'Dónde estás',p1:'Barrio, calle o referencia',e2:'Qué le pasa',p2:'Ej.: la llave no gira',
    m:'Tengo una chapa trabada o dañada.'},
  cambio:{t:'Quieres cambiar o reforzar una chapa',i:'Puede ser un cambio de cilindro, un cerrojo de seguridad o una cerradura inteligente como la de sus fotos.',
    l:['Qué puerta es y de qué material','Si quieres cambiar la que tienes o sumar un cerrojo','Si te interesa una cerradura inteligente','Una foto de la puerta por dentro y por fuera'],
    e1:'Dónde está la puerta',p1:'Barrio o zona',e2:'Qué quieres hacer',p2:'Ej.: sumar un cerrojo de seguridad',
    m:'Quiero cambiar o reforzar una chapa.'},
  copia:{t:'Necesitas una copia de llave',i:'Lleva la llave original si puedes. Para llaves de auto con control o chip, dales marca, modelo y año antes de ir.',
    l:['La llave original','Si es de casa, de auto o de candado','Para auto: marca, modelo y año','Cuántas copias necesitas'],
    e1:'Desde dónde escribes',p1:'Barrio o zona',e2:'Qué llave y cuántas copias',p2:'Ej.: 2 copias de llave de casa',
    m:'Necesito una copia de llave.'}
};
var tags=[].slice.call(document.querySelectorAll('.tag'));
var cur='casa';
var $=function(i){return document.getElementById(i);};
function pinta(k){
  cur=k;var c=CASOS[k];
  tags.forEach(function(b){var on=b.dataset.k===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on?'true':'false');});
  $('pTitulo').textContent=c.t;$('pIntro').textContent=c.i;
  $('pLista').innerHTML='';
  c.l.forEach(function(x){var li=document.createElement('li');li.textContent=x;$('pLista').appendChild(li);});
  $('pEtq').textContent=c.e1;$('pDonde').placeholder=c.p1;
  $('pEtq2').textContent=c.e2;$('pDato').placeholder=c.p2;
}
tags.forEach(function(b){b.addEventListener('click',function(){pinta(b.dataset.k);});});
pinta('casa');
$('pForm').addEventListener('submit',function(e){
  e.preventDefault();
  var c=CASOS[cur],d=$('pDonde').value.trim(),x=$('pDato').value.trim();
  var m='Hola, los vi en Google (Cerrajería La Solución UIO, Quito). '+c.m;
  if(d)m+='\n'+c.e1+': '+d+'.';
  if(x)m+='\n'+c.e2+': '+x+'.';
  m+='\n¿Cuánto tardan en llegar y cuánto costaría?';
  window.open('https://wa.me/'+NUM+'?text='+encodeURIComponent(m),'_blank','noopener');
});

/* hilo que se llena con el scroll */
var hilo=$('hilo'),pasos=$('pasos');
function fill(){
  var r=pasos.getBoundingClientRect(),vh=window.innerHeight;
  var p=Math.min(1,Math.max(0,(vh*.7-r.top)/r.height));
  hilo.style.setProperty('--p',(p*100)+'%');
}
if(!still){hilo.style.setProperty('--p','0%');window.addEventListener('scroll',fill,{passive:true});window.addEventListener('resize',fill);fill();}

/* aparición */
var rv=[].slice.call(document.querySelectorAll('.pasa-head,.hacen-grid .lista,.mosaico figure,.res-main,.res-list li,.pasos li,.faq-list details,.donde-grid>*'));
rv.forEach(function(el){el.classList.add('rv');});
if('IntersectionObserver' in window&&!still){
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.1});
  rv.forEach(function(el){io.observe(el);});
}else{rv.forEach(function(el){el.classList.add('in');});}
})();
