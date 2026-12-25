/* Local, non-transmitting interactions for authorized website captures. */
(function(){
 'use strict';
 const configs={
  '3d-kingdom-services':{contact:'ContactUs',services:'Services',about:'AboutUs',reviews:'Reviews'},
  'aaa-tree-service':{contact:'fcontainer',services:'Services',about:'AboutUs'},
  'barry-helm':{contact:'ContactUs',services:'LearnMore',about:'AboutMe',reviews:'Reviews'},
  'ceramic-enthusiasts':{contact:'capture-contact-us',services:'capture-services',about:'capture-about-us',gallery:'capture-gallery'},
  'loud-looks-studio':{contact:'CONTACTUS',services:'SERVICES',about:'ABOUTUS',reviews:'REVIEWS'},
  'table4one':{contact:'CONTACT',services:'SERVICES',about:'About',serviceLinks:{'swedish massage':'1966554141','prenatal':'1744226289','elder':'1462517309','hot stone':'1249814062','swethai':'1599746757'}},
  'territory-fence':{contact:'ContactUs',services:'Services',about:'AboutUs',reviews:'Reviews'},
  'workcorp-nicaragua':{contact:'portfolio-contact',services:'sistemas',about:'soluciones',blog:'portfolio-blog'}
 };
 window.mountPortfolioInteractions=function(doc,stage,getScale,slug){
   const cfg=configs[slug];if(!cfg)return ()=>{};
   const win=doc.defaultView;
   const cleanup=[],forms=[];
   let dialog=null,previousFocus=null;
   function bind(el,type,handler,options){el.addEventListener(type,handler,options);cleanup.push(()=>el.removeEventListener(type,handler,options))}
   function localId(id){return id&&doc.getElementById(id)?id:null}
   if(slug==='workcorp-nicaragua'){
     const c=doc.querySelector('.cta');if(c&&!c.id)c.id=cfg.contact;
     const b=doc.querySelector('.blog-section');if(b&&!b.id)b.id=cfg.blog;
   }
   function closeDialog(){if(dialog?.open)dialog.close();dialog?.remove();dialog=null;try{previousFocus?.focus({preventScroll:true})}catch{}}
   function openDialog(title,description,booking){
     closeDialog();previousFocus=doc.activeElement;
     dialog=document.createElement('dialog');dialog.className='portfolio-demo-dialog';
     const heading=document.createElement('h2');heading.textContent=title;
     const p=document.createElement('p');p.textContent=description;
     const close=document.createElement('button');close.type='button';close.className='pill';close.textContent='Close preview';close.addEventListener('click',closeDialog);
     dialog.append(heading,p);
     if(booking){
       const label=document.createElement('label');label.textContent='Request type';
       const select=document.createElement('select');for(const val of ['General inquiry','Service quote','Appointment request']){const option=document.createElement('option');option.textContent=val;select.append(option)}label.append(select);
       const preview=document.createElement('button');preview.type='button';preview.className='pill';preview.textContent='Preview request';
       const status=document.createElement('p');status.setAttribute('role','status');status.className='demo-message';
       preview.addEventListener('click',()=>{status.textContent=select.value+' preview complete. No request was sent.';});
       dialog.append(label,preview,status);
     }
     dialog.append(close);document.body.append(dialog);dialog.addEventListener('cancel',e=>{e.preventDefault();closeDialog()});
     dialog.showModal();close.focus();
   }
   const style=doc.createElement('style');
   style.textContent='[data-local-action]{cursor:pointer!important} [data-local-action]:focus-visible{outline:2px solid currentColor!important;outline-offset:3px!important}.portfolio-form-note{font:600 13px/1.4 system-ui,sans-serif!important;color:#fff!important;background:#222!important;border-radius:4px;padding:8px 12px!important;margin:8px 0!important;text-align:left!important}.portfolio-form-note[data-success]{background:#15603d!important}';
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
   function mapAnchor(a,id){
     if(!localId(id))return false;
     a.href='#'+encodeURIComponent(id);a.removeAttribute('aria-disabled');a.removeAttribute('tabindex');a.dataset.localAction='navigate';return true;
   }
   function demoAnchor(a,booking){
     a.href='#';a.removeAttribute('aria-disabled');a.removeAttribute('tabindex');a.dataset.localAction='demo';
     bind(a,'click',e=>{e.preventDefault();e.stopPropagation();openDialog(booking?'Booking / inquiry preview':'Page not included',booking?'This is a demonstration of the original design’s call to action. Live booking and third-party services are not connected.':'The saved website contains the original captured page only. Other pages and external services are not connected.',booking);});
   }
   for(const a of doc.querySelectorAll('a')){
     const label=(a.innerText||a.textContent||a.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').toLowerCase();
     if(!label)continue;
     const disabled=a.getAttribute('aria-disabled')==='true'||!a.hasAttribute('href')||a.getAttribute('href')==='#';
     const booking=/\b(book|appointment|quote|diagnóstico|cotización|presupuesto)\b/.test(label);
     const isAction=booking||/^(get in touch|contact sales|contacto|contáctanos|solicitar|contact us|contact|let.s link up|give us a call|call now|call us!?|call|llámanos|hablemos|\+?\d[\d\s().-]{6,})/.test(label);
     if(isAction){
       if(booking&&!forms.length){demoAnchor(a,true);continue}
       if(disabled&&mapAnchor(a,cfg.contact))continue;
     }
     if(!disabled)continue;
     const service=Object.entries(cfg.serviceLinks||{}).find(([name])=>label.includes(name));
     if(service&&mapAnchor(a,service[1]))continue;
     if(/services|servicios|learn more|more services/.test(label)&&mapAnchor(a,cfg.services))continue;
     if(/about us|about me|more about|nosotros/.test(label)&&mapAnchor(a,cfg.about))continue;
     if(/gallery|galería/.test(label)&&mapAnchor(a,cfg.gallery))continue;
     if(/reviews|testimonials|reseñas/.test(label)){if(!mapAnchor(a,cfg.reviews))demoAnchor(a,false);continue;}
     if(/blog/.test(label)&&mapAnchor(a,cfg.blog))continue;
   }
   // Expand saved ARIA accordions if their actual panel survived the capture.
   for(const button of doc.querySelectorAll('[aria-expanded][aria-controls]')){
     const panel=doc.getElementById(button.getAttribute('aria-controls'));
     if(!panel||!button.closest('[class*=accordion],[class*=Accordion],.elementor-accordion,.elementor-toggle'))continue;
     bind(button,'click',e=>{e.preventDefault();const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));panel.hidden=!open;panel.style.setProperty('display',open?'block':'none','important')});
   }
   stage.dataset.interactionsReady='true';
   stage.dataset.localActions=String(doc.querySelectorAll('[data-local-action], a[href^="#"]:not([href="#"])').length);
   stage.dataset.localForms=String(forms.length);
   return ()=>{closeDialog();for(const fn of cleanup)fn();style.remove();};
 };
})();
