(function(){
  'use strict';
  const b=document.querySelector('.menu-btn');
  const n=document.querySelector('.nav');
  if(b&&n){
    b.addEventListener('click',()=>{const on=n.classList.toggle('open');b.setAttribute('aria-expanded',String(on));b.setAttribute('aria-label',on?'메뉴 닫기':'메뉴 열기')});
    n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{n.classList.remove('open');b.setAttribute('aria-expanded','false')}));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){n.classList.remove('open');b.setAttribute('aria-expanded','false')}});
  }
})();
