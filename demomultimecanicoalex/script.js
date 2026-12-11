(function(){
'use strict';
var NUM='56938747356';
var root=document.documentElement;
var still=/\b(rm|qa)\b/.test(root.className);
var burger=document.getElementById('burger'),nav=document.getElementById('nav');
burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o?'true':'false');});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});

var d=new Date(),meses=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
var hoy=d.getDate()+' '+meses[d.getMonth()]+' '+d.getFullYear();
document.getElementById('sheetDate').textContent='Macul, Santiago · '+hoy;
document.getElementById('otN').textContent='N° '+('0'+d.getDate()).slice(-2)+('0'+(d.getMonth()+1)).slice(-2)+'-'+Math.floor(10+Math.random()*89);

var SERV=['Cambio de aceite y filtros','Cambio de embrague','Bujías y cables','Bobinas y sensores','Servicio scanner','Correa de accesorios','Correa única','Pastillas de freno','Amortiguadores','Aceite de caja','Caja automática','Otra falla'];
var chips=document.getElementById('chips');
SERV.forEach(function(s,i){
  var l=document.createElement('label');l.className='chip';
  l.innerHTML='<input type="checkbox" value="'+s+'"><span>'+s+'</span>';
  chips.appendChild(l);
});
var f=document.getElementById('ot'),pre=document.getElementById('otTxt'),err=document.getElementById('fErr');
function datos(){
  var sel=[].slice.call(chips.querySelectorAll('input:checked')).map(function(i){return i.value;});
  return {sel:sel,auto:document.getElementById('fAuto').value.trim(),caja:document.getElementById('fCaja').value,falla:document.getElementById('fFalla').value.trim()};
}
function pinta(){
  var x=datos(),t='';
  t+='Fecha ....... '+hoy+'\n';
  t+='Vehículo .... '+(x.auto||'(marca y modelo)')+'\n';
  t+='Caja ........ '+x.caja+'\n\n';
  t+='Trabajos:\n';
  t+=x.sel.length?x.sel.map(function(s){return ' [x] '+s;}).join('\n'):' [ ] (marca lo que necesita)';
  t+='\n\nFalla:\n '+(x.falla||'(cuéntale qué le pasa)');
  pre.textContent=t;
}
f.addEventListener('input',function(){err.hidden=true;pinta();});
f.addEventListener('change',function(){err.hidden=true;pinta();});
pinta();
f.addEventListener('submit',function(e){
  e.preventDefault();
  var x=datos();
  if(!x.sel.length&&!x.falla){err.hidden=false;return;}
  var m='Hola, los vi en Google (Multimecánico Alex, Macul). Quiero agendar una revisión.';
  if(x.auto)m+='\nVehículo: '+x.auto+'.';
  m+='\nCaja: '+x.caja+'.';
  if(x.sel.length)m+='\nNecesito: '+x.sel.join(', ')+'.';
  if(x.falla)m+='\nFalla: '+x.falla+'.';
  m+='\n¿Qué día me pueden recibir?';
  window.open('https://wa.me/'+NUM+'?text='+encodeURIComponent(m),'_blank','noopener');
});

var rv=[].slice.call(document.querySelectorAll('.paper,.taller figure,.lista li,.res-list li,.donde-grid>*'));
rv.forEach(function(el){el.classList.add('rv');});
if('IntersectionObserver' in window&&!still){
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.12});
  rv.forEach(function(el){io.observe(el);});
}else{rv.forEach(function(el){el.classList.add('in');});}
})();
