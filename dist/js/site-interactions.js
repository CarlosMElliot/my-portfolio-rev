/* Local demo forms for the optional animated website view; no data transmission. */
(function(){
 'use strict';
 window.mountPortfolioDemoForms=function(doc,stage){
   const win=doc.defaultView,cleanup=[],forms=[];
   function bind(el,type,handler,options){el.addEventListener(type,handler,options);cleanup.push(()=>el.removeEventListener(type,handler,options))}
   const style=doc.createElement('style');
   style.textContent='.portfolio-form-note{font:600 13px/1.4 system-ui,sans-serif!important;color:#fff!important;background:#222!important;border-radius:4px;padding:8px 12px!important;margin:8px 0!important;text-align:left!important}.portfolio-form-note[data-success]{background:#15603d!important}';
   doc.head.append(style);
   for(const form of doc.querySelectorAll('form')){
     const controls=[...form.querySelectorAll('input:not([type=hidden]),textarea,select,button[type=submit]')].filter(el=>!(/captcha/i.test(el.id+' '+el.name))&&win.getComputedStyle(el).display!=='none');
     if(!controls.some(el=>el.type==='submit'))continue;
     forms.push(form);
     form.removeAttribute('novalidate');form.removeAttribute('action');form.removeAttribute('target');
     controls.forEach(el=>{el.removeAttribute('disabled');if(el.closest('.dmforminput.required')&&el.type!=='submit')el.required=true; if(el.type==='tel')el.removeAttribute('pattern');});
     const note=doc.createElement('div');note.className='portfolio-form-note';note.textContent='Portfolio demo — please use sample information; nothing is sent.';note.setAttribute('role','status');form.prepend(note);
     function complete(){if(!form.reportValidity())return;note.textContent='Demo complete. No information was sent to the business.';note.dataset.success='true';stage.dataset.demoCompleted='true';note.tabIndex=-1;note.focus({preventScroll:true});}
     bind(form,'submit',e=>{e.preventDefault();e.stopImmediatePropagation();complete()});
     bind(form,'click',e=>{if(e.target.closest('input[type=submit],button[type=submit]')){e.preventDefault();e.stopImmediatePropagation();complete()}},true);
     bind(form,'keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'&&e.target.type!=='submit'){e.preventDefault();complete()}});
   }
   return ()=>{for(const fn of cleanup)fn();style.remove()};
 };
})();
