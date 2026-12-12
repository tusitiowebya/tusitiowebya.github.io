(function(){
'use strict';
var NUM='593999067224';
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

/* plano de la casa */
var zs=[].slice.call(document.querySelectorAll('.z')),cs=[].slice.call(document.querySelectorAll('.c'));
function sel(list,attr){return list.filter(function(b){return b.classList.contains('on');}).map(function(b){return b.dataset[attr];});}
function unir(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' y '+a[a.length-1];}
function resumen(){
  var z=sel(zs,'z'),c=sel(cs,'c');
  $('resumen').textContent=(!z.length&&!c.length)?'Aún no marcaste nada.':
    (c.length?'Viste '+unir(c):'Sin plaga elegida')+(z.length?' en '+unir(z)+'.':'.');
  $('fErr').hidden=true;
}
zs.concat(cs).forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('on');b.setAttribute('aria-pressed',b.classList.contains('on')?'true':'false');resumen();});b.setAttribute('aria-pressed','false');});
$('pForm').addEventListener('submit',function(e){
  e.preventDefault();
  var z=sel(zs,'z'),c=sel(cs,'c');
  if(!z.length&&!c.length){$('fErr').hidden=false;return;}
  var m='Hola, los vi en Google (Fumiplag EC, Guayaquil). Quiero consultar por una fumigación.';
  if(c.length)m+='\nQué vi: '+unir(c)+'.';
  if(z.length)m+='\nDónde: '+unir(z)+'.';
  m+='\nLugar: '+$('fTipo').value.toLowerCase()+(($('fSector').value.trim())?' en '+$('fSector').value.trim():'')+'.';
  m+='\n¿Qué recomiendan y cuánto sería?';
  window.open('https://wa.me/'+NUM+'?text='+encodeURIComponent(m),'_blank','noopener');
});

/* tira de fotos que se desplaza con el scroll */
var tira=$('tira');
function mueve(){
  var r=tira.parentNode.getBoundingClientRect(),vh=window.innerHeight;
  var p=Math.min(1,Math.max(0,(vh-r.top)/(vh+r.height)));
  var max=Math.max(0,tira.scrollWidth-window.innerWidth);
  tira.style.transform='translate3d('+(-max*p)+'px,0,0)';
}
if(!still){window.addEventListener('scroll',mueve,{passive:true});window.addEventListener('resize',mueve);mueve();}

/* aparición */
var rv=[].slice.call(document.querySelectorAll('.plano-head,.pasos li,.res-list li,.faq-list details,.donde-grid>*'));
rv.forEach(function(el){el.classList.add('rv');});
if('IntersectionObserver' in window&&!still){
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.1});
  rv.forEach(function(el){io.observe(el);});
}else{rv.forEach(function(el){el.classList.add('in');});}
})();
