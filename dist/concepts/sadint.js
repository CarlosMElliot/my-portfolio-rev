document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('[data-service]').forEach(b=>b.addEventListener('click',()=>{conceptSelection('#sadservice',b.dataset.service);conceptScroll('cotizacion')}));
 const checks=[...document.querySelectorAll('.sad-checklist input')];checks.forEach(c=>c.addEventListener('change',()=>{const n=checks.filter(x=>x.checked).length;document.querySelector('#docbar').style.width=n/4*100+'%';document.querySelector('#doccount').textContent=n+' de 4 datos identificados';}));
 document.querySelector('#sadform').addEventListener('submit',()=>conceptResult('sadresult','Consulta preparada: '+document.querySelector('#sadservice').value+' · '+document.querySelector('#sadstage').value+' · '+document.querySelector('#sadtype').value+'. Esta es una vista previa; no se envió la consulta.'));
});
