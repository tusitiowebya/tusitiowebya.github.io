(function(){
var NUM='59899900890',$=function(i){return document.getElementById(i)};
var burger=$('burger'),nav=$('nav');
burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});
try{var h=new Intl.DateTimeFormat('es-UY',{hour:'2-digit',minute:'2-digit',timeZone:'America/Montevideo'}).format(new Date());$('reloj').textContent='Son las '+h+' en Montevideo y están abiertos';}catch(e){}
var C=[
{t:'Me quedé afuera',k:'me quedé afuera de mi casa',img:'media/g4.jpg',alt:'Frente del local con reja y el número 1131',q:'Mi madre no podía abrirnos y en 10 minutos solucionaron el problema.',c:'Mayte Pomoli · 5 estrellas',n:'Otro cliente los llamó un sábado de noche y vinieron en pocos minutos.'},
{t:'Cambiar la cerradura',k:'cambiar una cerradura',img:'media/g3.jpg',alt:'Estante con cajas de cerraduras y cilindros',q:'Necesitaba cambiar la cerradura con urgencia y el trabajo fue rápido y de gran calidad. Me explicó detalladamente las opciones disponibles.',c:'Tatiana Sosa · 5 estrellas',n:'En su local hay estantes con cerraduras y cilindros.'},
{t:'Copiar llaves',k:'copiar llaves',img:'media/g1.jpg',alt:'Máquina de copiado de llaves',q:'',c:'',n:'En su ficha de Google hay una foto de la máquina de copiado de llaves del local. Confirma el tipo de llave al escribir.'},
{t:'Puerta de vidrio',k:'un problema con una cerradura de puerta de vidrio',img:'media/g2.jpg',alt:'Cerradura sobre una puerta de vidrio',q:'',c:'',n:'En sus fotos hay una cerradura sobre una puerta de vidrio. Cuéntales qué puerta tienes y manda una foto si puedes.'},
{t:'Otra urgencia',k:'una urgencia con una cerradura',img:'media/g4.jpg',alt:'Frente del local con reja y el número 1131',q:'Tuvimos una emergencia y la resolvieron a la brevedad. Servicio recomendable.',c:'Jacqueline Giménez · 5 estrellas',n:'Otra clienta: "muy rápida la atención ante una emergencia y luego un trabajo muy prolijo".'}
];
var cur=0,tags=[].slice.call(document.querySelectorAll('#tags .tag'));
function texto(){var z=$('zona').value.trim();return 'Hola, los vi en Google (Cerrajería La Ganzúa). Necesito ayuda: '+C[cur].k+(z?'. Estoy en '+z:'')+'.';}
function pinta(){var d=C[cur];$('cImg').src=d.img;$('cImg').alt=d.alt;$('cTit').textContent=d.t;$('cQ').textContent=d.q;$('cC').textContent=d.c;$('cQ').hidden=$('cC').hidden=!d.q;$('cN').textContent=d.n;$('vista').textContent=texto();}
tags.forEach(function(b){b.addEventListener('click',function(){cur=+b.dataset.k;tags.forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on);});pinta();});});
$('zona').addEventListener('input',function(){$('vista').textContent=texto();});
$('arma').addEventListener('submit',function(e){e.preventDefault();window.open('https://wa.me/'+NUM+'?text='+encodeURIComponent(texto()),'_blank','noopener');});
pinta();
})();
