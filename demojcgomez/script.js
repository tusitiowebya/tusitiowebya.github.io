(function(){
var NUM='595972282400',$=function(i){return document.getElementById(i)};
var burger=$('burger'),nav=$('nav');
burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});
var ts=[].slice.call(document.querySelectorAll('.term'));
function texto(){
 var on=ts.filter(function(b){return b.classList.contains('on')}).map(function(b){return b.dataset.v});
 var t='Hola, los vi en Google (JC Gómez Electricidad y Plomería).';
 if(on.length)t+=' '+on.join('; ').replace(/^./,function(c){return c.toUpperCase()})+'.';
 var z=$('fZona').value.trim(),d=$('fDet').value.trim();
 if(z)t+=' Estoy en '+z+'.';
 if(d)t+=' '+d.charAt(0).toUpperCase()+d.slice(1)+(/[.!?]$/.test(d)?'':'.');
 if(!on.length&&!d)t+=' Quiero hacer una consulta.';
 return t;
}
function pinta(){$('burb').textContent=texto();}
ts.forEach(function(b){b.addEventListener('click',function(){var o=b.classList.toggle('on');b.setAttribute('aria-pressed',o);pinta();});});
['fZona','fDet'].forEach(function(i){$(i).addEventListener('input',pinta);});
$('f').addEventListener('submit',function(e){e.preventDefault();window.open('https://wa.me/'+NUM+'?text='+encodeURIComponent(texto()),'_blank','noopener');});
pinta();
})();
