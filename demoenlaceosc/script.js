(function(){
var bg=document.getElementById('burger'),nv=document.getElementById('nav');
bg.onclick=function(){var o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
nv.onclick=function(e){if(e.target.tagName==='A'){nv.classList.remove('open');bg.setAttribute('aria-expanded',false)}};
})();

(function(){var i=document.querySelector('#blog .shot img');if(!i)return;
i.setAttribute('tabindex','0');i.setAttribute('role','button');
function open(){var o=document.createElement('div');o.className='lb-ov';var m=document.createElement('img');m.src=i.src;m.alt=i.alt;o.appendChild(m);
function c(){o.remove();document.removeEventListener('keydown',k)}function k(e){if(e.key==='Escape')c()}
o.onclick=c;document.addEventListener('keydown',k);document.body.appendChild(o)}
i.onclick=open;i.onkeydown=function(e){if(e.key==='Enter')open()};
})();
