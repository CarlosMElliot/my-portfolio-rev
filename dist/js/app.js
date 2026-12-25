'use strict';
const projects=window.PORTFOLIO_PROJECTS||[],profile=window.PORTFOLIO_PROFILE||{};
const root=document.querySelector('main');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(p,file='cover.webp')=>'assets/projects/'+encodeURIComponent(p.slug)+'/'+file;
const dots='<div class="bar" aria-hidden="true"><i></i><i></i><i></i></div>';
const browser=p=>p.kind==='creative'?'<div class="artwork-preview"><img src="'+img(p)+'" alt="'+esc(p.name)+' design excerpt" width="1280" height="632" loading="lazy"></div>':'<div class="browser">'+dots+'<img src="'+img(p)+'" alt="'+esc(p.name)+' website preview" width="1280" height="832" loading="lazy"></div>';
const mock=(p,cl)=>'<a href="#project/'+encodeURIComponent(p.slug)+'" class="mock '+cl+'" aria-label="View '+esc(p.name)+' case study">'+dots+'<img src="'+img(p)+'" width="1280" height="832" alt="'+esc(p.name)+' website"></a>';
const card=p=>'<article class="project-card"><a href="#project/'+encodeURIComponent(p.slug)+'"><div class="project-visual" style="--accent:'+esc(p.color)+'">'+browser(p)+'</div><div class="card-meta"><div><h3>'+esc(p.name)+'</h3><span>'+esc(p.tag)+' · '+esc(p.type)+'</span></div><span class="arrow" aria-hidden="true">↗</span></div></a></article>';
let isHome=false,filter='All';
const categories=['All','Featured',...new Set(projects.map(p=>p.category))];
const chips=items=>'<div class="skill-chips">'+items.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>';
function disciplineSection(){
 return '<section id="disciplines" class="shell section disciplines"><div class="section-head"><div><div class="kicker">Creative & technical capabilities</div><h2>More than<br>web design.</h2></div><p>Design the experience, engineer the solution, and connect it to a meaningful business goal.</p></div><div class="discipline-grid">'+profile.disciplines.map(d=>'<article class="discipline-card '+esc(d.kind)+'"><h3>'+esc(d.name)+'</h3><p>'+esc(d.description)+'</p>'+chips(d.tools)+'</article>').join('')+'<article class="motion-lab"><div class="motion-copy"><span class="kicker">Interactive motion study</span><h3>Make ideas move.</h3><p>CSS perspective, layered geometry and controlled motion.</p><button type="button" class="motion-toggle filter" aria-pressed="false">Pause motion</button></div><div class="motion-stage" aria-hidden="true"><div class="motion-orbit orbit-a"></div><div class="motion-orbit orbit-b"></div><div class="motion-cube"><div class="face front">CM</div><div class="face back"></div><div class="face right"></div><div class="face left"></div><div class="face top"></div><div class="face bottom"></div></div><div class="motion-shadow"></div></div></article></div></section>';
}
function processSection(){
 return '<section id="process" class="shell section"><div class="section-head"><div><div class="kicker">How I work</div><h2>Ideas into<br>impact.</h2></div><p>My process connects creative exploration with business strategy, technical implementation and continuous improvement.</p></div><div class="process-grid">'+profile.process.map((p,i)=>'<article class="process-card"><span class="process-step" aria-hidden="true">'+String(i+1).padStart(2,'0')+'</span><h3>'+esc(p.title)+'</h3><p>'+esc(p.description)+'</p></article>').join('')+'</div></section>';
}
function experienceSection(){
 return '<section id="experience" class="shell section"><div class="section-head"><div><div class="kicker">Professional experience</div><h2>Where I’ve<br>been building.</h2></div><a class="pill" href="'+esc(profile.resume)+'" download>Download résumé ↓</a></div><div class="experience-list">'+profile.experience.map(e=>'<article class="experience-row"><span class="experience-period">'+esc(e.period)+'</span><div class="experience-role"><h3>'+esc(e.company)+'</h3><span>'+esc(e.focus)+'</span></div><p>'+esc(e.description)+'</p></article>').join('')+'</div></section>';
}
function contactLinks(){return (profile.email?'<a class="pill" href="mailto:'+esc(profile.email)+'">Email me ↗</a>':'')+(profile.linkedin?'<a class="pill" href="'+esc(profile.linkedin)+'" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>':'')+(profile.github?'<a class="pill" href="'+esc(profile.github)+'" target="_blank" rel="noopener noreferrer">GitHub ↗</a>':'')+(profile.resume?'<a class="pill" href="'+esc(profile.resume)+'" download>Résumé ↓</a>':'');}

function filtered(){return projects.filter(p=>filter==='All'||(filter==='Featured'?p.featured:p.category===filter))}
function updateGrid(){
 const grid=document.querySelector('.project-grid');
 if(!grid)return;
 grid.innerHTML=filtered().map(card).join('')||'<p>No projects match this filter.</p>';
 document.querySelectorAll('.filter[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
}
function home(){
 const top=projects.filter(p=>p.featured).slice(0,3);
 root.innerHTML='<section id="home" class="shell hero reveal"><div><div class="kicker">'+esc(profile.name)+' / '+esc(profile.location)+'</div><h1>Design with purpose.<br><em>Build with care.</em></h1><p class="hero-role">'+esc(profile.title)+'</p><p>'+esc(profile.description)+'</p><div class="hero-actions"><a href="#work" class="pill">Explore selected work <span aria-hidden="true">↘</span></a><a class="text-link" href="'+esc(profile.resume)+'" download>Download résumé ↓</a></div></div><div class="hero-art" aria-label="Featured website projects"><span class="stack-label">Selected digital experiences</span><div class="orbit"></div><div class="orbit second"></div>'+top.map((p,i)=>mock(p,['one','two','three'][i])).join('')+'<span class="stack-foot">Explore a project ↗</span></div></section>'
 +'<section id="work" class="shell section"><div class="section-head"><div><div class="kicker">Selected work</div><h2>Built for real<br>businesses.</h2></div><p>Selected web experiences, visual identity projects and creative design across multiple industries.</p></div><div class="filters" role="group" aria-label="Filter projects">'+categories.map(c=>'<button type="button" class="filter" data-filter="'+esc(c)+'" aria-pressed="'+String(c===filter)+'">'+esc(c)+'</button>').join('')+'</div><div class="project-grid" aria-live="polite"></div></section>'
 +'<section id="about" class="shell section"><div class="section-head"><div><div class="kicker">About</div><h2>Design meets<br>problem-solving.</h2></div></div><div class="about-grid"><div class="about-display '+(profile.portrait?'has-portrait':'')+'">'+(profile.portrait?'<img src="'+esc(profile.portrait)+'" alt="'+esc(profile.name)+'" loading="lazy">':'')+'<div><strong>'+esc(profile.name)+'</strong><p>'+esc(profile.title)+'</p></div></div><div class="about-copy"><h3>'+esc(profile.about.heading)+'</h3>'+profile.about.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')+'<a class="text-link" href="#disciplines">Explore my capabilities ↘</a></div></div></section>'
 +disciplineSection()+processSection()+experienceSection()
 +'<section id="contact" class="shell section"><div class="contact-panel"><div><h2>Let’s build<br>something.</h2><p>Open to multidisciplinary web design, engineering and automation opportunities.</p><a class="contact-email" href="mailto:'+esc(profile.email)+'">'+esc(profile.email)+'</a></div><div class="hero-actions">'+contactLinks()+'</div></div></section>';
 updateGrid();isHome=true;document.title=profile.name+' — Web Design, Full-Stack Development & AI';
 const motion=root.querySelector('.motion-lab'),button=root.querySelector('.motion-toggle');
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){motion.classList.add('paused');button.textContent='Motion disabled';button.disabled=true;}
 button.addEventListener('click',()=>{const paused=motion.classList.toggle('paused');button.setAttribute('aria-pressed',String(paused));button.textContent=paused?'Play motion':'Pause motion';});
}
function creativeGallery(p){
 return '<div class="case-details"><h2>Selected design spreads</h2><p class="case-note">Cropped Figma design excerpts, with client contact details excluded.</p><div class="creative-gallery">'+p.gallery.map(g=>'<figure><img src="'+img(p,g.file)+'" alt="'+esc(g.alt)+'" loading="lazy"><figcaption>'+esc(g.caption)+'</figcaption></figure>').join('')+'</div></div>';
}
function showCase(p){
 isHome=false;
 let index=projects.indexOf(p),next=projects[(index+1)%projects.length];
 root.innerHTML='<article class="shell case reveal"><a class="back" href="#work">← All projects</a><div class="case-head"><div><div class="kicker">'+esc(p.type)+'</div><h1>'+esc(p.name)+'</h1></div><h2>'+esc(p.headline)+'</h2></div><div class="case-cover" style="background:radial-gradient(ellipse at center,color-mix(in srgb,'+esc(p.color)+',#181d17 65%),#1c211c 75%)">'+browser(p)+'</div><div class="case-intro"><div><h2>Project context</h2><p>'+esc(p.context)+'</p></div><div><h2>Role & scope</h2><p>'+esc(p.roleNote)+'</p></div></div><div class="case-details"><h2>Design decisions</h2><div class="decisions">'+p.decisions.map((d,i)=>'<div class="decision"><strong>'+String(i+1).padStart(2,'0')+'</strong>'+esc(d)+'</div>').join('')+'</div></div>'+(p.kind==='creative'?creativeGallery(p):'<div class="case-details"><h2>Explore the design</h2><div class="preview-head"><p>Scroll inside the window to explore the captured page.</p><div class="segmented" role="group" aria-label="Preview viewport"><button class="filter" aria-pressed="true" data-screen="desktop">Desktop</button>'+(p.mobile?'<button class="filter" aria-pressed="false" data-screen="mobile">Mobile</button>':'')+'</div></div><div class="page-preview"><div class="previewbar"><span>● ● ●</span><span>'+esc(p.name)+' — captured design</span></div><div class="scroll-window" tabindex="0" role="region" aria-label="Scrollable website screenshot"><img src="'+img(p,'page.webp')+'" alt="Full desktop website presentation of '+esc(p.name)+'" loading="lazy"></div></div><p class="case-note">Archived visual reference; the original site’s forms, navigation and other interactive functionality are not reproduced here. No unverified conversion metrics are claimed.</p></div>')+'<a class="next-project" href="#project/'+encodeURIComponent(next.slug)+'"><div><span class="kicker">Next project</span><strong>'+esc(next.name)+'</strong></div><span class="arrow">↗</span></a></article>';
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
 const target=document.getElementById(['home','work','about','disciplines','process','experience','contact'].includes(hash)?hash:'home');
 if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));
}
root.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(b){filter=b.dataset.filter;updateGrid()}});
window.addEventListener('hashchange',route);route();
