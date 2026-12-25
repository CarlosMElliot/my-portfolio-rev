document.addEventListener('DOMContentLoaded',()=>{
 let mode='Build a gang sheet',qty=1;
 const help={'Build a gang sheet':'Arrange individual graphics into a single sheet using the proposed builder.','Upload a finished sheet':'Review your prepared artwork, dimensions and file readiness before submission.','Individual transfers':'Plan a smaller custom transfer order and review artwork requirements.'};
 function choose(v){mode=v;document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===v)));document.querySelector('#mdpreviewmode').textContent=v;document.querySelector('#mdmodehelp').textContent=help[v];conceptSelection('#mdart',v==='Upload a finished sheet'?'Ready-to-print layout':'Individual artwork files');document.querySelector('#mdresult').hidden=true}
 function updateQty(n){qty=Math.min(50,Math.max(1,n));document.querySelector('#mdqty').textContent=qty;document.querySelector('#mdpreviewcount').textContent=qty+(qty===1?' sheet / item':' sheets / items');document.querySelector('#mdresult').hidden=true}
 document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.mode)));
 document.querySelectorAll('[data-order]').forEach(b=>b.addEventListener('click',()=>{choose(b.dataset.order);conceptScroll('order')}));
 document.querySelector('#mdminus').addEventListener('click',()=>updateQty(qty-1));document.querySelector('#mdplus').addEventListener('click',()=>updateQty(qty+1));
 document.querySelector('#mdart').addEventListener('change',()=>document.querySelector('#mdresult').hidden=true);
 document.querySelector('#mdform').addEventListener('submit',()=>conceptResult('mdresult','Order path: '+mode+' · '+document.querySelector('#mdart').value+' · Quantity '+qty+'. Your selection is a local preview; no artwork or order was submitted.'));
});
