'use strict';
const qs=new URLSearchParams(location.search),slug=qs.get('project')||'workcorp-nicaragua',embedded=qs.get('embed')==='1',root=document.getElementById('demo');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const back='../index.html#project/'+encodeURIComponent(slug);
const banner=label=>'<div class="demo-top">'+esc(label)+(embedded?'':' <a href="'+back+'">Return to portfolio</a>')+'</div>';
function reader(){
 const project=(window.PORTFOLIO_PROJECTS||[]).find(p=>p.slug==='creative-portfolio');
 if(!project){location.replace(back);return;}
 document.body.className='creative-presentation';document.title='María — Portfolio redesign';
 const base='../assets/projects/creative-portfolio/';
 root.innerHTML=(embedded?'':banner('María — Portfolio redesign'))+'<div class="full-creative-canvas" aria-label="Full original portfolio redesign">'+project.gallery.map((item,i)=>'<img src="'+base+esc(item.file)+'" alt="'+esc(item.alt)+'" width="3845" height="'+(i===0?2145:2160)+'" loading="'+(i<2?'eager':'lazy')+'" decoding="async">').join('')+'</div>';
}
const originalAliases={'detailing-lab':'3d-kingdom-services','tree-care-lab':'aaa-tree-service'};
const originalSlugs=new Set(['workcorp-nicaragua','loud-looks-studio','barry-helm','territory-fence','table4one','ceramic-enthusiasts','3d-kingdom-services','aaa-tree-service']);
const originalSlug=originalAliases[slug]||slug;
if(slug==='creative-portfolio')reader();else if(originalSlugs.has(originalSlug))location.replace('../originals/'+encodeURIComponent(originalSlug)+'/index.html');else root.innerHTML='<div style="padding:32px;font-family:system-ui"><h1>Project unavailable</h1><a href="../index.html#work">Return to portfolio</a></div>';
