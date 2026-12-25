/* Local prototype utilities; no network requests, submissions, or persisted personal information. */
(()=> {
 if(new URLSearchParams(location.search).has('embed'))document.documentElement.classList.add('embedded');
 window.conceptInit=()=>{
  const menu=document.querySelector('.hamburger'),nav=document.querySelector('.nav-main');
  if(menu&&nav){menu.addEventListener('click',()=>{const expanded=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!expanded));nav.classList.toggle('is-open',!expanded)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open')}))}
  document.querySelectorAll('form[data-local]').forEach(f=>f.addEventListener('submit',e=>e.preventDefault()));
 };
 window.conceptResult=(id,content)=>{const target=document.getElementById(id);if(!target)return;target.hidden=false;target.textContent=content;target.focus({preventScroll:true})};
 window.conceptSelection=(selector,value)=>{const el=document.querySelector(selector);if(el){el.value=value;el.dispatchEvent(new Event('change',{bubbles:true}));}};
 window.conceptScroll=id=>document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 document.addEventListener('DOMContentLoaded',()=>window.conceptInit());
})();
