'use strict';
const projects=window.PORTFOLIO_PROJECTS||[],profile=window.PORTFOLIO_PROFILE||{};
const root=document.querySelector('main');
let storyObserver=null;
let showcaseObserver=null, showcasePaused=false;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(p,file='cover.webp')=>'assets/projects/'+encodeURIComponent(p.slug)+'/'+file;
const dots='<div class="bar" aria-hidden="true"><i></i><i></i><i></i></div>';
const hasRedesign=p=>Boolean(window.PORTFOLIO_REVAMPS[p.slug]);
const previewFile=p=>hasRedesign(p)?'redesign-cover.jpg':'cover.webp';
// Homepage-only crop windows: source pixels from the visible hero, not the next section.
const heroPreviewCrops=Object.freeze({
 'workcorp-nicaragua':[1800,1010],
 'loud-looks-studio':[1800,1041],
 'barry-helm':[1800,961],
 'territory-fence':[1800,1070],
 '3d-kingdom-services':[1800,1029],
 'ceramic-enthusiasts':[1800,1138],
 'aaa-tree-service':[1348,694],
 'table4one':[1348,809],
 'maryland-dtf':[1348,764],
 'sadint':[1348,860]
});
const heroPreviewImage=(p,file,alt,lazy=true)=>{
 const redesign=file==='redesign-cover.jpg',sourceWidth=redesign?1348:1800,sourceHeight=redesign?870:1170;
 const [cropWidth,cropHeight]=heroPreviewCrops[p.slug]||[sourceWidth,sourceHeight];
 return '<span class="hero-preview-crop" style="--preview-ratio:'+cropWidth+'/'+cropHeight+'"><img src="'+img(p,file)+'" alt="'+esc(alt)+'" width="'+sourceWidth+'" height="'+sourceHeight+'"'+(lazy?' loading="lazy" decoding="async"':'')+'></span>';
};
const browser=p=>hasRedesign(p)?'<div class="redesign-thumbnail">'+heroPreviewImage(p,previewFile(p),p.name+' new redesign hero')+'</div>':p.kind==='creative'?'<div class="artwork-preview"><img src="'+img(p)+'" alt="'+esc(p.name)+' design excerpt" width="'+(p.designViews?1920:3845)+'" height="'+(p.designViews?1072:2145)+'" loading="lazy"></div>':'<div class="browser">'+dots+heroPreviewImage(p,'cover.webp',p.name+' website hero')+'</div>';
const mock=(p,cl)=>'<a href="#project/'+encodeURIComponent(p.slug)+'" class="mock '+cl+'" aria-label="View '+esc(p.name)+' case study">'+dots+heroPreviewImage(p,'cover.webp',p.name+' website hero',false)+'</a>';
const card=p=>'<article class="project-card"><a href="#project/'+encodeURIComponent(p.slug)+'"><div class="project-visual" style="--accent:'+esc(p.color)+'">'+browser(p)+'</div><div class="card-meta"><div><h3>'+esc(p.name)+'</h3><span>'+esc(p.tag)+' · '+esc(p.type)+'</span>'+(window.PORTFOLIO_REVAMPS[p.slug]?'<span class="redesign-card-label">Independent redesign preview</span>':'')+technologySummary(p)+'</div><span class="arrow" aria-hidden="true">↗</span></div></a></article>';
let isHome=false,filter='Corporate';
const clientProjects=projects;
const projectAliases={'detailing-lab':'3d-kingdom-services','tree-care-lab':'aaa-tree-service'};
const categories=[...new Set(clientProjects.map(p=>p.category))];
const chips=items=>'<div class="skill-chips">'+items.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>';
function disciplineSection(){
 return '<section id="disciplines" class="shell section disciplines"><div class="section-head"><div><div class="kicker">Creative & technical capabilities</div><h2>More than<br>web design.</h2></div><p>Design the experience, engineer the solution, and connect it to a meaningful business goal.</p></div><div class="discipline-grid">'+profile.disciplines.map(d=>'<article class="discipline-card '+esc(d.kind)+'"><h3>'+esc(d.name)+'</h3><p>'+esc(d.description)+'</p>'+chips(d.tools)+'</article>').join('')+'<article class="motion-lab"><div class="motion-copy"><span class="kicker">Interactive motion study</span><h3>Make ideas move.</h3><p>CSS perspective, layered geometry and controlled motion.</p><button type="button" class="motion-toggle filter" aria-pressed="false">Pause motion</button></div><div class="motion-stage" aria-hidden="true"><div class="motion-orbit orbit-a"></div><div class="motion-orbit orbit-b"></div><div class="motion-cube"><div class="face front"><img src="assets/brand/nexotrazo-mark.svg" alt="" width="42" height="35"></div><div class="face back"></div><div class="face right"></div><div class="face left"></div><div class="face top"></div><div class="face bottom"></div></div><div class="motion-shadow"></div></div></article></div></section>';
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
function wireHeroShowcase(){
 const art=root.querySelector('.hero-art'),toggle=art?.querySelector('.showcase-motion-toggle');
 if(!art||!toggle)return;
 showcaseObserver?.disconnect();
 const sync=()=>{
  art.classList.toggle('is-paused',showcasePaused);
  toggle.setAttribute('aria-pressed',String(showcasePaused));
  const label=showcasePaused?'Play showcase motion':'Pause showcase motion';
  toggle.setAttribute('aria-label',label);toggle.title=label;
  if(showcasePaused)resetTilt();
 };
 const resetTilt=()=>{
  art.style.removeProperty('--showcase-tilt-x');
  art.style.removeProperty('--showcase-tilt-y');
 };
 toggle.addEventListener('click',()=>{showcasePaused=!showcasePaused;sync();});
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 art.addEventListener('pointermove',e=>{
  if(showcasePaused||motion.matches||e.pointerType!=='mouse')return;
  const rect=art.getBoundingClientRect();
  const x=(e.clientX-rect.left)/rect.width-.5,y=(e.clientY-rect.top)/rect.height-.5;
  art.style.setProperty('--showcase-tilt-x',(-y*7).toFixed(2)+'deg');
  art.style.setProperty('--showcase-tilt-y',(x*7).toFixed(2)+'deg');
 });
 art.addEventListener('pointerleave',resetTilt);
 if('IntersectionObserver' in window){
  showcaseObserver=new IntersectionObserver(([entry])=>art.classList.toggle('is-offscreen',!entry.isIntersecting),{threshold:0});
  showcaseObserver.observe(art);
 }
 sync();
}
function home(){
 storyObserver?.disconnect();storyObserver=null;
 const top=projects.filter(p=>p.featured).slice(0,3);
 root.innerHTML='<section id="home" class="shell hero reveal"><div class="hero-copy"><div class="kicker">'+esc(profile.name)+' / '+esc(profile.location)+'</div><h1><span>Design with purpose.</span> <em>Build with care.</em></h1><p class="hero-role">'+esc(profile.title)+'</p><p class="hero-focus">'+esc(profile.focusLine)+'</p><p>'+esc(profile.description)+'</p><div class="hero-actions"><a href="#work" class="pill">Explore selected work <span aria-hidden="true">↘</span></a><a class="text-link" href="'+esc(profile.resume)+'" download>Download résumé ↓</a></div></div><div class="hero-art" aria-label="Featured website projects"><span class="stack-label">Selected digital experiences</span><button type="button" class="showcase-motion-toggle" aria-label="Pause showcase motion" aria-pressed="false" title="Pause showcase motion"><span class="motion-indicator" aria-hidden="true"></span></button><div class="orbit"></div><div class="orbit second"></div><div class="hero-stack">'+top.map((p,i)=>mock(p,['one','two','three'][i])).join('')+'</div><span class="stack-foot">Explore a project ↗</span></div></section>'
 +'<section id="work" class="shell section"><div class="section-head"><div><div class="kicker">Selected work</div><h2>Built for real<br>businesses.</h2></div><p>Selected web experiences, visual identity projects and creative design across multiple industries.</p></div><div class="filters" role="group" aria-label="Filter projects">'+categories.map(c=>'<button type="button" class="filter" data-filter="'+esc(c)+'" aria-pressed="'+String(c===filter)+'">'+esc(c)+'</button>').join('')+'</div><p class="filter-status" id="filter-status" aria-live="polite"></p><div class="project-grid" aria-live="polite"></div>'+'</section>'
 +'<section id="about" class="shell section"><div class="section-head"><div><div class="kicker">About</div><h2>Design meets<br>problem-solving.</h2></div></div><div class="about-grid"><div class="about-display '+(profile.portrait?'has-portrait':'')+'">'+(profile.portrait?'<img src="'+esc(profile.portrait)+'" alt="'+esc(profile.name)+'" loading="lazy">':'')+'<div><strong>'+esc(profile.name)+'</strong><p>'+esc(profile.title)+'</p></div></div><div class="about-copy"><h3>'+esc(profile.about.heading)+'</h3>'+profile.about.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')+'<a class="text-link" href="#disciplines">Explore my capabilities ↘</a></div></div></section>'
 +positioningSection()+disciplineSection()+toolkitSection()+processSection()+experienceSection()
 +contactSection();
 updateGrid();wireContact();wirePositioning();wireHeroShowcase();isHome=true;document.title=profile.name+' | Nexotrazo — '+profile.title;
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
   const stage=nav.closest('.preview-scroll'); if(stage)stage.scrollTop=0; else nav.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
 });
}
function originalExperience(p){
 if(p.designViews)return creativeDesignExperience(p);
 if(p.originalArchive){
   const captures=p.showcase||[], label=p.baseline?'delivered website redesign':'original website design';
   return '<section class="website-experience" aria-label="'+esc(p.name)+' '+label+'"><div class="website-presentation creative-canvas">'+captures.map((item,i)=>'<img class="website-capture" src="'+img(p,item.file)+'" alt="'+esc(i===0?p.name+' '+label+' and hero':p.name+' — continuation of the '+label)+'" width="'+item.width+'" height="'+item.height+'" loading="'+(i===0?'eager':'lazy')+'" decoding="async">').join('')+'</div><p class="case-note">'+(p.baseline?'Client website redesign, preserved as a full-page visual capture.':'Original website design, preserved as a full-page visual capture.')+' No external navigation or client submissions.</p></section>';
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
 return '<dl class="case-facts"><div><dt>My contribution'+(hasRedesign(p)?' to earlier project':'')+'</dt><dd>'+esc(d.role)+'</dd></div><div><dt>Project scope</dt><dd>'+esc(d.scope)+'</dd></div>'+(p.year?'<div><dt>Year</dt><dd>'+esc(p.year)+'</dd></div>':'')+'<div><dt>Industry</dt><dd>'+esc(p.type)+'</dd></div></dl>';
}
function casePreview(p){
 const redesign=hasRedesign(p),client=Boolean(p.baseline);
 const versionSwitch=client?'<div class="case-version-switch" role="group" aria-label="Compare original and redesigned website"><button type="button" data-preview-version="delivered" aria-pressed="true">My redesign</button><button type="button" data-preview-version="baseline" aria-pressed="false">Original website</button></div>':redesign?'<div class="case-version-switch" role="group" aria-label="Choose project design"><button type="button" data-preview-version="redesign" aria-pressed="true">New redesign</button><button type="button" data-preview-version="original" aria-pressed="false">Earlier design</button></div>':'';
 return '<section class="case-preview" id="project-preview" aria-label="'+esc(p.name)+' design preview"><div class="case-preview-head"><div><h2>Design preview</h2><p>'+(client?'Client website redesign · before & after':redesign?'Independent redesign concept · earlier design also available':p.kind==='creative'?'Original design presentation':'Original website capture')+'</p></div>'+versionSwitch+'</div><div class="preview-frame"><div class="preview-toolbar"><span>'+esc(p.name)+'</span><button type="button" class="preview-toggle" id="preview-toggle" aria-expanded="false" aria-controls="preview-content">Explore complete '+(p.kind==='creative'&&!redesign?'design':'website')+'</button></div><div id="preview-cover" class="preview-cover"><img src="'+img(p,previewFile(p))+'" alt="'+esc(p.name)+' '+(client?'delivered redesign':redesign?'redesign concept':'original design')+' preview" width="'+(redesign?'1348':'1800')+'" height="'+(redesign?'870':'1170')+'"></div><div id="preview-content" hidden></div></div><div class="preview-caption"><span id="preview-note">'+(client?'My delivered redesign, preserved as a visual capture.':redesign?'A portfolio-led proposal; not a live or commissioned client website.':'Preserved original design. External client navigation and submissions are disabled.')+'</span>'+(redesign?'<a class="text-link" id="open-concept" href="concepts/'+encodeURIComponent(p.slug)+'.html">View full redesign</a>':'')+'</div></section>';
}
function baselineExperience(p){
 const b=p.baseline;
 return '<section class="website-experience" aria-label="'+esc(p.name)+' original website reference"><div class="website-presentation creative-canvas"><img class="website-capture" src="'+img(p,b.full)+'" alt="'+esc(p.name)+' original homepage before my redesign" width="'+b.width+'" height="'+b.height+'" decoding="async"></div><p class="case-note">Original client homepage — reference from '+esc(b.source)+', captured '+esc(b.captured)+'. Not my design.</p></section>';
}
function wireCasePreview(p){
 const panel=root.querySelector('#preview-content'),cover=root.querySelector('#preview-cover'),toggle=root.querySelector('#preview-toggle'),note=root.querySelector('#preview-note');
 if(!panel)return;
 let version=p.baseline?'delivered':hasRedesign(p)?'redesign':'original',expanded=false;
 const openLabel=()=> 'Explore complete '+(p.kind==='creative'&&version==='original'?'design':'website');
 const paint=()=>{
  const concept=version==='redesign',baseline=version==='baseline',delivered=version==='delivered';
  cover.hidden=expanded;
  panel.hidden=!expanded;
  toggle.setAttribute('aria-expanded',String(expanded));
  toggle.textContent=expanded?'Close preview':openLabel();
  const coverImage=cover.querySelector('img');
  coverImage.src=img(p,baseline?p.baseline.cover:concept?'redesign-cover.jpg':'cover.webp');
  coverImage.alt=p.name+' '+(baseline?'original website reference':delivered?'delivered redesign':concept?'redesign concept':'original design')+' preview';
  coverImage.width=baseline?p.baseline.coverWidth:concept?1348:1800;
  coverImage.height=baseline?p.baseline.coverHeight:concept?870:1170;
  note.textContent=baseline?'Original client website — '+p.baseline.source+' · captured '+p.baseline.captured+'. Not my design.':delivered?'My delivered redesign, preserved as a visual capture.':concept?'A portfolio-led proposal; not a live or commissioned client website.':'Preserved original design. External client navigation and submissions are disabled.';
  const conceptLink=root.querySelector('#open-concept');if(conceptLink)conceptLink.hidden=!concept;
  if(!expanded){panel.innerHTML='';return;}
  if(concept){
   panel.innerHTML='<iframe class="case-concept-frame" title="'+esc(p.name)+' — complete independent redesign concept" src="concepts/'+encodeURIComponent(p.slug)+'.html?embed=1" allow="fullscreen"></iframe>';
  }else{
   panel.innerHTML='<div class="preview-scroll" tabindex="0" role="region" aria-label="Scroll through the '+(baseline?'original website reference':delivered?'delivered redesign':'original design')+'">'+(baseline?baselineExperience(p):originalExperience(p))+'</div>';
   wireCreativeDesign(p);
  }
 };
 toggle.addEventListener('click',()=>{expanded=!expanded;paint();if(!expanded)toggle.focus();});
 root.querySelectorAll('[data-preview-version]').forEach(b=>b.addEventListener('click',()=>{
  if(version===b.dataset.previewVersion)return;
  version=b.dataset.previewVersion;
  root.querySelectorAll('[data-preview-version]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  paint();
 }));
}
const disclosure=(title,subtitle,content,id='')=>content?'<details class="case-disclosure"'+(id?' id="'+esc(id)+'"':'')+'><summary><span><strong>'+esc(title)+'</strong><small>'+esc(subtitle)+'</small></span><i class="disclosure-icon" aria-hidden="true"></i></summary><div class="disclosure-body">'+content+'</div></details>':'';
function storyTimeline(p){
 const d=p.caseStudy;
 const phases=p.kind==='creative'?['Brief','Design','Review','Design handoff']:['Brief','Design & implementation','Review & refinement','Delivery'];
 const body=[d.challenge,d.approach,d.validation,d.outcome];
 return '<section class="project-journey" aria-label="Project journey"><h3>Project journey</h3><ol class="story-timeline">'+phases.map((phase,i)=>'<li class="story-step"><div class="story-phase"><span>'+esc(phase)+'</span></div><div class="story-content"><h4>'+esc(d.timelineTitles?.[i]||phase)+'</h4><p>'+esc(body[i])+'</p></div></li>').join('')+'</ol></section>';
}
function earlierDetails(p){
 const d=p.caseStudy;
 const decisions=p.decisions.map(v=>'<div class="decision">'+esc(v)+'</div>').join('');
 return storyTimeline(p)+'<div class="case-details study-decisions"><h2>Key design decisions</h2><div class="decisions">'+decisions+'</div></div>'+(d.engagement?'<aside class="engagement-note"><h3>Working within the original scope</h3><p>'+esc(d.engagement)+'</p></aside>':'')+'<div class="study-grid study-future"><article class="study-part"><h3>What I would improve next</h3><p>'+esc(d.next)+'</p></article><article class="study-part"><h3>Focus & capabilities</h3>'+chips(d.tools)+'</article></div>';
}
function baselineRationale(p){
 return '<div class="baseline-comparison">'+p.baseline.comparison.map(item=>'<article class="baseline-comparison-item"><h3>'+esc(item.topic)+'</h3><div><div><strong>Before</strong><p>'+esc(item.before)+'</p></div><div><strong>After</strong><p>'+esc(item.after)+'</p></div></div></article>').join('')+'</div><p class="case-note">Design rationale based on the original client homepage and my delivered redesign. The comparisons describe design changes, not measured performance gains.</p>';
}
function caseStudy(p){
 const d=p.caseStudy,redesign=hasRedesign(p),r=window.PORTFOLIO_REVAMPS[p.slug];
 const overview=redesign?
 '<div class="case-overview"><article><h3>The challenge</h3><p>'+esc(d.challenge)+'</p></article><article><h3>The redesign approach</h3><p>'+esc(r.strategy)+'</p></article><article><h3>Intended outcomes</h3><ul>'+r.measures.slice(0,3).map(m=>'<li>'+esc(m)+'</li>').join('')+'</ul><p class="case-hypothesis">Proposed success criteria, not measured results.</p></article></div>'
 :'<div class="case-overview"><article><h3>The challenge</h3><p>'+esc(d.challenge)+'</p></article><article><h3>My approach</h3><p>'+esc(d.approach)+'</p></article><article><h3>The outcome</h3><p>'+esc(d.outcome)+'</p></article></div>';
 return '<section id="case-study" class="case-story refined-story" aria-label="Case study"><div class="case-story-head"><div><span class="kicker">'+(p.baseline?'Client website redesign':redesign?'Independent redesign concept':'Case study')+'</span><h2>'+esc(redesign?r.title:(d.storyTitle||'From challenge to delivery.'))+'</h2></div></div>'+overview+'<div class="case-attribution"><h3>My role & attribution</h3><p>'+esc(p.roleNote)+'</p></div><h2 class="case-depth-title">Explore the design process</h2><div class="case-disclosures">'+
 (p.baseline?disclosure('Before & after design rationale','Original website audit and redesign responses',baselineRationale(p),'client-redesign-audit'):'')+
 (redesign?disclosure('Redesign strategy & audit','Problems identified, design responses and validation criteria',revampStudy(p,{includePreview:false}),'redesign-audit'):'')+
 disclosure('UX strategy & audience','Personas and proposed user journeys',uxDossier(p,'people'))+
 disclosure('Wireframes & design process','Retrospective sketches and annotated decisions',wireframeStudy(p))+
 disclosure('Design system','Color palette, typography and responsive type scales',uxDossier(p,'color')+typographyStudy(p))+
 disclosure('Technology & implementation','Tools and technical choices for the '+(redesign?'earlier project':'project'),projectTechnologies(p))+
 disclosure(redesign?'Earlier project case study':'Project timeline & design decisions',redesign?'Original contribution, delivery and improvement opportunities':'Brief, review, delivery and next steps',earlierDetails(p))+
 '</div></section>';
}
function wireStory(){
 storyObserver?.disconnect();storyObserver=null;
 if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 storyObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('story-in-view');storyObserver?.unobserve(entry.target)}}},{threshold:0.18});
 root.querySelectorAll('.story-step').forEach(el=>storyObserver.observe(el));
}
function showCase(p){
 showcaseObserver?.disconnect();showcaseObserver=null;
 isHome=false;
 // Reset inherited gallery/history scroll position before replacing the page.
 window.scrollTo({top:0,left:0,behavior:'instant'});
 const index=projects.indexOf(p),next=projects[(index+1)%projects.length];
 root.innerHTML='<article class="shell case reveal refined-case"><a class="back" href="#work">All projects</a><div class="case-head"><div><div class="kicker">'+esc(p.type)+'</div><h1>'+esc(p.name)+'</h1></div><h2>'+esc(p.headline)+'</h2></div>'+caseSummary(p)+casePreview(p)+caseStudy(p)+'<a class="next-project" href="#project/'+encodeURIComponent(next.slug)+'"><div><span class="kicker">Next project</span><strong>'+esc(next.name)+'</strong></div><span class="arrow" aria-hidden="true">↗</span></a></article>';
 document.title=p.name+' — '+profile.name+' | Nexotrazo';
 wireCasePreview(p);wireStory();wireWireframe(p);wireUXDossier(p);wireTypography(p);wireRevamp(p);
 // Move keyboard focus to the new project without bringing a lower element into view.
 const casePage=root.firstElementChild,heading=casePage?.querySelector('h1');
 if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
 window.scrollTo({top:0,left:0,behavior:'instant'});
 // Guard against layout/fragment restoration during the first render.
 requestAnimationFrame(()=>{if(root.firstElementChild===casePage)window.scrollTo({top:0,left:0,behavior:'instant'});});
}
function route(){
 const requested=location.hash.slice(1)||'home';
 const hash=({capabilities:'disciplines',lab:'disciplines'})[requested]||requested;
 if(hash.startsWith('project/')){
  const slug=hash.slice(8),canonical=projectAliases[slug]||slug;
  if(canonical!==slug)history.replaceState(null,'','#project/'+canonical);
  const p=projects.find(x=>x.slug===canonical);
  if(p){showCase(p);return}
 }
 if(!isHome)home();
 if(hash==='contact-sent'){document.getElementById('contact').scrollIntoView({block:'start'});return;}
 if(hash==='home'){window.scrollTo({top:0,left:0,behavior:'instant'});requestAnimationFrame(()=>{if(isHome&&(!location.hash||location.hash==='#home'))window.scrollTo({top:0,left:0,behavior:'instant'});});return;}
 const target=document.getElementById(hash==='lab'?'work':['home','work','about','positioning','disciplines','tools','process','experience','contact'].includes(hash)?hash:'home');
 if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));
}
root.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(b){filter=b.dataset.filter;updateGrid()}});
document.querySelector('.skip')?.addEventListener('click',e=>{e.preventDefault();root.focus();root.scrollIntoView({block:'start'});});
if('scrollRestoration' in history)history.scrollRestoration='manual';
const heroHeader=document.querySelector('.header');
if(heroHeader){
 const syncHeaderHeight=()=>document.documentElement.style.setProperty('--hero-header-height',heroHeader.getBoundingClientRect().height+'px');
 syncHeaderHeight();
 if('ResizeObserver' in window)new ResizeObserver(syncHeaderHeight).observe(heroHeader);
}
// Refreshing the homepage always returns to its hero. Preserve direct project URLs,
 // normal anchor navigation, and the back-to-gallery link.
const isReload=performance.getEntriesByType('navigation')[0]?.type==='reload';
if(isReload&&!location.hash.startsWith('#project/')&&location.hash!=='#contact-sent'){
 history.replaceState(history.state,'',location.pathname+location.search+'#home');
}
window.addEventListener('hashchange',route);route();
window.nexotrazoIntroReady?.();
