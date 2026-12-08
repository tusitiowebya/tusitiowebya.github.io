(function(){
var bg=document.getElementById('burger'),nv=document.getElementById('nav');
bg.onclick=function(){var o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
nv.onclick=function(e){if(e.target.tagName==='A'){nv.classList.remove('open');bg.setAttribute('aria-expanded',false)}};
})();
