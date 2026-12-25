'use strict';
const projects=window.PORTFOLIO_PROJECTS||[],profile=window.PORTFOLIO_PROFILE||{};
const root=document.querySelector('main');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(p,file='cover.webp')=>'assets/projects/'+encodeURIComponent(p.slug)+'/'+file;
const dots='<div class="bar" aria-hidden="true"><i></i><i></i><i></i></div>';
const browser=p=>'<div class="browser">'+dots+'<img src="'+img(p)+'" alt="'+esc(p.name)+' website preview" width="1280" height="832" loading="lazy"></div>';
const mock=(p,cl)=>'<a href="#project/'+encodeURIComponent(p.slug)+'" class="mock '+cl+'" aria-label="View '+esc(p.name)+' case study">'+dots+'<img src="'+img(p)+'" width="1280" height="832" alt="'+esc(p.name)+' website"></a>';
const card=p=>'<article class="project-card"><a href="#project/'+encodeURIComponent(p.slug)+'"><div class="project-visual" style="--accent:'+esc(p.color)+'">'+browser(p)+'</div><div class="card-meta"><div><h3>'+esc(p.name)+'</h3><span>'+esc(p.tag)+' · '+esc(p.type)+'</span></div><span class="arrow" aria-hidden="true">↗</span></div></a></article>';
let isHome=false,filter='All';
const categories=['All','Featured',...new Set(projects.map(p=>p.category))];
function filtered(){return projects.filter(p=>filter==='All'||(filter==='Featured'?p.featured:p.category===filter))}
function updateGrid(){
 const grid=document.querySelector('.project-grid');
 if(!grid)return;
 grid.innerHTML=filtered().map(card).join('')||'<p>No projects match this filter.</p>';
 document.querySelectorAll('.filter[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
}
function home(){
 const top=projects.filter(p=>p.featured).slice(0,3);
 root.innerHTML='<section id="home" class="shell hero reveal"><div><div class="kicker">'+esc(profile.name)+' / '+esc(profile.location)+'</div><h1>Design with purpose.<br><em>Build with care.</em></h1><p>'+esc(profile.description)+'</p><div class="hero-actions"><a href="#work" class="pill">Explore selected work <span aria-hidden="true">↘</span></a><a class="text-link" href="#about">About me</a></div></div><div class="hero-art" aria-label="Featured website projects"><span class="stack-label">Selected digital experiences</span><div class="orbit"></div><div class="orbit second"></div>'+top.map((p,i)=>mock(p,['one','two','three'][i])).join('')+'<span class="stack-foot">Explore a project ↗</span></div></section>'
 +'<section id="work" class="shell section"><div class="section-head"><div><div class="kicker">Selected work</div><h2>Built for real<br>businesses.</h2></div><p>A collection of commercial website projects across technology, wellness, personal care and local services.</p></div><div class="filters" role="group" aria-label="Filter projects">'+categories.map(c=>'<button type="button" class="filter" data-filter="'+esc(c)+'" aria-pressed="'+String(c===filter)+'">'+esc(c)+'</button>').join('')+'</div><div class="project-grid" aria-live="polite"></div></section>'
 +'<section id="about" class="shell section"><div class="section-head"><div><div class="kicker">About</div><h2>Design meets<br>problem-solving.</h2></div></div><div class="about-grid"><div class="about-display">'+(profile.portrait?'<img src="'+esc(profile.portrait)+'" alt="'+esc(profile.name)+'">':'')+'<div><strong>'+esc(profile.name)+'</strong><p>Web design & digital experiences</p></div></div><div class="about-copy"><h3>Human-centered ideas, practical implementation.</h3><p>I combine visual design, business systems knowledge and a builder’s mindset to create experiences that are clear, purposeful and easy to navigate.</p><p>My selected client work includes projects delivered in professional and agency contexts. I am especially interested in improving usability, design consistency and the way digital experiences support business goals.</p><div class="capabilities"><div class="capability">UX & information hierarchy</div><div class="capability">Visual design & branding</div><div class="capability">Web implementation</div><div class="capability">Business systems & automation</div></div></div></div></section>'
 +'<section id="contact" class="shell section"><div class="contact-panel"><div><h2>Let’s build<br>something.</h2><p>Open to web design and digital experience opportunities.</p></div><div class="hero-actions">'+(profile.email?'<a class="pill" href="mailto:'+esc(profile.email)+'">Email me ↗</a>':'')+(profile.linkedin?'<a class="pill" href="'+esc(profile.linkedin)+'" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>':'')+(profile.github?'<a class="pill" href="'+esc(profile.github)+'" target="_blank" rel="noopener noreferrer">GitHub ↗</a>':'')+(profile.resume?'<a class="pill" href="'+esc(profile.resume)+'">Résumé ↓</a>':'')+'</div></div></section>';
 updateGrid();isHome=true;document.title=profile.name+' — Digital Designer';
}
function showCase(p){
 isHome=false;
 let index=projects.indexOf(p),next=projects[(index+1)%projects.length];
 root.innerHTML='<article class="shell case reveal"><a class="back" href="#work">← All projects</a><div class="case-head"><div><div class="kicker">'+esc(p.type)+'</div><h1>'+esc(p.name)+'</h1></div><h2>'+esc(p.headline)+'</h2></div><div class="case-cover" style="background:radial-gradient(ellipse at center,color-mix(in srgb,'+esc(p.color)+',#181d17 65%),#1c211c 75%)">'+browser(p)+'</div><div class="case-intro"><div><h2>Project context</h2><p>'+esc(p.context)+'</p></div><div><h2>Role & scope</h2><p>'+esc(p.roleNote)+'</p></div></div><div class="case-details"><h2>Design decisions</h2><div class="decisions">'+p.decisions.map((d,i)=>'<div class="decision"><strong>'+String(i+1).padStart(2,'0')+'</strong>'+esc(d)+'</div>').join('')+'</div></div><div class="case-details"><h2>Explore the design</h2><div class="preview-head"><p>Scroll inside the window to explore the captured page.</p><div class="segmented" role="group" aria-label="Preview viewport"><button class="filter" aria-pressed="true" data-screen="desktop">Desktop</button>'+(p.mobile?'<button class="filter" aria-pressed="false" data-screen="mobile">Mobile</button>':'')+'</div></div><div class="page-preview"><div class="previewbar"><span>● ● ●</span><span>'+esc(p.name)+' — captured design</span></div><div class="scroll-window" tabindex="0" role="region" aria-label="Scrollable website screenshot"><img src="'+img(p,'page.webp')+'" alt="Full desktop website presentation of '+esc(p.name)+'" loading="lazy"></div></div><p class="case-note">Archived visual reference; the original site’s forms, navigation and other interactive functionality are not reproduced here. No unverified conversion metrics are claimed.</p></div><a class="next-project" href="#project/'+encodeURIComponent(next.slug)+'"><div><span class="kicker">Next project</span><strong>'+esc(next.name)+'</strong></div><span class="arrow">↗</span></a></article>';
 document.title=p.name+' — '+profile.name;
 root.querySelectorAll('[data-screen]').forEach(b=>b.addEventListener('click',()=>{
  const mode=b.dataset.screen;const win=root.querySelector('.scroll-window');win.classList.toggle('mobile',mode==='mobile');win.querySelector('img').src=img(p,mode==='mobile'?'mobile.webp':'page.webp');win.querySelector('img').alt=mode+' screenshot of '+p.name;win.scrollTop=0;root.querySelectorAll('[data-screen]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 }));
 window.scrollTo({top:0,behavior:'instant'});
}
function route(){
 const hash=location.hash.slice(1)||'home';
 if(hash.startsWith('project/')){
  const p=projects.find(x=>x.slug===hash.slice(8));
  if(p){showCase(p);return}
 }
 if(!isHome)home();
 const target=document.getElementById(['home','work','about','contact'].includes(hash)?hash:'home');
 if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));
}
root.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(b){filter=b.dataset.filter;updateGrid()}});
window.addEventListener('hashchange',route);route();
