(function(){
var WA='50683953881';
function wa(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t)}
var burger=document.getElementById('burger'),nav=document.getElementById('nav');
burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false')}});
var S={
 nada:{t:'No sale nada de frío',p:['compresor','condensador'],c:'Suele estar en el <b>compresor</b> o en una pérdida de gas en el circuito. El condensador sucio o con el ventilador parado también puede dejar al sistema sin frío.'},
 medias:{t:'Enfría a medias',p:['condensador','valvula'],c:'Un <b>condensador</b> sucio o una <b>válvula</b> tapada hacen que el sistema no rinda todo. A un cliente de Grupo Fríos le encontraron justo eso: condensador, válvula y ductos sucios.'},
 olor:{t:'Sale con mal olor',p:['filtro','evaporador'],c:'El mal olor suele venir del <b>filtro de cabina</b>, los <b>ductos</b> o el evaporador con humedad. Por eso el mantenimiento incluye limpieza con producto antibacterial.'},
 ruido:{t:'Hace ruido al encenderlo',p:['compresor','condensador'],c:'Un ruido al activar el A/C apunta al <b>compresor</b> o al ventilador del <b>condensador</b>. No sigas usándolo mucho tiempo hasta que lo revisen.'},
 poco:{t:'Sale poco aire por las rejillas',p:['filtro','evaporador'],c:'Con poco caudal, lo primero que se mira es el <b>filtro de cabina</b> y los <b>ductos</b>; si están saturados, el aire casi no pasa.'}
};
var cur=null,parts=document.querySelectorAll('.part'),cap=document.getElementById('cap'),prev=document.getElementById('prev'),f=document.getElementById('f');
function msg(){var d=new FormData(f),a=(d.get('auto')||'').trim(),y=(d.get('anio')||'').trim(),n=(d.get('nombre')||'').trim();
 var t='Hola'+(n?', soy '+n:'')+'. Los vi en Google (Grupo Fríos).';
 if(cur)t+=' El aire acondicionado de mi vehículo'+(a?' ('+a+(y?' '+y:'')+')':'')+' tiene este problema: '+S[cur].t.toLowerCase()+'.';
 else if(a)t+=' Quisiera consultar por el aire acondicionado de mi '+a+(y?' '+y:'')+'.';
 else t+=' Quisiera consultar por el aire acondicionado de mi vehículo.';
 t+=' ¿Cuándo podría llevarlo a revisión?';return t}
function upd(){prev.textContent='Vista previa: '+msg()}
document.querySelectorAll('.sym button').forEach(function(b){b.addEventListener('click',function(){
 var k=b.dataset.s;cur=(cur===k)?null:k;
 document.querySelectorAll('.sym button').forEach(function(x){x.setAttribute('aria-pressed',x===b&&cur?'true':'false')});
 parts.forEach(function(p){p.classList.toggle('on',!!cur&&S[cur].p.indexOf(p.dataset.p)>-1)});
 cap.innerHTML=cur?S[cur].c+' <em>Es solo una pista: el diagnóstico real lo hacen en el taller.</em>':'Elige un síntoma para ver qué parte suele estar involucrada.';upd()})});
f.addEventListener('input',upd);
f.addEventListener('submit',function(e){e.preventDefault();window.open(wa(msg()),'_blank','noopener')});
upd();
if('IntersectionObserver' in window&&!/\b(qa|rm)\b/.test(document.documentElement.className)){
 var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
 document.querySelectorAll('.steps li,.revs blockquote,.mosaic figure,.inc li').forEach(function(el){el.classList.add('reveal');io.observe(el)});
}
})();
