/* Low-fidelity reconstruction component. The UI illustrates intent, not recorded historical drafts. */
(() => {
  const html = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const marker = (f, target) => {
    const i = f.notes.findIndex(n => n.target === target);
    return i < 0 ? '' : '<button type="button" class="wf-mark" data-wf-note="'+i+'" aria-pressed="false" aria-label="Note '+(i+1)+': '+html(f.notes[i].title)+'">'+(i+1)+'</button>';
  };
  const block = (f,target,classes,content) => '<div class="wf-block '+classes+'" data-wf-target="'+target+'">'+content+marker(f,target)+'</div>';
  const placeholder = label => '<div class="wf-placeholder"><span>'+html(label)+'</span></div>';
  const lines = () => '<div class="wf-lines" aria-hidden="true"><i></i><i></i><i></i></div>';
  const actions = list => '<div class="wf-actions">'+list.map((s,i)=>'<span class="'+(i===0?'wf-action-primary':'')+'">'+html(s)+'</span>').join('')+'</div>';
  const entryBoard = f => '<div class="wf-page wf-entry wf-'+f.layout+'">'+
    (f.nav.length?'<div class="wf-nav"><span class="wf-logo">BRAND</span><div>'+f.nav.map(n=>'<span>'+html(n)+'</span>').join('')+'</div></div>':'')+
    '<div class="wf-hero">'+
     block(f,'hero-copy','wf-hero-copy','<strong>'+html(f.heading)+'</strong>'+lines()+block(f,'actions','wf-hero-actions',actions(f.actions)))+
     block(f,'visual','wf-hero-visual',placeholder(f.visual))+
    '</div>'+block(f,'after','wf-after','<span>'+html(f.after)+'</span><div class="wf-after-minis" aria-hidden="true"><i></i><i></i><i></i></div>')+
    '</div>';
  const detailBoard = f => '<div class="wf-page wf-detail wf-detail-'+f.layout+'">'+
    block(f,'heading','wf-detail-title','<strong>'+html(f.heading)+'</strong>'+lines())+
    block(f,'items','wf-items',f.items.map(s=>'<div class="wf-item">'+(f.layout==='checklist'?'<span class="wf-check" aria-hidden="true"></span>':placeholder('Image / visual'))+'<div class="wf-item-text"><strong>'+html(s)+'</strong>'+lines()+'</div></div>').join(''))+
    block(f,'actions','wf-detail-actions',actions(f.actions))+
    '</div>';
  function panel(p,f,isEntry){
    return '<div class="wf-panel-inner"><div class="wf-paper"><div class="wf-paper-top"><span>'+html(p.name)+'</span><span>'+ (isEntry?'Entry view':'Key section') +'</span></div>'+ (isEntry?entryBoard(f):detailBoard(f))+
    '</div><aside class="wf-side"><h4>Design decisions</h4><div class="wf-notes">'+f.notes.map((n,i)=>'<button type="button" class="wf-note" data-wf-note="'+i+'" aria-pressed="false"><span class="wf-note-number">'+(i+1)+'</span><span><strong>'+html(n.title)+'</strong><span>'+html(n.body)+'</span></span></button>').join('')+'</div><details class="wf-reference"><summary>Original design reference</summary><img src="assets/projects/'+encodeURIComponent(p.slug)+'/'+html(f.ref)+'" alt="Original '+html(p.name)+' design reference for this sketch" loading="lazy"></details></aside></div>';
  }
  window.wireframeStudy = p => {
    const study=window.WIREFRAME_STUDIES[p.slug];
    if(!study)return '';
    return '<section class="wf-study" id="wireframe-study" aria-labelledby="wf-title"><div class="wf-head"><div><span class="kicker">UX design rationale</span><h3 id="wf-title">From structure to experience.</h3></div><p>Retrospective wireframes reconstructed from the original design. These are explanatory sketches, not archived pre-design artifacts.</p></div>'+
      '<div class="wf-switch" aria-label="Choose a wireframe"><button type="button" data-wf-view="entry" aria-controls="wf-panel" aria-pressed="true">Entry sketch</button><button type="button" data-wf-view="detail" aria-controls="wf-panel" aria-pressed="false">Key section sketch</button></div>'+
      '<div id="wf-panel" class="wf-panel">'+panel(p,study.entry,true)+'</div>'+
      '<div class="wf-journey"><h4>Intended journey of the earlier design</h4><ol>'+study.journey.map(s=>'<li>'+html(s)+'</li>').join('')+'</ol></div></section>';
  };
  window.wireWireframe = p => {
    const study=window.WIREFRAME_STUDIES[p.slug], section=document.querySelector('#wireframe-study');
    if(!study||!section)return;
    const framePanel=section.querySelector('#wf-panel');
    let view='entry', active=-1;
    function select(i){
      active=active===i?-1:i;
      section.querySelectorAll('[data-wf-note]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.wfNote)===active)));
      section.querySelectorAll('[data-wf-target]').forEach(b=>b.classList.toggle('wf-selected',active>=0&&study[view].notes[active].target===b.dataset.wfTarget));
    }
    section.addEventListener('click',e=>{
      const switcher=e.target.closest('[data-wf-view]'), note=e.target.closest('[data-wf-note]');
      if(switcher&&switcher.dataset.wfView!==view){
        view=switcher.dataset.wfView;active=-1;
        section.querySelectorAll('[data-wf-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.wfView===view)));
        framePanel.innerHTML=panel(p,study[view],view==='entry');
      }else if(note) select(Number(note.dataset.wfNote));
    });
    document.querySelector('#read-wireframes')?.addEventListener('click',()=>section.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'}));
  };
})();
