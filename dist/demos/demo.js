'use strict';
const qs=new URLSearchParams(location.search),slug=qs.get('project')||'workcorp-nicaragua',embedded=qs.get('embed')==='1',root=document.getElementById('demo');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const back='../index.html#project/'+encodeURIComponent(slug);
const banner=label=>'<div class="demo-top">'+esc(label)+(embedded?'':' <a href="'+back+'">Return to portfolio</a>')+'</div>';
function reader(){
 document.body.className='creative-reader';document.title='María — Interactive portfolio document';
 const base='../assets/projects/creative-portfolio/',items=[{file:'cover.webp',name:'Cover — visual identity',alt:'María creative portfolio cover'},{file:'about.webp',name:'Editorial introduction',alt:'Two-column Spanish editorial introduction'}];let at=0,zoom=false;
 root.innerHTML=banner('Interactive document · selected approved excerpts')+'<div class="demo-shell"><header class="reader-head"><p class="eyebrow">Creative portfolio design</p><h2>María</h2></header><div class="reader-panel"><div class="reader-toolbar"><button type="button" id="prev" aria-label="Previous spread">Previous</button><strong id="count" aria-live="polite"></strong><button type="button" id="next" aria-label="Next spread">Next</button><button type="button" id="zoom" aria-pressed="false">Zoom in</button><a class="action" href="'+base+'creative-portfolio-excerpts.pdf" target="_blank" rel="noopener">Open PDF</a></div><div id="reader-window" class="reader-window" tabindex="0" aria-label="Scrollable design spread"><img id="spread" src="" alt=""></div><div class="reader-caption" id="caption"></div></div><div class="reader-thumbs" aria-label="Choose a spread">'+items.map((p,i)=>'<button type="button" data-page="'+i+'" aria-pressed="false"><img src="'+base+p.file+'" alt=""><span>'+esc(p.name)+'</span></button>').join('')+'</div><footer class="demo-footer">Figma design excerpts · client contact details excluded</footer></div>';
 const win=document.getElementById('reader-window');
 function update(){const item=items[at];document.getElementById('spread').src=base+item.file;document.getElementById('spread').alt=item.alt;document.getElementById('caption').textContent=item.name;document.getElementById('count').textContent=(at+1)+' / '+items.length;document.getElementById('prev').disabled=at===0;document.getElementById('next').disabled=at===items.length-1;root.querySelectorAll('[data-page]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.page===at)));win.scrollTop=win.scrollLeft=0}
 function go(n){at=Math.max(0,Math.min(items.length-1,n));update()}
 root.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>go(+b.dataset.page)));document.getElementById('prev').onclick=()=>go(at-1);document.getElementById('next').onclick=()=>go(at+1);
 document.getElementById('zoom').onclick=e=>{zoom=!zoom;win.classList.toggle('zoomed',zoom);e.currentTarget.setAttribute('aria-pressed',String(zoom));e.currentTarget.textContent=zoom?'Zoom out':'Zoom in'};
 document.addEventListener('keydown',e=>{if(e.target===win&&!zoom&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();go(at+(e.key==='ArrowRight'?1:-1))}});update();
}
const originalAliases={'detailing-lab':'3d-kingdom-services','tree-care-lab':'aaa-tree-service'};
const originalSlugs=new Set(['workcorp-nicaragua','loud-looks-studio','barry-helm','territory-fence','table4one','ceramic-enthusiasts','3d-kingdom-services','aaa-tree-service']);
const originalSlug=originalAliases[slug]||slug;
if(slug==='creative-portfolio')reader();else if(originalSlugs.has(originalSlug))location.replace('../originals/'+encodeURIComponent(originalSlug)+'/index.html');else root.innerHTML='<div style="padding:32px;font-family:system-ui"><h1>Project unavailable</h1><a href="../index.html#work">Return to portfolio</a></div>';
