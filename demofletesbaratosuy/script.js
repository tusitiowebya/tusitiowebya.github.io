(function(){
var NUM='59895894920',$=function(i){return document.getElementById(i)};
var burger=$('burger'),nav=$('nav');
burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});
function val(g){var o=document.querySelector('#'+g+' .o.on');return o?o.dataset.v:'';}
function texto(){
 var t='Hola, los vi en Google (Fletes Baratos). Necesito '+val('oTipo');
 var d=$('fDesde').value.trim(),h=$('fHasta').value.trim(),q=$('fQue').value.trim();
 if(d)t+=', desde '+d;if(h)t+=' hasta '+h;
 t+=', '+val('oEsc');
 if(q)t+='. Se lleva: '+q;
 return t+'.';
}
function pinta(){$('burb').textContent=texto();}
['oTipo','oEsc'].forEach(function(g){var bs=[].slice.call(document.querySelectorAll('#'+g+' .o'));bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false');});b.classList.add('on');b.setAttribute('aria-pressed','true');pinta();});});});
['fDesde','fHasta','fQue'].forEach(function(i){$(i).addEventListener('input',pinta);});
$('f').addEventListener('submit',function(e){e.preventDefault();window.open('https://wa.me/'+NUM+'?text='+encodeURIComponent(texto()),'_blank','noopener');});
pinta();
})();
