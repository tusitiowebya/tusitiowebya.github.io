(function(){
'use strict';
var NUM='56994158796';
var root=document.documentElement;
var still=/\b(rm|qa)\b/.test(root.className);

/* menú */
var burger=document.getElementById('burger'),nav=document.getElementById('nav');
burger.addEventListener('click',function(){
  var o=nav.classList.toggle('open');
  burger.setAttribute('aria-expanded',o?'true':'false');
});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});

/* armador de flete */
var H={'Cama':60,'Refrigerador':90,'Lavadora':58,'Sofá':50,'Closet o mueble grande':95,'Mesa o escritorio':40,'Bicicleta':68,'Cajas':36};
var items=[].slice.call(document.querySelectorAll('.item'));
var bedBox=document.getElementById('bedBox'),bedEmpty=document.getElementById('bedEmpty'),sug=document.getElementById('sugiere');
var cuenta={};
function total(){return items.reduce(function(a,it){return a+(cuenta[it.dataset.k]||0)*parseFloat(it.dataset.p);},0);}
function render(){
  var t=total();
  [].slice.call(bedBox.querySelectorAll('.blk')).forEach(function(b){b.remove();});
  bedEmpty.hidden=t>0;
  var cap=t<=16?16:(t<=34?34:t);
  items.forEach(function(it){
    var k=it.dataset.k,n=cuenta[k]||0,p=parseFloat(it.dataset.p);
    for(var i=0;i<n;i++){
      var b=document.createElement('div');
      b.className='blk'+(p>=5?' big':'')+(t>34?' over':'');
      b.style.width='calc('+(p/cap*100)+'% - 3px)';
      b.style.height=H[k]+'%';
      b.textContent=k==='Closet o mueble grande'?'Mueble':(k==='Mesa o escritorio'?'Mesa':k);
      bedBox.appendChild(b);
    }
  });
  var txt;
  if(t===0)txt='Suma al menos una cosa para ver una sugerencia.';
  else if(t<=16)txt='Por lo que sumaste, probablemente alcance la camioneta.';
  else if(t<=34)txt='Por el volumen, lo más probable es que convenga el camión.';
  else txt='Es bastante carga: pregunta por el camión y si hacen falta dos viajes.';
  sug.textContent=t===0?txt:txt+' Es orientativo: el vehículo lo confirman por WhatsApp.';
  items.forEach(function(it){it.classList.toggle('on',(cuenta[it.dataset.k]||0)>0);});
}
items.forEach(function(it){
  var k=it.dataset.k,step=parseInt(it.dataset.step||'1',10),out=it.querySelector('output');
  function set(v){cuenta[k]=Math.max(0,Math.min(12,v));out.textContent=cuenta[k]*step;render();document.getElementById('fErr').hidden=true;}
  it.querySelector('.pl').addEventListener('click',function(){set((cuenta[k]||0)+1);});
  it.querySelector('.mn').addEventListener('click',function(){set((cuenta[k]||0)-1);});
});
render();

document.getElementById('armador').addEventListener('submit',function(e){
  e.preventDefault();
  var lista=[];
  items.forEach(function(it){var n=cuenta[it.dataset.k]||0;if(n){var step=parseInt(it.dataset.step||'1',10);lista.push((n*step)+' '+(it.dataset.k==='Cajas'?'cajas':it.dataset.k.toLowerCase()));}});
  var d=document.getElementById('fDesde').value.trim(),h=document.getElementById('fHasta').value.trim(),
      a=document.getElementById('fAcceso').value,f=document.getElementById('fFecha').value.trim();
  if(!lista.length&&!d&&!h){document.getElementById('fErr').hidden=false;return;}
  var m='Hola, los vi en Google (Fletes Volta, Santiago). Quiero cotizar un flete.';
  if(lista.length)m+='\nQué se mueve: '+lista.join(', ')+'.';
  if(d)m+='\nRetiro en: '+d+'.';
  if(h)m+='\nEntrega en: '+h+'.';
  m+='\nAcceso: '+a+'.';
  if(f)m+='\nPara cuándo: '+f+'.';
  m+='\n¿Me confirman el vehículo y el valor?';
  window.open('https://wa.me/'+NUM+'?text='+encodeURIComponent(m),'_blank','noopener');
});

/* movimiento ligado al scroll: correa del hero y tira de fotos */
var strap=document.getElementById('strapTrack'),reel=document.getElementById('reelTrack');
var off=0,last=window.scrollY,vel=0;
function loop(){
  var y=window.scrollY;vel+=(Math.abs(y-last)-vel)*.12;last=y;
  off-=0.5+vel*0.35;
  var w=strap.scrollWidth/2;if(off<-w)off+=w;
  strap.style.transform='translate3d('+off+'px,0,0)';
  requestAnimationFrame(loop);
}
if(!still)requestAnimationFrame(loop);
function reelMove(){
  var r=reel.parentNode.getBoundingClientRect(),vh=window.innerHeight;
  var prog=Math.min(1,Math.max(0,(vh-r.top)/(vh+r.height)));
  var max=Math.max(0,reel.scrollWidth-window.innerWidth+40);
  reel.style.transform='translate3d('+(-max*prog)+'px,0,0)';
}
if(!still){window.addEventListener('scroll',reelMove,{passive:true});window.addEventListener('resize',reelMove);reelMove();}
else{reel.parentNode.style.overflowX='auto';}

/* aparición */
var rv=[].slice.call(document.querySelectorAll('.arma-head,.veh-row,.res-list li,.pasos li,.donde-grid>*'));
rv.forEach(function(el){el.classList.add('rv');});
if('IntersectionObserver' in window&&!still){
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.12});
  rv.forEach(function(el){io.observe(el);});
}else{rv.forEach(function(el){el.classList.add('in');});}
})();
