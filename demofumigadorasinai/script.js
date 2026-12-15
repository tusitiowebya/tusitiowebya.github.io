(function(){
var WA='50662396673';
var burger=document.getElementById('burger'),nav=document.getElementById('nav');
burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false')}});
var f=document.getElementById('f'),prev=document.getElementById('prev');
function msg(){var d=new FormData(f),l=d.get('lugar'),p=d.get('plaga'),m=d.get('mascotas'),z=(d.get('zona')||'').trim(),n=(d.get('nombre')||'').trim();
 var t='Hola'+(n?', soy '+n:'')+'. Los vi en Google (Fumigadora Sinaí).';
 t+=' Necesito fumigar '+(l||'un lugar')+(p?' por '+p:'')+(z?' en '+z:'')+'.';
 if(m)t+=' Mascotas o niños en el lugar: '+m+'.';
 return t+' ¿Me pueden cotizar y decir cuándo podrían ir?'}
function upd(){prev.textContent='Vista previa: '+msg()}
f.addEventListener('input',upd);f.addEventListener('change',upd);
f.addEventListener('submit',function(e){e.preventDefault();window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg()),'_blank','noopener')});
upd();
if('IntersectionObserver' in window&&!/\b(qa|rm)\b/.test(document.documentElement.className)){
 var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
 document.querySelectorAll('.revs blockquote,.cols article,.cites li').forEach(function(el){el.classList.add('reveal');io.observe(el)});
}
})();
