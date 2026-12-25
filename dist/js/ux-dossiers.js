/* Interactive project-specific UX rationale: palettes and illustrative personas. */
(() => {
  const html=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeHex=v=>/^#[0-9a-f]{6}$/i.test(v)?v:'#777777';
  const luminance=hex=>{const rgb=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722};
  const contrast=(a,b)=>(Math.max(luminance(a),luminance(b))+.05)/(Math.min(luminance(a),luminance(b))+.05);
  const personIcon='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></svg>';
  const palette=d=>'<div class="ux-palette-grid'+(d.redesign?' ux-palette-redesign':'')+'">'+d.palette.map(c=>{
    const color=safeHex(c.hex),ink=contrast(color,'#101210')>=contrast(color,'#FFFFFF')?'#101210':'#FFFFFF';
    return '<button type="button" class="ux-swatch" data-ux-copy="'+color+'" aria-label="Copy '+html(c.role)+' '+color+'"><span class="ux-swatch-color" style="--swatch:'+color+';--swatch-ink:'+ink+'"><span>'+color+'</span><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg></span><span class="ux-swatch-label">'+html(c.role)+'</span></button>';
  }).join('')+'</div>';
  const details=(label,value)=>'<div class="ux-person-detail"><dt>'+html(label)+'</dt><dd>'+html(value)+'</dd></div>';
  const personPanel=(persona,i)=>'<div class="ux-person-card"><div class="ux-person-intro"><div class="ux-person-mark">'+personIcon+'</div><div><span class="ux-overline">'+(i===0?'Primary audience':'Secondary audience')+'</span><h4>'+html(persona.role)+'</h4><p>'+html(persona.context)+'</p></div></div><dl class="ux-person-details">'+details('Goal',persona.goal)+details('Potential barrier',persona.barrier)+details('Decision factors',persona.decision)+'</dl></div>'+
    '<div class="ux-journey-head"><h4>User journey</h4><p>Proposed path · '+html(persona.role)+'</p></div><ol class="ux-journey">'+persona.journey.map((s,j)=>'<li class="ux-journey-step"><div class="ux-stage-head"><span class="ux-stage-number">'+String(j+1).padStart(2,'0')+'</span><h5>'+html(s.stage)+'</h5></div><p class="ux-action">'+html(s.action)+'</p><div class="ux-friction"><span>Potential friction</span><p>'+html(s.friction)+'</p></div><div class="ux-response"><span>Design response</span><p>'+html(s.response)+'</p></div></li>').join('')+'</ol>';
  window.uxDossier=(p,part='all')=>{
    const d=window.PORTFOLIO_UX_DOSSIERS[p.slug];
    if(!d)return '';
    const color='<section class="ux-dossier ux-color-only" id="ux-color-system" aria-label="Color system"><div class="ux-color-panel"><div class="ux-subhead"><h4>'+(d.redesign?'Redesign color system':'Color system')+'</h4><span class="ux-copy-status" role="status" aria-live="polite">Select a swatch to copy HEX</span></div>'+palette(d)+'<p class="ux-rationale">'+html(d.rationale)+'</p><p class="ux-rationale">'+(d.redesign?'Values taken from the implemented redesign stylesheet.':'Retrospective color samples; approximate values from the supplied design.')+'</p></div></section>';
    const people='<section class="ux-dossier" id="ux-dossier" aria-labelledby="ux-dossier-title"><div class="ux-heading"><div><h3 id="ux-dossier-title">People &amp; experience.</h3></div><p>'+(d.redesign?'Aligned to the new landing-page concept. Personas and journey maps are design hypotheses, not research findings or verified outcomes.':'Retrospective analysis: personas and journey maps are illustrative hypotheses, not original user research or measured outcomes.')+'</p></div><div class="ux-persona-panel"><div class="ux-subhead"><h4>'+(d.redesign?'Redesign audience personas':'Audience personas')+'</h4><span>Choose an audience to map their journey</span></div><div class="ux-persona-switch" role="group" aria-label="Choose an audience">'+d.personas.map((persona,i)=>'<button type="button" data-ux-persona="'+i+'" aria-pressed="'+String(i===0)+'" aria-controls="ux-persona-content">'+html(persona.role)+'</button>').join('')+'</div><div id="ux-persona-content" class="ux-persona-content" aria-live="polite">'+personPanel(d.personas[0],0)+'</div></div></section>';
    return part==='color'?color:part==='people'?people:color+people;
  };
  window.wireUXDossier=p=>{
    const d=window.PORTFOLIO_UX_DOSSIERS[p.slug],section=document.querySelector('#ux-dossier');
    if(!d||!section)return;
    document.querySelector('#read-ux-dossier')?.addEventListener('click',()=>section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'}));
    section.querySelectorAll('[data-ux-persona]').forEach(button=>button.addEventListener('click',()=>{
      const i=Number(button.dataset.uxPersona);if(!d.personas[i])return;
      section.querySelectorAll('[data-ux-persona]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      section.querySelector('#ux-persona-content').innerHTML=personPanel(d.personas[i],i);
    }));
    const colorSection=document.querySelector('#ux-color-system');
    colorSection?.querySelectorAll('[data-ux-copy]').forEach(button=>button.addEventListener('click',async()=>{
      const hex=button.dataset.uxCopy,status=colorSection.querySelector('.ux-copy-status');
      try{
        if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(hex);
        else{
          const input=document.createElement('textarea');input.value=hex;input.setAttribute('readonly','');input.style.cssText='position:fixed;opacity:0;pointer-events:none';document.body.append(input);input.select();const copied=document.execCommand('copy');input.remove();button.focus();if(!copied)throw new Error('Copy unavailable');
        }
        status.textContent=hex+' copied';
      }catch{status.textContent=hex+' · copy manually'}
    }));
  };
})();
