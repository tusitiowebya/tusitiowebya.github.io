(function(){
'use strict';
var WA='5493764887421',TALLES=['S','M','L','XL','XXL'],LS='yaca-pedido';
var $=function(s){return document.querySelector(s)};
var prods=[],cart=[],PRECIO=9500,PROMO3=27000;
function $$(n){return '$'+n.toLocaleString('es-AR')}
function total(n){return Math.floor(n/3)*PROMO3+(n%3)*PRECIO}
try{cart=JSON.parse(localStorage.getItem(LS)||'[]')}catch(e){cart=[]}
function wa(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t)}
function save(){try{localStorage.setItem(LS,JSON.stringify(cart))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
/* menú */
var nav=$('#nav'),bg=$('#burger');
bg.onclick=function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
nav.onclick=function(e){if(e.target.tagName==='A')nav.classList.remove('open')};
/* catálogo con timeout y estados */
var est=$('#estado');
function cargar(){
  var ac=new AbortController(),t=setTimeout(function(){ac.abort()},8000);
  fetch('productos.json',{signal:ac.signal}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
    clearTimeout(t);prods=d;
    if(!d.length){est.textContent='Todavía no hay productos cargados. Escribinos por WhatsApp y te pasamos el catálogo.';return}
    est.className='estado hide';pintar('todos');
  }).catch(function(){est.className='estado err';est.innerHTML='No pudimos cargar los productos. <a href="'+wa('Hola YACA! Quiero ver los modelos disponibles.')+'">Consultalos por WhatsApp</a>.'});
}
function pintar(f){
  var g=$('#grilla');g.innerHTML='';
  prods.filter(function(p){return f==='todos'||p.color===f}).forEach(function(p){
    var c=document.createElement('article');c.className='card';c.dataset.id=p.id;c.dataset.t='M';c.dataset.q='1';
    c.innerHTML='<img loading="lazy" src="'+p.foto+'" alt="'+esc(p.nombre)+'"><div class="b"><h3>'+esc(p.nombre)+'</h3><p>'+esc(p.desc)+'</p><div class="tallas" aria-label="Talle">'+TALLES.map(function(t){return '<button data-t="'+t+'"'+(t==='M'?' class="on"':'')+'>'+t+'</button>'}).join('')+'</div><div class="row"><div class="qty"><button data-m="-1" aria-label="Menos">−</button><span>1</span><button data-m="1" aria-label="Más">+</button></div></div><button class="btn add">Sumar a mi pedido</button></div>';
    g.appendChild(c);
  });
}
$('#grilla').onclick=function(e){
  var c=e.target.closest('.card');if(!c)return;var b=e.target.closest('button');if(!b)return;
  if(b.dataset.t){c.dataset.t=b.dataset.t;c.querySelectorAll('.tallas button').forEach(function(x){x.classList.toggle('on',x===b)})}
  else if(b.dataset.m){var q=Math.max(1,Math.min(20,+c.dataset.q+ +b.dataset.m));c.dataset.q=q;c.querySelector('.qty span').textContent=q}
  else if(b.classList.contains('add')){
    var p=prods.filter(function(x){return x.id===c.dataset.id})[0],t=c.dataset.t,q=+c.dataset.q;
    var ex=cart.filter(function(i){return i.id===p.id&&i.t===t})[0];
    if(ex)ex.q+=q;else cart.push({id:p.id,t:t,q:q});
    save();render();abrir();
  }
};
document.querySelectorAll('.filtros button').forEach(function(b){b.onclick=function(){
  document.querySelectorAll('.filtros button').forEach(function(x){x.classList.toggle('on',x===b)});pintar(b.dataset.f)}});
/* pedido */
function prod(id){return prods.filter(function(p){return p.id===id})[0]}
function render(){
  var n=cart.reduce(function(a,i){return a+i.q},0);$('#cuenta').textContent=n;
  var tt=$('#total');if(tt)tt.textContent=n?'Total: '+$$(total(n))+(n>=3?' (promo 3 x '+$$(PROMO3)+')':''):'';
  $('#vacio').style.display=cart.length?'none':'block';$('#enviar').disabled=!cart.length;
  $('#items').innerHTML=cart.map(function(i,k){var p=prod(i.id);if(!p)return '';
    return '<div class="it"><img src="'+p.foto+'" alt=""><div><b>'+esc(p.nombre)+'</b><br><small>Talle '+i.t+' · x'+i.q+'</small></div><button data-k="'+k+'" aria-label="Quitar">×</button></div>'}).join('');
}
$('#items').onclick=function(e){var k=e.target.dataset.k;if(k!=null){cart.splice(+k,1);save();render()}};
$('#vaciar').onclick=function(){cart=[];save();render()};
function abrir(){$('#drawer').classList.add('open');$('#veil').classList.add('on');$('#drawer').setAttribute('aria-hidden','false')}
function cerrar(){$('#drawer').classList.remove('open');$('#veil').classList.remove('on');$('#drawer').setAttribute('aria-hidden','true')}
$('#abrirCarrito').onclick=abrir;$('#cerrar').onclick=cerrar;$('#veil').onclick=cerrar;
$('#enviar').onclick=function(){
  var n=$('#pn').value.trim(),l=cart.map(function(i){var p=prod(i.id);return '• '+i.q+' x '+(p?p.nombre:i.id)+' – talle '+i.t}).join('\n');
  window.open(wa('Hola YACA! '+(n?'Soy '+n+'. ':'')+'Quiero hacer este pedido:\n'+l+'\nTotal: '+$$(total(cart.reduce(function(a,i){return a+i.q},0)))+'\n¿Me confirmás disponibilidad y forma de pago?'),'_blank','noopener');
};
/* video */
var v=$('#vid'),pb=$('#playvid');
pb.onclick=function(){if(v.paused){v.play();pb.textContent='Pausar video'}else{v.pause();pb.textContent='Ver video'}};
/* galería */
var lb=$('#lb');
$('#galeria').onclick=function(e){var i=e.target.closest('img');if(!i)return;lb.querySelector('img').src=i.src;lb.querySelector('img').alt=i.alt;lb.classList.add('on')};
lb.onclick=function(){lb.classList.remove('on')};
document.addEventListener('keydown',function(e){if(e.key==='Escape'){lb.classList.remove('on');cerrar()}});
/* contacto */
$('#form').onsubmit=function(e){e.preventDefault();var f=e.target;
  if(!f.n.value.trim()||!f.m.value.trim()){alert('Completá tu nombre y la consulta.');return}
  window.open(wa('Hola YACA! Soy '+f.n.value.trim()+'. '+f.m.value.trim()),'_blank','noopener')};
$('#waHero').href=wa('Hola YACA! Quiero consultar los talles disponibles.');
$('#fab').href=wa('Hola YACA! Vi su tienda online y quiero hacer una consulta.');
$('#wa1').href=wa('Hola YACA! Quiero hacer una consulta.');
/* fade-up */
var els=document.querySelectorAll('.sec,.cuatro article,.pasos li');
els.forEach(function(x){x.classList.add('rv')});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x,i){if(x.isIntersecting){setTimeout(function(){x.target.classList.add('in')},i*70);io.unobserve(x.target)}})},{threshold:.08});els.forEach(function(x){io.observe(x)})}else els.forEach(function(x){x.classList.add('in')});
render();cargar();
})();
