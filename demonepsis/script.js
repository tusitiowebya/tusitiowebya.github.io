(function(){
  var WA='5492613427694';
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var enc=function(m){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(m)};

  // menu
  var burger=$('#burger'),menu=$('#menu');
  function setMenu(o){menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú')}
  burger.addEventListener('click',function(){setMenu(!menu.classList.contains('open'))});
  $$('a',menu).forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});

  // orientador
  var st={edad:'',quien:'',temas:[]};
  function list(a){return a.length>1?a.slice(0,-1).join(', ')+' y '+a[a.length-1]:a.join('')}
  function set(id,val,def){var e=$(id);e.textContent=val||def;e.classList.toggle('empty',!val)}
  function hint(){
    var hasE=false,hasA=false;
    $$('.chips.multi .chip[aria-pressed=true]').forEach(function(c){var t=c.dataset.t;if(t==='e')hasE=true;if(t==='a')hasA=true});
    if(!st.edad||!st.temas.length)return 'Elegí al menos la edad y un motivo para armar el mensaje.';
    if(hasE&&hasA)return 'Con emociones y aprendizaje a la vez, el equipo te cuenta si conviene empezar por psicología, por psicopedagogía o por las dos. Orientación general, no es un diagnóstico.';
    if(hasA)return 'Los temas de escuela y aprendizaje suelen mirarse desde psicopedagogía. El equipo confirma con vos cuál es el mejor camino. Orientación general, no es un diagnóstico.';
    if(hasE)return 'Las emociones, los miedos y los cambios suelen trabajarse desde psicología, con juego. El equipo confirma con vos cuál es el mejor camino. Orientación general, no es un diagnóstico.';
    return 'No hace falta tenerlo claro: el equipo te ayuda a ordenar lo que viene pasando. Orientación general, no es un diagnóstico.';
  }
  function msg(){
    var nom=$('#orNombre').value.trim();
    var m='Hola'+(nom?', soy '+nom:'')+'. Vi la web de Nepsis Consultorios y quiero hacer una consulta.\n';
    m+='Edad: '+(st.edad||'sin definir')+'\n';
    m+='Nos preocupa: '+(st.temas.length?list(st.temas).toLowerCase():'todavía no lo sé bien')+'\n';
    m+='Consulta: '+(st.quien?st.quien.toLowerCase():'sin definir')+'\n';
    m+='¿Cómo seguimos?';
    return m;
  }
  function render(){
    set('#oEdad',st.edad,'Sin elegir');
    set('#oTemas',st.temas.length?list(st.temas):'','Sin elegir');
    set('#oQuien',st.quien,'Sin elegir');
    $('#oHint').textContent=hint();
    var go=$('#orGo');
    go.href=enc(msg());
    go.classList.toggle('off',!(st.edad&&st.temas.length));
    go.setAttribute('aria-disabled',!(st.edad&&st.temas.length));
  }
  $$('.or-form .chips').forEach(function(g){
    g.addEventListener('click',function(e){
      var b=e.target.closest('.chip');if(!b)return;
      var on=b.getAttribute('aria-pressed')==='true';
      if(g.classList.contains('multi')){
        b.setAttribute('aria-pressed',on?'false':'true');
        st.temas=$$('.chip[aria-pressed=true]',g).map(function(c){return c.textContent});
      }else{
        $$('.chip',g).forEach(function(x){x.setAttribute('aria-pressed','false')});
        if(!on)b.setAttribute('aria-pressed','true');
        st[g.dataset.name]=on?'':b.textContent;
      }
      render();
    });
  });
  $('#orNombre').addEventListener('input',render);
  $('#orForm').addEventListener('submit',function(e){e.preventDefault()});
  $('#orGo').addEventListener('click',function(e){if(this.classList.contains('off'))e.preventDefault()});
  render();

  // contacto
  $('#ctForm').addEventListener('submit',function(e){
    e.preventDefault();
    var n=$('#cNombre').value.trim(),p=$('#cPara').value.trim(),t=$('#cMsg').value.trim();
    if(!n||(!p&&!t)){$('#cErr').hidden=false;return}
    $('#cErr').hidden=true;
    var m='Hola, soy '+n+'. Vi la web de Nepsis Consultorios y quiero consultar.\n';
    if(p)m+='La consulta es para: '+p+'\n';
    if(t)m+=t+'\n';
    m+='¿Me contás cómo seguimos?';
    window.open(enc(m),'_blank','noopener');
  });

  // preguntas: el cartel cambia con la pregunta
  var img=$('#pqImg');
  $$('.faq details').forEach(function(d){
    d.addEventListener('toggle',function(){
      if(!d.open)return;
      $$('.faq details').forEach(function(o){if(o!==d)o.open=false});
      if(d.dataset.img&&img.getAttribute('src')!==d.dataset.img){img.src=d.dataset.img;img.alt=d.dataset.alt||''}
    });
  });

  // palabras que se encienden (una sola vez)
  var lit=$('#lit');
  if(lit){
    var words=lit.textContent.trim().split(/\s+/);
    lit.setAttribute('aria-label',lit.textContent.trim());
    lit.innerHTML=words.map(function(w){return '<span aria-hidden="true">'+w+'</span>'}).join(' ');
    var sp=$$('span',lit);
    var upd=function(){
      var r=lit.getBoundingClientRect(),vh=window.innerHeight;
      var p=(vh*0.9-r.top)/(r.height+vh*0.35);p=Math.max(0,Math.min(1,p));
      var n=Math.round(p*sp.length);
      sp.forEach(function(s,i){s.classList.toggle('on',i<n)});
    };
    window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();
  }

  // botón flotante: se esconde cuando ya está el de contacto o el orientador a la vista
  var fl=$('#waFloat');
  if('IntersectionObserver' in window){
    var vis={};
    var io=new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target.id]=e.isIntersecting});fl.classList.toggle('hide',!!(vis.contacto||vis.orientador))},{threshold:.25});
    ['contacto','orientador'].forEach(function(id){io.observe($('#'+id))});
  }
})();
