/* Responsive, local-only concept prototypes for four selected case studies. */
(()=>{
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const img=(file,alt)=>'<img src="assets/revamps/'+esc(file)+'" alt="'+esc(alt)+'" loading="lazy">';
 const audit=d=>'<div class="rv-audit-grid">'+d.audit.map(a=>'<article class="rv-audit-card"><span class="rv-priority '+(a.priority==='High'?'rv-high':'')+'">'+esc(a.priority)+' priority</span><h4>'+esc(a.issue)+'</h4><p>'+esc(a.proposal)+'</p></article>').join('')+'</div>';
 const hero=(p,d)=>{
  const isMaryland=p.slug==='maryland-dtf',isSADINT=p.slug==='sadint',isTable=p.slug==='table4one';
  const buttons=isMaryland?'<button type="button" class="rv-primary" data-rv-start="0">Build a gang sheet</button><button type="button" class="rv-secondary" data-rv-start="1">Upload finished sheet</button>':
   '<button type="button" class="rv-primary" data-rv-start>'+esc(d.primary)+'</button>'+(isTable?'<button type="button" class="rv-secondary" data-rv-returning>Returning client</button>':'');
  const visual=isSADINT?'<div class="rv-sadint-visual"><span class="rv-visual-label">PREPARA TU CONSULTA</span><div class="rv-sadint-path"><div><span>01</span><strong>Selecciona un servicio</strong></div><div><span>02</span><strong>Indica tu etapa</strong></div><div><span>03</span><strong>Revisa tu consulta</strong></div></div><p>Una forma más clara de iniciar una conversación.</p></div>':
   isMaryland?'<div class="rv-sheet-visual" aria-label="Illustration of artwork arranged on a print sheet"><div class="rv-sheet-top"><span>GANG SHEET</span><span>Artwork layout</span></div><div class="rv-sheet-paper"><div class="rv-print-art rv-print-a">MAKE<br>IT</div><div class="rv-print-art rv-print-b"><span>✳</span><b>STUDIO</b></div><div class="rv-print-art rv-print-c">GOOD<br>PRINTS</div><div class="rv-print-art rv-print-d"><span>✦</span><b>COLOR</b></div><div class="rv-print-art rv-print-e">CREATE.</div><div class="rv-print-art rv-print-f">MD<br>DTF</div></div><div class="rv-sheet-bottom"><span>Multiple designs · one sheet</span><span class="rv-sheet-colors"><i></i><i></i><i></i></span></div></div>':
   isTable?'<div class="rv-photo">'+img('table-hero.webp','Massage session imagery from the original design')+'</div>':
   '<div class="rv-photo">'+img('aaa-removal.webp','Tree removal imagery from the original website design')+'</div>';
  return '<div class="rv-brandbar"><strong class="rv-brand">'+esc(d.brand)+'</strong><span>'+esc(d.tag)+'</span><button type="button" data-rv-start class="rv-brand-action">'+esc(d.primary)+'</button></div><div class="rv-hero"><div class="rv-hero-copy"><h4>'+esc(d.headline)+'</h4><p>'+esc(d.sub)+'</p><div class="rv-hero-actions">'+buttons+'</div></div>'+visual+'</div>';
 };
 const journey=(p,d,state)=>{
  const es=d.lang==='es',second=d.altStep2&&state.choice===1?d.altStep2:d.step2;
  const options=state.step===0?d.options:second;
  const title=state.step===0?(state.returning?'Returning client · choose a treatment':d.chooseTitle):state.step===1?d.step2Title:d.reviewTitle;
  const progress='<ol class="rv-progress" aria-label="'+(es?'Progreso':'Progress')+'">'+d.path.map((s,i)=>'<li '+(i===state.step?'aria-current="step"':'')+' class="'+(i===state.step?'rv-current':i<state.step?'rv-complete':'')+'"><span>'+(i<state.step?'✓':i+1)+'</span>'+esc(s)+'</li>').join('')+'</ol>';
  let content='';
  if(state.step<2){
   content='<div class="rv-choice-grid '+(state.step===0&&p.slug==='table4one'?'rv-treatment-grid':'')+'">'+options.map((o,i)=>'<button type="button" class="rv-choice" data-rv-option="'+i+'">'+(state.step===0&&o.image?img(o.image,o.label):'')+'<span class="rv-choice-text"><strong>'+esc(o.label)+'</strong><span>'+esc(o.description)+'</span></span><span class="rv-choice-check" aria-hidden="true">+</span></button>').join('')+'</div>';
  }else{
   const chosen=d.options[state.choice],target=second[state.detail];
   content='<div class="rv-review"><dl><div><dt>'+esc(es?'Servicio':'Selected service / path')+'</dt><dd>'+esc(chosen?.label)+'</dd></div><div><dt>'+esc(es?'Etapa':'Next step')+'</dt><dd>'+esc(target?.label)+'</dd></div></dl><p>'+esc(d.summary)+'</p><button type="button" class="rv-primary" data-rv-reset>'+esc(es?'Comenzar de nuevo':'Start over')+'</button></div>';
  }
  return progress+'<div class="rv-journey-title"><div><h5 tabindex="-1" id="rv-journey-title">'+esc(title)+'</h5>'+(state.step===0?'<p>'+esc(d.chooseSub)+'</p>':'')+'</div>'+(state.step>0?'<button type="button" class="rv-back-step" data-rv-back>'+esc(es?'Volver':'Back')+'</button>':'')+'</div>'+content;
 };
 const init={step:0,choice:-1,detail:-1,returning:false};
 window.revampStudy=p=>{
  const d=window.PORTFOLIO_REVAMPS[p.slug];if(!d)return '';
  return '<section class="rv-study" id="revamp-study" aria-labelledby="rv-title"><div class="rv-heading"><div><span class="kicker">Design evolution</span><h3 id="rv-title">'+esc(d.title)+'</h3></div><p>Independent redesign proposal based on the original project, illustrative personas and current industry practices. Not commissioned, implemented or tested with real customers.</p></div><div class="rv-strategy"><h4>Strategic direction</h4><p>'+esc(d.strategy)+'</p></div><h4 class="rv-subtitle">UX audit &amp; recommendations</h4>'+audit(d)+'<div class="rv-trend"><div><h4>Industry direction</h4><p>'+esc(d.trend)+'</p></div><div class="rv-sources"><h4>Research references</h4>'+d.sources.map(s=>'<a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.name)+'</a>').join('')+'</div></div><div class="rv-demo-label"><div><h4>Explore the redesign concept</h4><p>Compare the original with the proposed journey. Try the controls inside the concept.</p></div><div class="rv-switch" role="group" aria-label="Preview version"><button type="button" data-rv-view="new" aria-pressed="true">Proposed design</button><button type="button" data-rv-view="old" aria-pressed="false">Original design</button></div></div><div class="rv-browser"><div class="rv-browser-chrome"><span><i></i><i></i><i></i></span><span>'+esc(p.name)+'</span><span>Concept preview</span></div><div id="rv-new-view" class="rv-concept rv-'+esc(p.slug)+'" lang="'+d.lang+'">'+hero(p,d)+'<section class="rv-journey-panel" id="rv-journey-panel" aria-labelledby="rv-journey-title">'+journey(p,d,init)+'</section><p class="rv-disclaimer">'+esc(d.note)+'</p></div><div id="rv-old-view" class="rv-old-view" hidden><img src="assets/projects/'+esc(p.slug)+'/cover.webp" alt="Original '+esc(p.name)+' design" loading="lazy"><p>Original supplied design capture</p></div></div><div class="rv-validation"><div><h4>What I would measure</h4><ul>'+d.measures.map(m=>'<li>'+esc(m)+'</li>').join('')+'</ul></div><div><h4>Before a production build</h4><p>'+esc(d.validate)+'</p></div></div></section>';
 };
 window.wireRevamp=p=>{
  const d=window.PORTFOLIO_REVAMPS[p.slug],section=document.querySelector('#revamp-study');if(!d||!section)return;
  const panel=section.querySelector('#rv-journey-panel'),current=section.querySelector('#rv-new-view'),old=section.querySelector('#rv-old-view');
  let state={...init};
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const refresh=(focus=true)=>{panel.innerHTML=journey(p,d,state);if(focus)panel.querySelector('#rv-journey-title')?.focus({preventScroll:true})};
  const showPanel=()=>panel.scrollIntoView({behavior:reduced()?'instant':'smooth',block:'start'});
  document.querySelector('#read-revamp')?.addEventListener('click',()=>section.scrollIntoView({behavior:reduced()?'instant':'smooth',block:'start'}));
  section.querySelectorAll('[data-rv-view]').forEach(b=>b.addEventListener('click',()=>{
   const isNew=b.dataset.rvView==='new';current.hidden=!isNew;old.hidden=isNew;section.querySelectorAll('[data-rv-view]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  }));
  current.addEventListener('click',event=>{
   const b=event.target.closest('button');if(!b)return;
   if(b.hasAttribute('data-rv-start')){
    const value=b.dataset.rvStart;state={...init};if(value!==''){state.choice=Number(value);state.step=1;}refresh();showPanel();return;
   }
   if(b.hasAttribute('data-rv-returning')){state={...init,returning:true};refresh();showPanel();return;}
   if(b.hasAttribute('data-rv-option')){
    const i=Number(b.dataset.rvOption);
    if(state.step===0){state.choice=i;state.detail=-1;state.step=state.returning?2:1;if(state.returning)state.detail=0;}
    else if(state.step===1){state.detail=i;state.step=2;}refresh();return;
   }
   if(b.hasAttribute('data-rv-back')){if(state.returning&&state.step===2)state.step=0;else state.step=Math.max(0,state.step-1);refresh();return;}
   if(b.hasAttribute('data-rv-reset')){state={...init};refresh();}
  });
 };
})();
