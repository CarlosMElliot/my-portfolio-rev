'use strict';
const projects=window.PORTFOLIO_PROJECTS||[],profile=window.PORTFOLIO_PROFILE||{};
const root=document.querySelector('main');
let storyObserver=null;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(p,file='cover.webp')=>'assets/projects/'+encodeURIComponent(p.slug)+'/'+file;
const dots='<div class="bar" aria-hidden="true"><i></i><i></i><i></i></div>';
const hasRedesign=p=>Boolean(window.PORTFOLIO_REVAMPS[p.slug]);
const previewFile=p=>hasRedesign(p)?'redesign-cover.jpg':'cover.webp';
const browser=p=>hasRedesign(p)?'<div class="redesign-thumbnail"><img src="'+img(p,previewFile(p))+'" alt="'+esc(p.name)+' new redesign landing page thumbnail" width="1348" height="870" loading="lazy" decoding="async"></div>':p.kind==='creative'?'<div class="artwork-preview"><img src="'+img(p)+'" alt="'+esc(p.name)+' design excerpt" width="'+(p.designViews?1920:3845)+'" height="'+(p.designViews?1072:2145)+'" loading="lazy"></div>':'<div class="browser">'+dots+'<img src="'+img(p)+'" alt="'+esc(p.name)+' website preview" width="1800" height="1170" loading="lazy"></div>';
const mock=(p,cl)=>'<a href="#project/'+encodeURIComponent(p.slug)+'" class="mock '+cl+'" aria-label="View '+esc(p.name)+' case study">'+dots+'<img src="'+img(p)+'" width="1800" height="1170" alt="'+esc(p.name)+' website"></a>';
const card=p=>'<article class="project-card"><a href="#project/'+encodeURIComponent(p.slug)+'"><div class="project-visual" style="--accent:'+esc(p.color)+'">'+browser(p)+'</div><div class="card-meta"><div><h3>'+esc(p.name)+'</h3><span>'+esc(p.tag)+' · '+esc(p.type)+'</span>'+(window.PORTFOLIO_REVAMPS[p.slug]?'<span class="redesign-card-label">Independent redesign preview</span>':'')+technologySummary(p)+'</div><span class="arrow" aria-hidden="true">↗</span></div></a></article>';
let isHome=false,filter='Corporate';
const clientProjects=projects;
const projectAliases={'detailing-lab':'3d-kingdom-services','tree-care-lab':'aaa-tree-service'};
const categories=[...new Set(clientProjects.map(p=>p.category))];
const chips=items=>'<div class="skill-chips">'+items.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>';
function disciplineSection(){
 return '<section id="disciplines" class="shell section disciplines"><div class="section-head"><div><div class="kicker">Creative & technical capabilities</div><h2>More than<br>web design.</h2></div><p>Design the experience, engineer the solution, and connect it to a meaningful business goal.</p></div><div class="discipline-grid">'+profile.disciplines.map(d=>'<article class="discipline-card '+esc(d.kind)+'"><h3>'+esc(d.name)+'</h3><p>'+esc(d.description)+'</p>'+chips(d.tools)+'</article>').join('')+'<article class="motion-lab"><div class="motion-copy"><span class="kicker">Interactive motion study</span><h3>Make ideas move.</h3><p>CSS perspective, layered geometry and controlled motion.</p><button type="button" class="motion-toggle filter" aria-pressed="false">Pause motion</button></div><div class="motion-stage" aria-hidden="true"><div class="motion-orbit orbit-a"></div><div class="motion-orbit orbit-b"></div><div class="motion-cube"><div class="face front">CM</div><div class="face back"></div><div class="face right"></div><div class="face left"></div><div class="face top"></div><div class="face bottom"></div></div><div class="motion-shadow"></div></div></article></div></section>';
}
function toolkitSection(){
 const groups=window.PORTFOLIO_TOOL_GROUPS||[];
 if(!groups.length)return '';
 const icon=t=>'<span class="toolkit-icon'+(t.icons?' paired':'')+'" aria-hidden="true">'+(t.icons||[t.icon]).map(file=>'<img src="assets/tools/'+esc(file)+'" alt="" width="40" height="40" loading="lazy" decoding="async">').join('')+'</span>';
 return '<section id="tools" class="shell section toolkit-section" aria-labelledby="tools-title"><div class="section-head"><div><div class="kicker">My toolkit</div><h2 id="tools-title">Tools I work with.</h2></div><p>Tools I use and continue to explore across design, engineering, analytics, automation and project delivery.</p></div><div class="toolkit-groups">'+groups.map(g=>'<article class="toolkit-group"><h3>'+esc(g.title)+'</h3><ul class="toolkit-items">'+g.tools.map(t=>'<li class="toolkit-item">'+icon(t)+'<span class="toolkit-text"><strong>'+esc(t.name)+'</strong><small>'+esc(t.use)+'</small></span></li>').join('')+'</ul></article>').join('')+'</div></section>';
}
function processSection(){
 return '<section id="process" class="shell section"><div class="section-head"><div><div class="kicker">How I work</div><h2>Ideas into<br>impact.</h2></div><p>My process connects creative exploration with business strategy, technical implementation and continuous improvement.</p></div><div class="process-grid">'+profile.process.map((p,i)=>'<article class="process-card"><span class="process-step" aria-hidden="true">'+String(i+1).padStart(2,'0')+'</span><h3>'+esc(p.title)+'</h3><p>'+esc(p.description)+'</p></article>').join('')+'</div></section>';
}
function experienceSection(){
 return '<section id="experience" class="shell section"><div class="section-head"><div><div class="kicker">Professional experience</div><h2>Where I’ve<br>been building.</h2></div><a class="pill" href="'+esc(profile.resume)+'" download>Download résumé ↓</a></div><div class="experience-list">'+profile.experience.map(e=>'<article class="experience-row"><span class="experience-period">'+esc(e.period)+'</span><div class="experience-role"><h3>'+esc(e.company)+'</h3><span>'+esc(e.focus)+'</span></div><p>'+esc(e.description)+'</p></article>').join('')+'</div></section>';
}
function composeEmail(){return 'https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(profile.email)+'&su='+encodeURIComponent('Portfolio inquiry');}
function contactLinks(){return (profile.email?'<a class="pill" href="'+esc(composeEmail())+'" target="_blank" rel="noopener noreferrer">Email me ↗</a>':'')+(profile.linkedin?'<a class="pill" href="'+esc(profile.linkedin)+'" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>':'')+(profile.github?'<a class="pill" href="'+esc(profile.github)+'" target="_blank" rel="noopener noreferrer">GitHub ↗</a>':'')+(profile.resume?'<a class="pill" href="'+esc(profile.resume)+'" download>Résumé ↓</a>':'');}

function filtered(){return clientProjects.filter(p=>!filter||p.category===filter)}
function updateGrid(){
 const grid=document.querySelector('.project-grid');
 if(!grid)return;
 grid.innerHTML=filtered().map(card).join('')||'<p>No projects match this filter.</p>';
 document.querySelectorAll('.filter[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
 const status=document.querySelector('#filter-status');if(status)status.textContent=filter?filtered().length+' '+(filtered().length===1?'project':'projects')+' · '+filter:clientProjects.length+' projects';
}
function contactSection(){
 return '<section id="contact" class="shell section"><div class="contact-panel contact-direct"><div class="contact-intro"><h2>Let’s build<br>something.</h2><p>Have a project, a position or a problem to solve? I’d love to hear from you.</p><div class="contact-socials"><a href="'+esc(profile.linkedin)+'" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="'+esc(profile.github)+'" target="_blank" rel="noopener noreferrer">GitHub</a><a href="'+esc(profile.resume)+'" download>Résumé</a></div></div><div class="contact-direct-actions"><a class="contact-email" href="'+esc(composeEmail())+'" target="_blank" rel="noopener noreferrer">'+esc(profile.email)+'</a><div class="contact-actions"><a class="pill" href="'+esc(composeEmail())+'" target="_blank" rel="noopener noreferrer">Email Carlos ↗</a><button type="button" id="copy-email" class="contact-copy">Copy email address</button></div><p class="contact-status">Opens Gmail in your browser. <a href="mailto:'+esc(profile.email)+'">Use email app instead</a>.</p><div id="contact-status" class="contact-status" role="status" aria-live="polite"></div></div></div></section>';
}
function wireContact(){
 const status=document.getElementById('contact-status'),copy=document.getElementById('copy-email');
 copy?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(profile.email);status.textContent='Email address copied.'}catch{status.textContent='Copy this email address manually: '+profile.email}});
}
function home(){
 storyObserver?.disconnect();storyObserver=null;
 const top=projects.filter(p=>p.featured).slice(0,3);
 root.innerHTML='<section id="home" class="shell hero reveal"><div><div class="kicker">'+esc(profile.name)+' / '+esc(profile.location)+'</div><h1>Design with purpose.<br><em>Build with care.</em></h1><p class="hero-role">'+esc(profile.title)+'</p><p class="hero-focus">'+esc(profile.focusLine)+'</p><p>'+esc(profile.description)+'</p><div class="hero-actions"><a href="#work" class="pill">Explore selected work <span aria-hidden="true">↘</span></a><a class="text-link" href="'+esc(profile.resume)+'" download>Download résumé ↓</a></div></div><div class="hero-art" aria-label="Featured website projects"><span class="stack-label">Selected digital experiences</span><div class="orbit"></div><div class="orbit second"></div>'+top.map((p,i)=>mock(p,['one','two','three'][i])).join('')+'<span class="stack-foot">Explore a project ↗</span></div></section>'
 +'<section id="work" class="shell section"><div class="section-head"><div><div class="kicker">Selected work</div><h2>Built for real<br>businesses.</h2></div><p>Selected web experiences, visual identity projects and creative design across multiple industries.</p></div><div class="filters" role="group" aria-label="Filter projects">'+categories.map(c=>'<button type="button" class="filter" data-filter="'+esc(c)+'" aria-pressed="'+String(c===filter)+'">'+esc(c)+'</button>').join('')+'</div><p class="filter-status" id="filter-status" aria-live="polite"></p><div class="project-grid" aria-live="polite"></div>'+'</section>'
 +'<section id="about" class="shell section"><div class="section-head"><div><div class="kicker">About</div><h2>Design meets<br>problem-solving.</h2></div></div><div class="about-grid"><div class="about-display '+(profile.portrait?'has-portrait':'')+'">'+(profile.portrait?'<img src="'+esc(profile.portrait)+'" alt="'+esc(profile.name)+'" loading="lazy">':'')+'<div><strong>'+esc(profile.name)+'</strong><p>'+esc(profile.title)+'</p></div></div><div class="about-copy"><h3>'+esc(profile.about.heading)+'</h3>'+profile.about.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')+'<a class="text-link" href="#disciplines">Explore my capabilities ↘</a></div></div></section>'
 +positioningSection()+disciplineSection()+toolkitSection()+processSection()+experienceSection()
 +contactSection();
 updateGrid();wireContact();wirePositioning();isHome=true;document.title=profile.name+' — '+profile.title;
 const motion=root.querySelector('.motion-lab'),button=root.querySelector('.motion-toggle');
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){motion.classList.add('paused');button.textContent='Motion disabled';button.disabled=true;}
 button.addEventListener('click',()=>{const paused=motion.classList.toggle('paused');button.setAttribute('aria-pressed',String(paused));button.textContent=paused?'Play motion':'Pause motion';});
}
function designFrames(p,view){
 const group=view.kind==='grid';
 const frameMarkup=view.frames.map((item,i)=>'<img class="design-frame" src="'+img(p,item.file)+'" alt="'+esc(item.alt)+'" width="'+item.width+'" height="'+item.height+'" loading="'+(i===0?'eager':'lazy')+'" decoding="async">').join('');
 return '<div class="design-view-content '+(group?'design-component-grid':'creative-canvas design-page')+'">'+frameMarkup+'</div>';
}
function creativeDesignExperience(p){
 const views=p.designViews,view=views[0];
 return '<section class="creative-experience design-experience" aria-label="'+esc(p.name)+' original design presentation"><div class="design-heading"><h2>Design preview</h2><p class="case-note">'+esc(p.previewNote)+'</p></div><div class="design-navigation" role="group" aria-label="Choose design view">'+views.map((v,i)=>'<button type="button" class="filter design-view-button" data-design-view="'+esc(v.id)+'" aria-pressed="'+String(i===0)+'" aria-controls="design-preview">'+esc(v.label)+'</button>').join('')+'</div><div id="design-preview" class="design-preview" aria-label="'+esc(view.label)+'">'+designFrames(p,view)+'</div></section>';
}
function wireCreativeDesign(p){
 if(!p.designViews)return;
 const nav=root.querySelector('.design-navigation'),panel=root.querySelector('#design-preview');
 nav?.addEventListener('click',e=>{
   const button=e.target.closest('[data-design-view]');if(!button||button.getAttribute('aria-pressed')==='true')return;
   const view=p.designViews.find(v=>v.id===button.dataset.designView);if(!view)return;
   nav.querySelectorAll('[data-design-view]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   panel.innerHTML=designFrames(p,view);
   panel.setAttribute('aria-label',view.label);
   nav.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
 });
}
function originalExperience(p){
 if(p.designViews)return creativeDesignExperience(p);
 if(p.originalArchive){
   const captures=p.showcase||[];
   return '<section class="website-experience" aria-label="'+esc(p.name)+' original website design"><div class="website-presentation creative-canvas">'+captures.map((item,i)=>'<img class="website-capture" src="'+img(p,item.file)+'" alt="'+esc(i===0?p.name+' original website and hero design':p.name+' — continuation of the original website')+'" width="'+item.width+'" height="'+item.height+'" loading="'+(i===0?'eager':'lazy')+'" decoding="async">').join('')+'</div><p class="case-note">Original website design, preserved as a full-page visual capture. No external navigation or client submissions.</p></section>';
 }
 if(p.kind==='creative'){
   return '<section class="creative-experience" aria-label="Full original portfolio redesign"><div class="creative-canvas">'+p.gallery.map((item,i)=>'<img class="creative-spread" src="'+img(p,item.file)+'" alt="'+esc(item.alt)+'" width="3845" height="'+(i===0?2145:2160)+'" loading="'+(i<2?'eager':'lazy')+'" decoding="async">').join('')+'</div><p class="case-note">Original freelance portfolio redesign. María’s artwork is shown in context; private contact details are withheld.</p></section>';
 }
 return '';
}
function technologySummary(p){
 const primary=(p.technologies||[]).filter(t=>t.summary);
 return primary.length?'<div class="project-tech-summary">'+primary.map(t=>'<span class="project-tech-chip">'+esc(t.name)+'</span>').join('')+'</div>':'';
}
function projectTechnologies(p){
 const items=p.technologies||[];
 if(!items.length)return '';
 return '<section class="project-technologies" aria-label="Technology used"><h2>'+(window.PORTFOLIO_REVAMPS[p.slug]?'Earlier project · technology used':'Technology used')+'</h2><div class="project-tech-grid">'+items.map((t,i)=>'<article class="project-tech-card" style="--tech-accent:'+esc(t.accent)+';--tech-index:'+i+'"><div class="tech-mark" aria-hidden="true">'+esc(t.mark)+'</div><div class="tech-info"><span class="tech-role">'+esc(t.role)+'</span><h3>'+esc(t.name)+'</h3><p>'+esc(t.description)+'</p></div></article>').join('')+'</div></section>';
}
function caseSummary(p){
 const d=p.caseStudy;
 return '<div class="case-summary"><div><span>'+(window.PORTFOLIO_REVAMPS[p.slug]?'My contribution to the earlier project':'My contribution')+'</span><strong>'+esc(d.role)+'</strong></div><div><span>'+(window.PORTFOLIO_REVAMPS[p.slug]?'Earlier project scope':'Project scope')+'</span><strong>'+esc(d.scope)+'</strong></div><div class="case-actions"><button type="button" id="read-study" class="text-link">Read case study ↓</button>'+(window.WIREFRAME_STUDIES[p.slug]?'<button type="button" id="read-wireframes" class="text-link">Wireframe study</button>':'')+(window.PORTFOLIO_UX_DOSSIERS[p.slug]?'<button type="button" id="read-ux-dossier" class="text-link">'+(window.PORTFOLIO_REVAMPS[p.slug]?'Redesign UX foundations':'UX foundations')+'</button>':'')+(window.PORTFOLIO_REVAMPS[p.slug]?'<button type="button" id="read-revamp" class="text-link">Redesign case study</button>':'')+(window.PORTFOLIO_TYPOGRAPHY?.[p.slug]?'<button type="button" id="read-typography" class="text-link">Typography</button>':'')+'</div></div>';
}
function caseStudy(p){
 const d=p.caseStudy;
 const part=(title,body,extra='')=>'<article class="study-part '+extra+'"><h3>'+esc(title)+'</h3><p>'+esc(body)+'</p></article>';
 const decisions=p.decisions.map(d=>'<div class="decision">'+esc(d)+'</div>').join('');
 const phases=p.kind==='creative'?['Brief','Design','Review','Design handoff']:['Brief','Design & implementation','Review & refinement','Delivery'];
 const text=[d.challenge,d.approach,d.validation,d.outcome];
 const timeline='<section class="project-journey" aria-label="Project journey"><h3>Project journey</h3><ol class="story-timeline">'+phases.map((phase,i)=>'<li class="story-step"><div class="story-phase"><span>'+esc(phase)+'</span></div><div class="story-content"><h4>'+esc(d.timelineTitles?.[i]||phase)+'</h4><p>'+esc(text[i])+'</p></div></li>').join('')+'</ol></section>';
 return '<section id="case-study" class="case-story" aria-label="Case study"><div class="study-heading"><div><span class="kicker">'+(window.PORTFOLIO_REVAMPS[p.slug]?'Earlier project / original scope':'Case study')+'</span><h2>'+esc(d.storyTitle||'From challenge to delivery.')+'</h2></div><div class="study-tools"><h3>Focus & capabilities</h3>'+chips(d.tools)+'</div></div>'+timeline+wireframeStudy(p)+(window.PORTFOLIO_REVAMPS[p.slug]?'':uxDossier(p))+'<div class="case-details study-decisions"><h2>'+(window.PORTFOLIO_REVAMPS[p.slug]?'Earlier design decisions':'Key design decisions')+'</h2><div class="decisions">'+decisions+'</div></div>'+(d.engagement?'<aside class="engagement-note"><h3>Working within the original scope</h3><p>'+esc(d.engagement)+'</p></aside>':'')+'<div class="study-grid study-future">'+part(window.PORTFOLIO_REVAMPS[p.slug]?'Earlier improvement opportunities':'What I would improve next',d.next)+part('My role & attribution',p.roleNote)+'</div>'+revampStudy(p)+(window.PORTFOLIO_REVAMPS[p.slug]?uxDossier(p):'')+typographyStudy(p)+'</section>';
}
function wireStory(){
 storyObserver?.disconnect();storyObserver=null;
 if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 storyObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('story-in-view');storyObserver?.unobserve(entry.target)}}},{threshold:0.18});
 root.querySelectorAll('.story-step').forEach(el=>storyObserver.observe(el));
}
function showCase(p){
 isHome=false;
 const index=projects.indexOf(p),next=projects[(index+1)%projects.length];
 root.innerHTML='<article class="shell case reveal"><a class="back" href="#work">← All projects</a><div class="case-head"><div><div class="kicker">'+esc(p.type)+'</div><h1>'+esc(p.name)+'</h1></div><h2>'+esc(p.headline)+'</h2></div>'+caseSummary(p)+(window.PORTFOLIO_REVAMPS[p.slug]?'<aside class="redesign-scope"><div><strong>Independent redesign concept</strong><p>Explore the new landing page and its UX rationale. The earlier project is preserved separately; the new design is a portfolio-led exploration, not a commissioned or live client website.</p></div><a class="pill" href="concepts/'+encodeURIComponent(p.slug)+'.html">View full redesign</a></aside>':'')+projectTechnologies(p)+originalExperience(p)+caseStudy(p)+'<a class="next-project" href="#project/'+encodeURIComponent(next.slug)+'"><div><span class="kicker">Next project</span><strong>'+esc(next.name)+'</strong></div><span class="arrow">↗</span></a></article>';
 document.title=p.name+' — '+profile.name;
 root.querySelector('#read-study').addEventListener('click',()=>root.querySelector('#case-study').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'}));
 wireCreativeDesign(p);
 wireStory();
 wireWireframe(p);
 wireUXDossier(p);
 wireTypography(p);
 wireRevamp(p);
 window.scrollTo({top:0,behavior:'instant'});
}
function route(){
 const hash=location.hash.slice(1)||'home';
 if(hash.startsWith('project/')){
  const slug=hash.slice(8),canonical=projectAliases[slug]||slug;
  if(canonical!==slug)history.replaceState(null,'','#project/'+canonical);
  const p=projects.find(x=>x.slug===canonical);
  if(p){showCase(p);return}
 }
 if(!isHome)home();
 if(hash==='contact-sent'){document.getElementById('contact').scrollIntoView({block:'start'});return;}
 const target=document.getElementById(hash==='lab'?'work':['home','work','about','positioning','disciplines','tools','process','experience','contact'].includes(hash)?hash:'home');
 if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));
}
root.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(b){filter=b.dataset.filter;updateGrid()}});
window.addEventListener('hashchange',route);route();
