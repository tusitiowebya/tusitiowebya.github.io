(function(){
var WA='5493624536607';
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var nav=$('#nav'),bg=$('#burger');
bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
$$('#nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false')})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
$$('.reveal').forEach(function(el){io.observe(el)});
var R={
 idea:['Todavía no tenés producto','Arrancá por la mentalidad y por elegir qué vender. En la guía vas a ver que podés empezar con un producto propio o de otros, vendiendo con comisión y sin invertir.','Hola Yamila, escribo INFO. Todavía no tengo qué vender y quiero saber cómo empezar.'],
 vende:['Tenés producto pero no vendés','El problema casi nunca es el producto: es el contenido. Las bases del marketing digital de la guía te muestran cómo armar gancho, valor y llamado a la acción.','Hola Yamila, escribo INFO. Tengo producto pero no estoy vendiendo y quiero ordenar mi contenido.'],
 const:['Publicás y abandonás','Te falta constancia y alguien que te guíe. La planilla de contenido (Bonus 1) te ordena la semana y la mentoría VIP 1 a 1 (Bonus 2) te acompaña.','Hola Yamila, escribo INFO. Me cuesta ser constante y quiero saber de la mentoría VIP.'],
 cero:['Empezás desde cero','Perfecto: con un celular con internet alcanza. La guía te marca los primeros pasos para empezar hoy con lo que tenés.','Hola Yamila, escribo INFO. Quiero empezar desde cero a vender por internet.']
};
function val(){var c=$('input[name=q]:checked');return c?c.value:'cero'}
function upd(){var r=R[val()];$('#r-t').textContent=r[0];$('#r-p').textContent=r[1];$('#r-m').textContent=r[2];$('#r-a').href='https://wa.me/'+WA+'?text='+encodeURIComponent(r[2])}
$('#quiz').addEventListener('change',upd);upd();
$$('.filters button').forEach(function(b){b.addEventListener('click',function(){
 $$('.filters button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
 var f=b.dataset.f;$$('#gal img').forEach(function(p){p.classList.toggle('hide',f!=='all'&&p.dataset.cat!==f)})})});
$('#cf').addEventListener('submit',function(e){e.preventDefault();
 var t='Hola Yamila, soy '+$('#c-n').value.trim()+'. '+$('#c-m').value.trim();
 window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(t),'_blank','noopener')});
})();
