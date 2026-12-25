(() => {
 'use strict';
 const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const sizeList=a=>a?.length?a.map(h).join(', ')+' px':'—';
 const union=(a,b)=>[...new Set([...(a||[]),...(b||[])])];
 const groupOrder=['Hero / H1','Section / H2','Subheadings','Navigation','Body / list','Buttons / links','Footer','Other visible text'];
 const familyName=s=>s.split(',')[0].trim().replace(/^["']|["']$/g,'');
 const renderWeb=e=>{
  const wide=e.desktop,compact=e.compact;
  const stacks=union(Object.keys(wide.all),Object.keys(compact.all));
  const cards=stacks.map(stack=>{
   const a=wide.all[stack]||{},b=compact.all[stack]||{};
   return '<article class="type-card"><h4>'+h(familyName(stack))+'</h4><p class="type-stack">'+h(stack)+'</p><dl><dt>Weights</dt><dd>'+union(a.weights,b.weights).map(h).join(', ')+'</dd><dt>Styles</dt><dd>'+union(a.styles,b.styles).map(h).join(', ')+'</dd><dt>Desktop</dt><dd>'+sizeList(a.sizes)+'</dd><dt>Compact</dt><dd>'+sizeList(b.sizes)+'</dd></dl></article>';
  }).join('');
  const order=union(Object.keys(wide.groups),Object.keys(compact.groups)).sort((a,b)=>(groupOrder.includes(a)?groupOrder.indexOf(a):99)-(groupOrder.includes(b)?groupOrder.indexOf(b):99));
  const rows=order.flatMap(role=>{
   const a=wide.groups[role]||{},b=compact.groups[role]||{};
   return union(Object.keys(a),Object.keys(b)).map(key=>{
    const [family,weight,style]=key.split('|');
    return '<tr><th scope="row">'+h(role)+'</th><td>'+h(familyName(family))+'<small>'+h(weight)+' · '+h(style)+'</small></td><td>'+sizeList(a[key])+'</td><td>'+sizeList(b[key])+'</td></tr>';
   });
  }).join('');
  return '<p class="type-source">Computed CSS values measured in the preserved web preview at '+h(wide.viewport)+' px desktop and '+h(compact.viewport)+' px compact widths. Font stacks include fallback families; responsive sizes may vary continuously between widths.</p><div class="type-grid">'+cards+'</div><details class="type-details"><summary>Full type scale by role and weight</summary><div class="type-table-scroll"><table><thead><tr><th>Text role</th><th>Family / weight / style</th><th>Desktop sizes</th><th>Compact sizes</th></tr></thead><tbody>'+rows+'</tbody></table></div></details>'+(e.cssSizes?.length?'<details class="type-details"><summary>Authored CSS sizing rules</summary><p class="type-source">Responsive sizing declarations from the redesign stylesheet.</p><div class="type-rule-list">'+e.cssSizes.map(s=>'<code>'+h(s)+'</code>').join('')+'</div></details>':'');
 };
 const renderDesign=e=>{
  if(e.mode==='figma'){
   return '<p class="type-source">Read from '+h(e.page)+' in the original Figma design ('+h(e.textNodes)+' text nodes). Values are design-canvas font sizes, not browser-rendered sizes.</p><div class="type-grid">'+Object.entries(e.styles).map(([name,values])=>'<article class="type-card"><h4>'+h(name)+'</h4><dl><dt>Figma sizes</dt><dd>'+sizeList(values)+'</dd></dl></article>').join('')+'</div>';
  }
  return '<p class="type-source">Measured from the supplied original PDF export ('+h(e.pages)+' '+(e.pages===1?'page':'pages')+'). The original family names and font weights were not preserved in the export; source Figma access was unavailable.</p><article class="type-card type-pdf"><h4>Original design text scale</h4><dl><dt>Exported font identifiers</dt><dd>'+h(e.pdfFonts.join(', ')||'Not exposed')+'</dd><dt>Measured PDF text sizes</dt><dd>'+h(e.pdfSizes.join(', ')||'Not exposed')+' pt</dd></dl><p>PDF text-space sizes are not equivalent to Figma or browser CSS sizes; no unverified font names are assigned.</p></article>';
 };
 const roles={
  display:['Display / H1','display'],heading:['Section heading','heading'],subheading:['Subheading','subheading'],
  body:['Body copy','body'],navigation:['Navigation','nav'],action:['Button / action','action'],
  label:['Label / eyebrow','label'],caption:['Supporting text / footer','caption']
 };
 const roleName=r=>roles[r]?.[0]||'Other text';
 const token=(r,i)=>'type.'+(roles[r]?.[1]||'other')+(i?' / '+(i+1):'');
 const dims={desktop:'Desktop · 1348 px',compact:'Compact · 375 px'};
 const measure=s=>s?h(s.size)+' px':'Not observed';
 const line=s=>s?(typeof s.line==='number'?h(s.line)+' px':h(s.line||'normal')):'—';
 const face=(s,key)=>{
  const [stack,w,style]=s.stack.split('|'),name=familyName(stack),alias=window.PORTFOLIO_TYPE_FONTS?.[key]?.[name];
  // Only validated safe CSS family names may be used in inline style; never arbitrary CSS.
  const safeStack=stack.split(',').map(x=>x.trim()).filter(x=>/^[\w\s'"-]+$/.test(x)).join(', ')||'sans-serif';
  const family=alias&&/^[a-z0-9-]+$/.test(alias)?'"'+alias+'", '+safeStack:safeStack;
  const weight=Math.min(1000,Math.max(100,Number(w)||400));
  const size=Math.min(200,Math.max(8,Number(s.size)||16));
  return {name,stack,w,style,alias,css:'--sample-family:'+family+';--sample-size:'+size+'px;--sample-weight:'+weight+';--sample-style:'+(style==='italic'?'italic':'normal')+';--sample-leading:'+(typeof s.line==='number'?Math.max(.75,Math.min(2.5,s.line/size)):1.25)};
 };
 const measurement=(s,dim,other)=>'<div class="type-measure"><span>'+h(dims[dim])+'</span><strong>'+measure(s)+'</strong><small>Line height: '+line(s)+'</small>'+(s&&other&&(s.text!==other.text)&&s.text?'<small>'+h(s.text)+'</small>':'')+(s&&other&&s.stack!==other.stack?'<small>'+h(familyName(s.stack.split('|')[0]))+' · '+h(s.stack.split('|')[1])+' · '+h(s.stack.split('|')[2])+'</small>':'')+'</div>';
 const specimen=(row,key,dim,index)=>{
  const observed=row[dim],s=observed?.text?observed:(row[dim==='desktop'?'compact':'desktop']?.text?row[dim==='desktop'?'compact':'desktop']:null);
  if(!s)return '';
  const f=face(s,key);
  return '<article class="type-specimen"><div class="type-role"><span class="type-token">'+h(token(row.role,index))+'</span><h4>'+h(roleName(row.role))+'</h4><small>'+h(s.where)+'</small></div><div class="type-example"><div class="type-sample" style="'+h(f.css)+'">'+h(s.text)+'</div><div class="type-spec-meta">'+h(f.name)+' <span>·</span> '+h(f.w)+' <span>·</span> '+h(f.style)+(s!==observed?' <span>·</span> '+h(dim==='desktop'?'Compact example':'Desktop example'):'')+'</div></div><div class="type-measures">'+measurement(row.desktop,'desktop',row.compact)+measurement(row.compact,'compact',row.desktop)+'</div></article>';
 };
 const board=(usage,key,dim)=>{
  const count={},order=Object.keys(roles);
  return [...usage.specimens].sort((a,b)=>order.indexOf(a.role)-order.indexOf(b.role)||((b[dim]||b.desktop||b.compact).size-(a[dim]||a.desktop||a.compact).size)).map(r=>{const i=count[r.role]||0;count[r.role]=i+1;return specimen(r,key,dim,i);}).join('');
 };
 const renderEvidence=(usage,key)=>{
  const faces=[...new Set(usage.details.flatMap(r=>['desktop','compact'].map(d=>r[d]&&familyName(r[d].stack.split('|')[0])).filter(Boolean)))];
  const detailRows=usage.details.map(r=>{
   const s=r.desktop||r.compact, other=r.compact&&r.desktop&&r.desktop.stack!==r.compact.stack?r.compact:null;
   const f=face(s,key),g=other?face(other,key):null;
   return '<tr><th scope="row">'+h(roleName(r.role))+'<small>'+h(s.where)+(r.desktop&&r.compact&&r.desktop.where!==r.compact.where?' / '+h(r.compact.where):'')+'</small></th><td>'+h(s.text||r.compact?.text||'Example withheld')+(r.desktop?.text&&r.compact?.text&&r.desktop.text!==r.compact.text?'<small>Compact: '+h(r.compact.text)+'</small>':'')+'</td><td>'+h(f.name)+'<small>'+h(f.w)+' · '+h(f.style)+(g?' / Compact: '+h(g.name)+' '+h(g.w)+' '+h(g.style):'')+'</small></td><td>'+measure(r.desktop)+'<small>Line: '+line(r.desktop)+'</small></td><td>'+measure(r.compact)+'<small>Line: '+line(r.compact)+'</small></td></tr>';
  }).join('');
  return '<p class="type-source">Actual text specimens from the preserved project, organized by semantic role. Measurements are computed CSS values at 1348 px and 375 px preview-frame widths; saved layouts and scrollbars can affect responsive values. Specimens scale down to fit this board, and use local captured font files where available, otherwise the declared font stack or fallback.</p><div class="type-guide"><div><span class="type-token">Type families</span><div class="type-family-list">'+faces.map(f=>'<span>'+h(f)+'</span>').join('')+'</div></div><div><span class="type-token">Specimen viewport</span><div class="type-switch type-view-switch" role="group" aria-label="Specimen viewport"><button type="button" data-type-view="desktop" aria-pressed="true">Desktop</button><button type="button" data-type-view="compact" aria-pressed="false">Compact</button></div></div></div><div class="type-specimen-board" data-type-board>'+board(usage,key,'desktop')+'</div><p class="type-source">A role can have more than one style. Not observed means the role or variant was not visible in that captured viewport, not that the site has no such style. Token names are documentation labels, not newly applied CSS.</p><details class="type-details"><summary>All observed role, location and sizing combinations ('+usage.details.length+')</summary><div class="type-table-scroll"><table><thead><tr><th>Role / placement</th><th>Example (where documented)</th><th>Declared family / weight / style</th><th>Desktop size / line height</th><th>Compact size / line height</th></tr></thead><tbody>'+detailRows+'</tbody></table></div></details>';
 };
 const pdfEvidence=(p,e)=>{
  const rows=window.PORTFOLIO_PDF_TYPE_USAGE?.[p.slug]||[];
  if(!rows.length)return '';
  return '<p class="type-source">Measured text in the supplied PDF export, with placement and original page number. Roles describe the visible design hierarchy; point sizes are PDF text-space measurements, not CSS pixels. The specimens below use a neutral illustrative font, not a verified original font. No mobile measurements are available for this export.</p><div class="type-specimen-board type-pdf-board">'+[...rows].sort((a,b)=>Object.keys(roles).indexOf(a.role)-Object.keys(roles).indexOf(b.role)||b.size-a.size).map((r,i)=>'<article class="type-specimen"><div class="type-role"><span class="type-token">'+h(token(r.role,0))+'</span><h4>'+h(roleName(r.role))+'</h4><small>'+h(r.where)+' · PDF page '+h(r.page)+'</small></div><div class="type-example"><div class="type-sample" style="--sample-size:'+Math.max(12,Math.min(120,r.size))+'px;--sample-weight:'+(r.role==='display'||r.role==='heading'?700:400)+'">'+h(r.text)+'</div><div class="type-spec-meta">Illustrative type specimen</div></div><div class="type-measures"><div class="type-measure"><span>PDF measurement</span><strong>'+h(r.size)+' pt</strong><small>Page '+h(r.page)+'</small></div></div></article>').join('')+'</div>';
 };
 const render=(p,e,version)=>{
  const key=p.slug+'/'+version,usage=window.PORTFOLIO_TYPE_USAGE?.[key];
  if(e.mode==='web'&&usage)return renderEvidence(usage,key)+'<details class="type-details type-inventory"><summary>Complete font inventory and earlier size measurements</summary>'+renderWeb(e)+'</details>';
  if(e.mode!=='web')return pdfEvidence(p,e)+'<details class="type-details type-inventory"><summary>Source font inventory'+(e.mode==='figma'?' · Figma styles':' · PDF export')+'</summary>'+renderDesign(e)+(e.mode==='figma'?'<p class="type-source">Figma style sizes are independent of the PDF examples above; no specific family-to-excerpt mapping is asserted.</p>':'')+'</details>';
  return renderWeb(e);
 };

 window.typographyStudy=p=>{
  const versions=window.PORTFOLIO_TYPOGRAPHY?.[p.slug];if(!versions)return '';
  const current=versions.redesign?'redesign':'original';
  return '<section class="type-study" id="typography-study" aria-labelledby="type-heading"><div class="type-heading"><div><span class="kicker">Design system / type scale</span><h3 id="type-heading">Typography.</h3></div><p>Typeface choices, hierarchy and responsive sizing for '+h(p.name)+'.</p></div>'+(versions.redesign?'<div class="type-switch" role="group" aria-label="Typography design version"><button type="button" data-type-version="redesign" aria-pressed="true">New redesign</button><button type="button" data-type-version="original" aria-pressed="false">Earlier design</button></div>':'')+'<div id="type-content">'+render(p,versions[current],current)+'</div></section>';
 };
 window.wireTypography=p=>{
  const versions=window.PORTFOLIO_TYPOGRAPHY?.[p.slug];if(!versions)return;
  const section=document.getElementById('typography-study');
  document.getElementById('read-typography')?.addEventListener('click',()=>section.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'}));
  if(!section)return;
  section.addEventListener('click',event=>{
   const btn=event.target.closest('[data-type-view]');if(!btn)return;
   const version=section.querySelector('[data-type-version][aria-pressed="true"]')?.dataset.typeVersion||'original';
   const key=p.slug+'/'+version,usage=window.PORTFOLIO_TYPE_USAGE?.[key],dim=btn.dataset.typeView;
   if(!usage||!dims[dim])return;
   section.querySelectorAll('[data-type-view]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
   section.querySelector('[data-type-board]').innerHTML=board(usage,key,dim);
  });
  const buttons=section.querySelectorAll('[data-type-version]');
  buttons.forEach(btn=>btn.addEventListener('click',()=>{
   const e=versions[btn.dataset.typeVersion]; if(!e)return;
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
   section.querySelector('#type-content').innerHTML=render(p,e,btn.dataset.typeVersion);
  }));
 };
})();
