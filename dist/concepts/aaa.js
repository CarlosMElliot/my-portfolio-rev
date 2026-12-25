document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelectorAll('[data-category]').forEach(x=>x.hidden=x.dataset.category!==b.dataset.filter)}));
 document.querySelectorAll('[data-service]').forEach(b=>b.addEventListener('click',()=>{conceptSelection('#aaaservice',b.dataset.service);conceptScroll('estimate')}));
 document.querySelector('#aaaform').addEventListener('submit',()=>conceptResult('aaaresult','Estimate request preview: '+document.querySelector('#aaaservice').value+' · '+document.querySelector('#aaaproperty').value+' · '+document.querySelector('#aaascope').value+'. No request was sent.'));
});
