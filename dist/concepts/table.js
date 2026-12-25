document.addEventListener('DOMContentLoaded',()=>{
 let visit='New client';
 const service=document.querySelector('#tableservice'),length=document.querySelector('#tablelength'),intent=document.querySelector('#tableintent');
 const times={'Swedish massage':[45,60,90,120],'Prenatal massage':[75],'Elder massage':[60],'Hot stone massage':[60,90],'SweThai':[90],'Not sure yet':[]};
 const clear=()=>document.querySelector('#tableresult').hidden=true;
 function updateLength(){const list=times[service.value];length.innerHTML='';if(!list.length){const o=document.createElement('option');o.textContent='Discuss with practitioner';length.append(o);intent.value='Ask a question first'}else{list.forEach(n=>{const o=document.createElement('option');o.textContent=n+' minutes';length.append(o)});intent.value='Request an appointment'}clear()}
 function chooseVisit(v){visit=v;document.querySelectorAll('[data-visit]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.visit===v)));document.querySelector('#table-form-title').textContent=v==='Returning client'?'Welcome back. Choose your session.':'Your appointment preferences';clear()}
 document.querySelectorAll('[data-visit]').forEach(b=>b.addEventListener('click',()=>chooseVisit(b.dataset.visit)));
 document.querySelector('#returning').addEventListener('click',()=>{chooseVisit('Returning client');conceptScroll('appointment')});
 document.querySelectorAll('[data-treatment]').forEach(b=>b.addEventListener('click',()=>{conceptSelection('#tableservice',b.dataset.treatment);conceptScroll('appointment')}));
 service.addEventListener('change',updateLength);length.addEventListener('change',clear);intent.addEventListener('change',clear);
 document.querySelector('#tableform').addEventListener('submit',()=>conceptResult('tableresult',visit+' · '+service.value+' · '+length.value+' · '+intent.value+'. This is a proposed appointment path, not a confirmed booking.'));
});
