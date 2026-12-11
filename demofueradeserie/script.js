(function(){
  var WA='5492617705966';
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};

  // menu
  var burger=$('#burger'),menu=$('#menu');
  function setMenu(o){menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú')}
  burger.addEventListener('click',function(){setMenu(!menu.classList.contains('open'))});
  $$('a',menu).forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});

  // armador
  var st={tipo:'',dur:'',pers:2};
  var meses=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  var sel=$('#fMes'),hoy=new Date();
  sel.innerHTML='<option value="">Fecha flexible</option>';
  for(var i=0;i<12;i++){var d=new Date(hoy.getFullYear(),hoy.getMonth()+i,1);var o=document.createElement('option');o.value=meses[d.getMonth()]+' de '+d.getFullYear();o.textContent=o.value.charAt(0).toUpperCase()+o.value.slice(1);sel.appendChild(o)}
  var cod='FDS-'+String(hoy.getDate()).padStart(2,'0')+String(hoy.getMonth()+1).padStart(2,'0')+'-'+Math.floor(100+Math.random()*900);
  $('#tCod').textContent=cod;

  function setT(id,val,def){var e=$(id);e.textContent=val||def;e.classList.toggle('empty',!val&&!!def&&def!=='')}
  function msg(){
    var dest=$('#fDestino').value.trim(),mes=sel.value,nom=$('#fNombre').value.trim();
    var m='Hola Marcelo'+(nom?', soy '+nom:'')+'. Vi la web de Fuera de Serie Viajes y quiero consultar un viaje.\n';
    m+='Tipo: '+(st.tipo||'todavía no lo sé')+'\n';
    m+='Duración: '+(st.dur||'a definir')+'\n';
    m+='Destino: '+(dest||'a definir (necesito ayuda para elegir)')+'\n';
    m+='Cuándo: '+(mes||'fecha flexible')+'\n';
    m+='Personas: '+st.pers+'\n';
    m+='Consulta '+cod+'. ¿Me pasás opciones y valores?';
    return m;
  }
  function render(){
    setT('#tDestino',$('#fDestino').value.trim(),'A definir');
    setT('#tTipo',st.tipo,'Sin elegir');
    setT('#tDur',st.dur,'Sin elegir');
    $('#tMes').textContent=sel.value||'Fecha flexible';
    $('#tPers').textContent=st.pers+(st.pers===1?' persona':' personas');
    $('#fPers').textContent=st.pers;
    var m=msg();
    $('#armadorGo').href='https://wa.me/'+WA+'?text='+encodeURIComponent(m);
    $('#tMsg').textContent='Se va a enviar: '+m.split('\n').slice(1,6).join(' / ');
  }
  $$('.chips').forEach(function(g){
    g.addEventListener('click',function(e){
      var b=e.target.closest('.chip');if(!b)return;
      var on=b.getAttribute('aria-pressed')==='true';
      $$('.chip',g).forEach(function(x){x.setAttribute('aria-pressed','false')});
      if(!on)b.setAttribute('aria-pressed','true');
      st[g.dataset.name]=on?'':b.textContent;render();
    });
  });
  $('#mas').onclick=function(){st.pers=Math.min(60,st.pers+1);render()};
  $('#menos').onclick=function(){st.pers=Math.max(1,st.pers-1);render()};
  ['#fDestino','#fNombre'].forEach(function(s){$(s).addEventListener('input',render)});
  sel.addEventListener('change',render);
  $('#armadorForm').addEventListener('submit',function(e){e.preventDefault()});
  // atajos desde "Qué hacemos"
  $$('[data-pick]').forEach(function(a){a.addEventListener('click',function(){
    var v=a.getAttribute('data-pick');
    $$('.chips[data-name=tipo] .chip').forEach(function(c){c.setAttribute('aria-pressed',c.textContent===v?'true':'false')});
    st.tipo=v;render();
  })});
  render();

  // palabras que se encienden
  var lit=$('#lit');
  if(lit){
    var words=lit.textContent.trim().split(/\s+/);
    lit.innerHTML=words.map(function(w){return '<span>'+w+'</span>'}).join(' ');
    var sp=$$('span',lit);
    function upd(){
      var r=lit.getBoundingClientRect(),vh=window.innerHeight;
      var p=(vh*0.85-r.top)/(r.height+vh*0.35);p=Math.max(0,Math.min(1,p));
      var n=Math.round(p*sp.length);
      sp.forEach(function(s,i){s.classList.toggle('on',i<n)});
    }
    window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();
  }

  // filtros galería
  var fb=$$('.f');
  fb.forEach(function(b){b.addEventListener('click',function(){
    fb.forEach(function(x){x.setAttribute('aria-pressed','false');x.classList.remove('on')});
    b.setAttribute('aria-pressed','true');b.classList.add('on');
    var f=b.dataset.f;
    $$('.mosaic figure').forEach(function(fg){fg.classList.toggle('hide',f!=='todo'&&fg.dataset.t.split(' ').indexOf(f)<0)});
  })});

  // contacto
  $('#contactoForm').addEventListener('submit',function(e){
    e.preventDefault();
    var n=$('#cNombre').value.trim(),t=$('#cMsg').value.trim(),er=$('#cErr');
    if(!n||!t){er.hidden=false;return}
    er.hidden=true;
    var m='Hola Marcelo, soy '+n+'. Vi la web de Fuera de Serie Viajes. '+t;
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank','noopener');
  });
})();
