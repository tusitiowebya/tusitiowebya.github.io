(function(){
var NUM='595982103881',$=function(i){return document.getElementById(i)};
var burger=$('burger'),nav=$('nav');
burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});
function val(g){var o=document.querySelector('#'+g+' .o.on');return o?o.dataset.v:'';}
function texto(){
 var t='Hola, los vi en Google (AVR Automecánica). Quiero consultar por '+val('oQue')+' de '+val('oVeh');
 var m=$('fMod').value.trim(),d=$('fDet').value.trim();
 if(m)t+=' ('+m+')';
 t+='.';
 if(d)t+=' '+d.charAt(0).toUpperCase()+d.slice(1)+(/[.!?]$/.test(d)?'':'.');
 return t;
}
function pinta(){$('burb').textContent=texto();}
['oVeh','oQue'].forEach(function(g){var bs=[].slice.call(document.querySelectorAll('#'+g+' .o'));bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false');});b.classList.add('on');b.setAttribute('aria-pressed','true');pinta();});});});
['fMod','fDet'].forEach(function(i){$(i).addEventListener('input',pinta);});
$('f').addEventListener('submit',function(e){e.preventDefault();window.open('https://wa.me/'+NUM+'?text='+encodeURIComponent(texto()),'_blank','noopener');});
pinta();
})();
