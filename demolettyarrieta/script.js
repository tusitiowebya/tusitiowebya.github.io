(function(){
  var NUM='5493878621673';
  var b=document.getElementById('burger'),m=document.getElementById('menu');
  b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  m.addEventListener('click',function(e){if(e.target.tagName==='A'){m.classList.remove('open');b.setAttribute('aria-expanded','false')}});

  function val(g){var x=document.querySelector('[data-g='+g+'] [aria-pressed=true]');return x?x.textContent:''}
  function msg(){
    var p=val('prenda'),t=val('talle'),l=val('local');
    var s='Hola Letty! Quiero consultar por '+p.toLowerCase()+'.';
    if(t==='No sé cuál soy')s+=' No sé bien mi talle, me orientás?';
    else if(t==='Más grande')s+=' Busco un talle más grande que 3XL.';
    else s+=' Mi talle es '+t+'.';
    if(l!=='Me da igual')s+=' Me queda cómodo pasar por '+l+'.';
    s+=' Qué tenés disponible?';
    return s;
  }
  function upd(){
    var s=msg();
    document.getElementById('prev').textContent=s;
    document.getElementById('send').href='https://wa.me/'+NUM+'?text='+encodeURIComponent(s);
  }
  document.querySelectorAll('.chips').forEach(function(g){
    g.addEventListener('click',function(e){
      var t=e.target.closest('button');if(!t)return;
      g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===t)});
      upd();
    });
  });
  upd();
})();
