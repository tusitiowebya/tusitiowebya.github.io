(function(){
var WA='5492920371353';
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var nav=$('#nav'),bg=$('#burger');
bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
$$('#nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false')})});
var io=new IntersectionObserver(function(es){es.forEach(function(e,i){if(e.isIntersecting){setTimeout(function(){e.target.classList.add('in')},(i%4)*70);io.unobserve(e.target)}})},{threshold:.12});
$$('.reveal').forEach(function(el){io.observe(el)});
// armador de cotización
var pv=$('#pv'),send=$('#send');
function msg(){
 var s=$$('input[name=svc]:checked').map(function(i){return i.value});
 var tipo=$('#tipo').value,mod=($('input[name=mod]:checked')||{}).value||'',lug=$('#lugar').value.trim(),q=$('#quien').value.trim();
 var t='Hola LyE, quiero pedir una cotización.\n';
 t+='Servicios: '+(s.length?s.join(', '):'(a definir)')+'.\n';
 t+='Modalidad: '+mod+'.\n';
 if(tipo)t+='Establecimiento: '+tipo+'.\n';
 if(lug)t+='Ubicación: '+lug+'.\n';
 if(q)t+='Contacto: '+q+'.\n';
 return t.trim();
}
function upd(){var t=msg();pv.textContent=t;send.href='https://wa.me/'+WA+'?text='+encodeURIComponent(t)}
$('#qf').addEventListener('input',upd);$('#qf').addEventListener('change',upd);upd();
$$('.svc-btn').forEach(function(b){b.addEventListener('click',function(){
 var n=b.closest('.svc').querySelector('h3').textContent;
 $$('input[name=svc]').forEach(function(i){if(i.value===n)i.checked=true});upd();
 $('#armador').scrollIntoView({behavior:'smooth'})})});
// galería con filtros
$$('.filters button').forEach(function(b){b.addEventListener('click',function(){
 $$('.filters button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
 var f=b.dataset.f;$$('#gal .ph').forEach(function(p){p.classList.toggle('hide',f!=='all'&&p.dataset.cat!==f)})})});
// contacto
$('#cf').addEventListener('submit',function(e){e.preventDefault();
 var t='Hola LyE, soy '+$('#c-n').value.trim()+($('#c-e').value.trim()?' ('+$('#c-e').value.trim()+')':'')+'. '+$('#c-m').value.trim();
 window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(t),'_blank','noopener')});
// copos de nieve sutiles
var c=$('#snow'),x=c.getContext('2d'),P=[],W,H;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 function rs(){W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;P=[];for(var i=0;i<Math.min(46,W/28);i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+.6,v:Math.random()*.5+.2,d:Math.random()*Math.PI*2})}
 rs();addEventListener('resize',rs);
 (function loop(){x.clearRect(0,0,W,H);x.fillStyle='rgba(200,230,255,.8)';P.forEach(function(p){p.y+=p.v;p.d+=.01;p.x+=Math.sin(p.d)*.4;if(p.y>H){p.y=-4;p.x=Math.random()*W}x.beginPath();x.arc(p.x,p.y,p.r,0,6.3);x.fill()});requestAnimationFrame(loop)})();
}
})();
