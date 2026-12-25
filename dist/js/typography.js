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
 const render=e=>e.mode==='web'?renderWeb(e):renderDesign(e);
 window.typographyStudy=p=>{
  const versions=window.PORTFOLIO_TYPOGRAPHY?.[p.slug];if(!versions)return '';
  const current=versions.redesign?'redesign':'original';
  return '<section class="type-study" id="typography-study" aria-labelledby="type-heading"><div class="type-heading"><div><span class="kicker">Design system / type scale</span><h3 id="type-heading">Typography.</h3></div><p>Typeface choices, hierarchy and responsive sizing for '+h(p.name)+'.</p></div>'+(versions.redesign?'<div class="type-switch" role="group" aria-label="Typography design version"><button type="button" data-type-version="redesign" aria-pressed="true">New redesign</button><button type="button" data-type-version="original" aria-pressed="false">Earlier design</button></div>':'')+'<div id="type-content">'+render(versions[current])+'</div></section>';
 };
 window.wireTypography=p=>{
  const versions=window.PORTFOLIO_TYPOGRAPHY?.[p.slug];if(!versions)return;
  const section=document.getElementById('typography-study');
  document.getElementById('read-typography')?.addEventListener('click',()=>section.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'}));
  const buttons=section.querySelectorAll('[data-type-version]');
  buttons.forEach(btn=>btn.addEventListener('click',()=>{
   const e=versions[btn.dataset.typeVersion]; if(!e)return;
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
   section.querySelector('#type-content').innerHTML=render(e);
  }));
 };
})();
