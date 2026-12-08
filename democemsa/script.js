(function(){
var WA='5493874156466';
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var nav=$('#nav'),bg=$('#burger');
bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
$$('#nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false')})});
var io=new IntersectionObserver(function(es){es.forEach(function(e,i){if(e.isIntersecting){setTimeout(function(){e.target.classList.add('in')},(i%4)*70);io.unobserve(e.target)}})},{threshold:.1});
$$('.reveal').forEach(function(el){io.observe(el)});
var h=2,pv=$('#pv'),send=$('#send'),hv=$('#hv');
function val(n){var c=$('input[name='+n+']:checked');return c?c.value:''}
function msg(){
 var s=val('svc'),per=$$('input[name=per]:checked').map(function(i){return i.value});
 var t='Hola CEMSA, quiero pedir un presupuesto.\n';
 t+='Servicio: '+s+'.\n';
 if(s!=='Capacitación'){t+='Modalidad: '+val('mod')+', '+h+' hs por jornada.\n';if(per.length)t+='Personal: '+per.join(', ')+'.\n'}
 var l=$('#lg').value.trim(),f=$('#fe').value,n=$('#nm').value.trim();
 if(l)t+='Lugar: '+l+'.\n';
 if(f)t+='Fecha estimada: '+f.split('-').reverse().join('/')+'.\n';
 if(n)t+='Nombre: '+n+'.\n';
 return t.trim();
}
function upd(){hv.textContent=h+' hs';$('#f-hrs').style.display=val('svc')==='Capacitación'?'none':'';var t=msg();pv.textContent=t;send.href='https://wa.me/'+WA+'?text='+encodeURIComponent(t)}
$('#mn').addEventListener('click',function(){if(h>2){h--;upd()}});
$('#pl').addEventListener('click',function(){if(h<24){h++;upd()}});
$('#qf').addEventListener('input',upd);$('#qf').addEventListener('change',upd);upd();
$$('.svc-btn').forEach(function(b){b.addEventListener('click',function(){
 var v=b.dataset.s;$$('input[name=svc]').forEach(function(i){if(i.value===v)i.checked=true});upd()})});
$$('.filters button').forEach(function(b){b.addEventListener('click',function(){
 $$('.filters button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
 var f=b.dataset.f;$$('#gal .ph').forEach(function(p){p.classList.toggle('hide',f!=='all'&&p.dataset.cat!==f)})})});
$('#cf').addEventListener('submit',function(e){e.preventDefault();
 var t='Hola CEMSA, soy '+$('#c-n').value.trim()+($('#c-e').value.trim()?' ('+$('#c-e').value.trim()+')':'')+'. '+$('#c-m').value.trim();
 window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(t),'_blank','noopener')});
})();
