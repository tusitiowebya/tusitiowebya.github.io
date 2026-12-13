(function(){
var NUM='59898097173';
var burger=document.getElementById('burger'),nav=document.getElementById('nav');
burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});
var D=[
{t:'Hormigas',k:'hormigas',img:'media/b6.jpg',alt:'Técnico trabajando en altura sobre una pared de ladrillo',q:'Exterminio de hormigas de cimientos con 1 aplicación y en una semana ni rastros de hormigas ni de hormiguero.',c:'Fernando Pesce · 5 estrellas',n:'Otra clienta cuenta que le solucionaron las hormigas carpinteras en su casa de Ciudad de la Costa, que estaban dañando el isopanel.'},
{t:'Cucarachas',k:'cucarachas',img:'media/b5.jpg',alt:'Pala verde con cucarachas sobre el piso',q:'Teníamos una plaga de cucarachas en la cocina y lugares donde convivimos. No había producto que las eliminara. Hoy después de 6 meses no tenemos más cucarachas.',c:'Jorge Blanco Souhilar · 5 estrellas',n:'Su propia publicación en Google lo resume: eliminar las cucarachas visibles no resuelve.'},
{t:'Nidos en pared',k:'un nido de insectos',img:'media/b8.jpg',alt:'Insectos agrupados en una pared de ladrillo bajo el alero',q:'',c:'',n:'En sus fotos hay un nido en una pared, bajo el techo, y un técnico con traje de protección trabajando en altura.'},
{t:'Animales',k:'un animal en el terreno',img:'media/b9.jpg',alt:'Zarigüeya dentro de una jaula trampa',q:'',c:'',n:'En su ficha hay una zarigüeya dentro de una jaula trampa. Cuéntales qué animal es y dónde lo ves.'}
];
var cur=0,tabs=[].slice.call(document.querySelectorAll('#tabs button')),chips=[].slice.call(document.querySelectorAll('#donde .chip'));
var $=function(i){return document.getElementById(i)};
function donde(){var c=document.querySelector('#donde .chip.on');return c?c.textContent.toLowerCase():'';}
function texto(){var b=$('barrio').value.trim();return 'Hola, los vi en Google (Basta Plagas). Tengo '+D[cur].k+' en '+donde()+(b?'. Estoy en '+b:'')+'.';}
function pinta(){var d=D[cur];$('pImg').src=d.img;$('pImg').alt=d.alt;$('pTit').textContent=d.t;$('pQ').textContent=d.q;$('pC').textContent=d.c;$('pQ').hidden=$('pC').hidden=!d.q;$('pN').textContent=d.n;$('vista').textContent=texto();}
tabs.forEach(function(b){b.addEventListener('click',function(){cur=+b.dataset.k;tabs.forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on);});pinta();});});
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false');});c.classList.add('on');c.setAttribute('aria-pressed','true');$('vista').textContent=texto();});});
$('barrio').addEventListener('input',function(){$('vista').textContent=texto();});
$('msg').addEventListener('submit',function(e){e.preventDefault();window.open('https://wa.me/'+NUM+'?text='+encodeURIComponent(texto()),'_blank','noopener');});
pinta();
})();
