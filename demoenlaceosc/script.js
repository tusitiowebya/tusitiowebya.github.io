(function(){
var WA='5493417436385';
var CATS=[
["Organizaciones de la Sociedad Civil","Institucionalidad, participación, gestión, fortalecimiento y desarrollo de las OSC.","◎"],
["Sociedad, Gobierno y Política","Sociedad, Estado, políticas públicas, gestión gubernamental, participación ciudadana y democracia.","⚖"],
["Desarrollo Sostenible y Territorial","Desarrollo comunitario, desarrollo local, planificación territorial, sostenibilidad y ambiente.","❦"],
["Liderazgo y Organizaciones","Liderazgo, gestión organizacional, equipos, innovación y pensamiento estratégico.","✦"],
["Geopolítica y Orden Mundial","Relaciones internacionales, poder, soberanía, conflictos, economía global y escenarios internacionales.","◍"],
["Desarrollo Humano","Educación, cultura, capacidades, bienestar, transformación social y desarrollo de las personas.","❖"]];
var tabs=document.getElementById('tabs'),pc=document.getElementById('panelcat'),posts=document.getElementById('posts');
function show(i){
[].forEach.call(tabs.children,function(b,j){b.setAttribute('aria-selected',j===i)});
var c=CATS[i];
pc.innerHTML='<h3></h3><p></p>';pc.firstChild.textContent=c[0];pc.lastChild.textContent=c[1];
posts.innerHTML='';
for(var k=1;k<=3;k++){var a=document.createElement('article');a.className='card post';
a.innerHTML='<div class="thumb"></div><small></small><h3>Título de la publicación</h3><p>Acá va el resumen del artículo que cargues desde el panel.</p>';
a.querySelector('.thumb').textContent=c[2];a.querySelector('small').textContent=c[0]+' · ejemplo';posts.appendChild(a)}
}
CATS.forEach(function(c,i){var b=document.createElement('button');b.className='tab';b.type='button';b.setAttribute('role','tab');b.textContent=c[0];b.onclick=function(){show(i)};tabs.appendChild(b)});
show(0);
var w=document.getElementById('wa1');w.href='https://wa.me/'+WA+'?text='+encodeURIComponent('Hola! Quiero consultar por la asesoría de Consultora DG.');
document.getElementById('f').onsubmit=function(e){e.preventDefault();var d=e.target;
window.open('https://wa.me/'+WA+'?text='+encodeURIComponent('Hola! Soy '+d.n.value+'. '+d.m.value),'_blank')};
var bg=document.getElementById('burger'),nv=document.getElementById('nav');
bg.onclick=function(){var o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
nv.onclick=function(e){if(e.target.tagName==='A'){nv.classList.remove('open');bg.setAttribute('aria-expanded',false)}};
})();
