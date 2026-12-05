(function(){
  var WA='5491178236664';
  function wa(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t)}
  var $=function(s){return document.querySelector(s)};
  var base='Hola El Rinconcito! Quiero consultar por cotillón.';
  ['waTop','waHero','waDato','waFoot','waFab'].forEach(function(id){var e=document.getElementById(id);if(e){e.href=wa(base);if(id!=='waDato')e.target='_blank';e.rel='noopener'}});

  // banderines del hero
  var cols=['#F0346E','#FFC531','#12A594','#2A1B3D','#FF8A3D'];var g=$('#flags'),s='';
  for(var i=0;i<14;i++){var x=40+i*84,y=6+Math.sin(i/13*Math.PI)*0+0;var cy=6+40*(1-Math.pow((x-600)/600,2))*0.5+0;
    var top=6+ (1-Math.pow((x-600)/600,2))*20;
    s+='<path d="M'+(x-22)+' '+top+' L'+(x+22)+' '+top+' L'+x+' '+(top+38)+'Z" fill="'+cols[i%5]+'" stroke="#2A1B3D" stroke-width="2"/>';}
  g.innerHTML=s;

  // menú
  var b=$('#burger'),n=$('#nav');
  b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false')}});

  // armador
  var TIPOS={
    'Cumple infantil':{p:'ninos',it:[['Globos de látex',3,'u'],['Platos',1.3,'u'],['Vasos',1.5,'u'],['Servilletas',2,'u'],['Sombreritos',1,'u'],['Bolsitas sorpresa',1,'u'],['Velitas',0,'pack'],['Piñata',0,'u'],['Guirnalda o banderines',0,'u'],['Serpentinas o confeti',0,'pack']]},
    'Cumple de adultos':{it:[['Globos de látex',2,'u'],['Globo con número o letras',0,'u'],['Platos',1.2,'u'],['Vasos',2,'u'],['Servilletas',2,'u'],['Velitas',0,'pack'],['Guirnalda o banderines',0,'u'],['Accesorios para fotos',0,'pack']]},
    '15 años':{it:[['Globos de látex',3,'u'],['Vasos',2,'u'],['Platos',1.2,'u'],['Servilletas',2,'u'],['Collares y accesorios para la pista',1,'u'],['Cortina o fondo de fotos',0,'u'],['Velitas o bengalas de torta',0,'pack'],['Souvenirs',1,'u']]},
    'Bautismo / comunión':{it:[['Globos de látex',2,'u'],['Platos',1.3,'u'],['Vasos',1.5,'u'],['Servilletas',2,'u'],['Souvenirs o recuerdos',1,'u'],['Centro de mesa',0,'u'],['Guirnalda o banderines',0,'u'],['Velita',0,'u']]},
    'Egreso / fin de año':{it:[['Globos de látex',2,'u'],['Serpentinas',1,'u'],['Confeti',0,'pack'],['Collares y coronas',1,'u'],['Vasos',2,'u'],['Platos',1,'u'],['Cortina o fondo de fotos',0,'u']]},
    'Baby shower':{it:[['Globos de látex',3,'u'],['Platos',1.2,'u'],['Vasos',1.5,'u'],['Servilletas',2,'u'],['Guirnalda o banderines',0,'u'],['Souvenirs',1,'u'],['Centro de mesa',0,'u']]}
  };
  var tipo='Cumple infantil',tp=$('#tipos'),inv=$('#inv'),out=$('#invOut'),ul=$('#items');
  Object.keys(TIPOS).forEach(function(k){var bt=document.createElement('button');bt.type='button';bt.textContent=k;bt.setAttribute('aria-pressed',k===tipo);bt.onclick=function(){tipo=k;[].forEach.call(tp.children,function(c){c.setAttribute('aria-pressed',c===bt)});render()};tp.appendChild(bt)});
  function nice(n){return Math.max(1,Math.ceil(n/ (n>20?5:1))*(n>20?5:1))}
  function render(){
    var N=+inv.value;out.textContent=N;$('#tit').textContent='· '+tipo+', '+N+' invitados';
    ul.innerHTML='';
    TIPOS[tipo].it.forEach(function(r,i){
      var q=r[1]?nice(N*r[1]):1,li=document.createElement('li');
      var lab=r[1]?q+' '+(r[2]==='pack'?'pack':'u.'):(r[2]==='pack'?'1 pack':'1');
      li.innerHTML='<input type="checkbox" id="it'+i+'" checked data-n="'+r[0]+'" data-q="'+lab+'"><label for="it'+i+'"><span>'+r[0]+'</span><b>'+lab+'</b></label>';
      ul.appendChild(li)});
    upd()}
  function upd(){
    var ck=[].filter.call(ul.querySelectorAll('input'),function(c){return c.checked});
    $('#cnt').textContent=ck.length+(ck.length===1?' ítem':' ítems');
    var t='Hola El Rinconcito! Armé mi lista de cotillón.\nFiesta: '+tipo+'\nInvitados: '+inv.value;
    if($('#tema').value.trim())t+='\nColores/temática: '+$('#tema').value.trim();
    if($('#fecha').value.trim())t+='\nPara: '+$('#fecha').value.trim();
    t+='\n\nLista:\n'+(ck.map(function(c){return '- '+c.dataset.n+' ('+c.dataset.q+')'}).join('\n')||'(todavía sin ítems)')+'\n\nMe confirman stock y precios?';
    $('#waLista').href=wa(t)}
  inv.addEventListener('input',render);ul.addEventListener('change',upd);
  $('#tema').addEventListener('input',upd);$('#fecha').addEventListener('input',upd);
  render();

  // consultar por rubro
  document.querySelectorAll('.mini').forEach(function(m){m.addEventListener('click',function(){window.open(wa('Hola El Rinconcito! Quiero consultar por: '+m.dataset.q),'_blank','noopener')})});

  // formulario
  $('#form').addEventListener('submit',function(e){e.preventDefault();
    var t='Hola El Rinconcito! Soy '+$('#fNombre').value.trim()+'. Festejo: '+$('#fQue').value.trim()+(($('#fMsg').value.trim())?'. '+$('#fMsg').value.trim():'');
    window.open(wa(t),'_blank','noopener')});

  // reveal
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(x,i){if(x.isIntersecting){setTimeout(function(){x.target.classList.add('in')},i*70);io.unobserve(x.target)}})},{threshold:.1});
    document.querySelectorAll('.card,.ocas>div,.steps li,.diffs>div,.gal img,details').forEach(function(el){el.classList.add('rv');io.observe(el)});
  }
})();
