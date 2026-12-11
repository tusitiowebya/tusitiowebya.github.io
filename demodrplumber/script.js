(function(){
'use strict';
var NUM='56976545616';
var root=document.documentElement;
var still=/\b(rm|qa)\b/.test(root.className);

var burger=document.getElementById('burger'),nav=document.getElementById('nav');
burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o?'true':'false');});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});

/* diagnóstico */
var CASOS=[
 {n:'Una llave gotea o no cierra',b:'Cierra la llave de paso del artefacto o la general para frenar el goteo.',p:'Si puedes, mándale una foto de la llave y de la pared de donde sale.'},
 {n:'Quiero instalar o cambiar una llave o grifería',b:'Ten a mano el modelo nuevo, o dile qué tipo de llave quieres (monomando, de riego, lavaplatos).',p:'Una foto de la llave actual y de la conexión ayuda a saber qué se necesita.'},
 {n:'Lavaplatos o desagüe tapado',b:'Deja de usar el lavaplatos y no eches químicos fuertes: pueden dañar la cañería.',p:'Cuéntale desde cuándo está tapado y si pasa en otro desagüe de la casa.'},
 {n:'No sale agua caliente',b:'Si tu calefón o termo es a gas, no lo manipules. Anota la marca y el modelo.',p:'Cuéntale si falla solo en una llave o en toda la casa.'},
 {n:'Humedad o fuga en una pared o cañería',b:'Cierra la llave de paso general y seca la zona para ver si sigue saliendo agua.',p:'Manda una foto de la mancha o del tramo a la vista.'},
 {n:'Huelo a gas',b:'Cierra la llave de paso del gas, abre puertas y ventanas, no enciendas fuego ni interruptores. Si el olor es fuerte, sal del lugar y llama a Bomberos al 132.',p:'Cuando estés a salvo, escríbele para coordinar la revisión.',gas:true},
 {n:'Otro trabajo de gas o aguas',b:'Su volante dice “todo trabajo de gas y aguas”. Cuéntale de qué se trata.',p:'Una foto o un audio corto ayuda a entenderlo.'}
];
var form=document.getElementById('diag'),ficha=document.getElementById('ficha'),fB=document.getElementById('fichaB'),fP=document.getElementById('fichaP'),err=document.getElementById('fErr');
form.addEventListener('change',function(e){
  if(e.target.name!=='p')return;
  var c=CASOS[+e.target.value];
  fB.textContent=c.b;fP.textContent=c.p;ficha.classList.toggle('gas',!!c.gas);err.hidden=true;
});
form.addEventListener('submit',function(e){
  e.preventDefault();
  var sel=form.querySelector('input[name=p]:checked');
  if(!sel){err.hidden=false;return;}
  var c=CASOS[+sel.value],com=document.getElementById('fCom').value.trim(),cu=document.getElementById('fCuando').value;
  var m='Hola, los vi en Google (Dr Plumber, gasfiter).\nMe pasa esto: '+c.n+'.';
  if(com)m+='\nComuna: '+com+'.';
  m+='\nPara cuándo: '+cu+'.\n¿Pueden ayudarme?';
  window.open('https://wa.me/'+NUM+'?text='+encodeURIComponent(m),'_blank','noopener');
});

/* cañería que se llena con el scroll */
var fill=document.getElementById('pipeFill'),valve=document.getElementById('pipeValve');
function pipe(){
  var h=document.documentElement.scrollHeight-window.innerHeight,p=h>0?Math.min(1,window.scrollY/h):0;
  fill.style.transform='scaleY('+p+')';valve.style.transform='translateY('+(p*(window.innerHeight-18))+'px)';
}
if(!still){window.addEventListener('scroll',pipe,{passive:true});window.addEventListener('resize',pipe);pipe();}
else{fill.style.transform='scaleY(.5)';}

var rv=[].slice.call(document.querySelectorAll('.ficha,.trab figure,.res-list li,.cont-grid>*'));
rv.forEach(function(el){el.classList.add('rv');});
if('IntersectionObserver' in window&&!still){
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.12});
  rv.forEach(function(el){io.observe(el);});
}else{rv.forEach(function(el){el.classList.add('in');});}
})();
