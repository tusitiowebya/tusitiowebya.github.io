(function(){
var NUM='595984480486',$=function(i){return document.getElementById(i)};
var burger=$('burger'),nav=$('nav');
burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});
var cs=[].slice.call(document.querySelectorAll('.c'));
function texto(){
 var don=document.querySelector('#oDon .o.on').dataset.v;
 var on=cs.filter(function(b){return b.classList.contains('on')}).map(function(b){return b.dataset.v});
 var t='Hola, los vi en Google (CH Instalaciones Eléctricas). Es para '+don+'.';
 if(on.length)t+=' Necesito: '+on.join('; ')+'.';
 var z=$('fZona').value.trim();
 if(z)t+=' Estoy en '+z+'.';
 if(!on.length)t+=' Quiero hacer una consulta.';
 return t;
}
function pinta(){$('burb').textContent=texto();}
cs.forEach(function(b){b.addEventListener('click',function(){var o=b.classList.toggle('on');b.setAttribute('aria-pressed',o);pinta();});});
var os=[].slice.call(document.querySelectorAll('#oDon .o'));
os.forEach(function(b){b.addEventListener('click',function(){os.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false');});b.classList.add('on');b.setAttribute('aria-pressed','true');pinta();});});
$('fZona').addEventListener('input',pinta);
$('f').addEventListener('submit',function(e){e.preventDefault();window.open('https://wa.me/'+NUM+'?text='+encodeURIComponent(texto()),'_blank','noopener');});
var sw=$('sw'),lf=$('luzf');
sw.addEventListener('click',function(){var o=lf.classList.toggle('on');sw.setAttribute('aria-pressed',o);sw.querySelector('.sw-t').textContent=o?'Apagar':'Encender';});
pinta();
})();
