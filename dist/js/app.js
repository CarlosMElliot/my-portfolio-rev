'use strict';
const projects=window.PORTFOLIO_PROJECTS||[],profile=window.PORTFOLIO_PROFILE||{};
const root=document.querySelector('main');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(p,file='cover.webp')=>'assets/projects/'+encodeURIComponent(p.slug)+'/'+file;
const demoUrl=(p,embed=false)=>p.originalArchive?'originals/'+encodeURIComponent(p.slug)+'/index.html':'demos/index.html?project='+encodeURIComponent(p.slug)+(embed?'&embed=1':'');
const dots='<div class="bar" aria-hidden="true"><i></i><i></i><i></i></div>';
const browser=p=>p.kind==='creative'?'<div class="artwork-preview"><img src="'+img(p)+'" alt="'+esc(p.name)+' design excerpt" width="3845" height="2145" loading="lazy"></div>':'<div class="browser">'+dots+'<img src="'+img(p)+'" alt="'+esc(p.name)+' website preview" width="1800" height="1170" loading="lazy"></div>';
const mock=(p,cl)=>'<a href="#project/'+encodeURIComponent(p.slug)+'" class="mock '+cl+'" aria-label="View '+esc(p.name)+' case study">'+dots+'<img src="'+img(p)+'" width="1800" height="1170" alt="'+esc(p.name)+' website"></a>';
const card=p=>'<article class="project-card"><a href="#project/'+encodeURIComponent(p.slug)+'"><div class="project-visual" style="--accent:'+esc(p.color)+'">'+browser(p)+'</div><div class="card-meta"><div><h3>'+esc(p.name)+'</h3><span>'+esc(p.tag)+' · '+esc(p.type)+'</span></div><span class="arrow" aria-hidden="true">↗</span></div></a></article>';
let isHome=false,filter=null;
const clientProjects=projects;
const projectAliases={'detailing-lab':'3d-kingdom-services','tree-care-lab':'aaa-tree-service'};
const categories=[...new Set(clientProjects.map(p=>p.category))];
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

function filtered(){return clientProjects.filter(p=>!filter||p.category===filter)}
function updateGrid(){
 const grid=document.querySelector('.project-grid');
 if(!grid)return;
 grid.innerHTML=filtered().map(card).join('')||'<p>No projects match this filter.</p>';
 document.querySelectorAll('.filter[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
 const status=document.querySelector('#filter-status');if(status)status.textContent=filter?filtered().length+' '+(filtered().length===1?'project':'projects')+' · '+filter:clientProjects.length+' projects';
}
function relayEndpoint(){const url=String(profile.contactRelayUrl||'');return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url)?url:'';}
function contactSection(){
 const endpoint=relayEndpoint(),ready=!!endpoint;
 return '<section id="contact" class="shell section"><div class="contact-panel contact-with-form"><div class="contact-intro"><h2>Let’s build<br>something.</h2><p>Have a project, a position or a problem to solve? I’d love to hear from you.</p><a class="contact-email" href="mailto:'+esc(profile.email)+'">'+esc(profile.email)+'</a><div class="contact-socials"><a href="'+esc(profile.linkedin)+'" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="'+esc(profile.github)+'" target="_blank" rel="noopener noreferrer">GitHub</a><a href="'+esc(profile.resume)+'" download>Résumé</a></div></div><form id="contact-form" class="contact-form" action="'+esc(endpoint)+'" method="POST" target="_blank"><div class="hp-field" aria-hidden="true"><label>Leave blank<input name="_honey" tabindex="-1" autocomplete="off"></label></div><label>Your name<input name="name" placeholder="Full name" required maxlength="100" autocomplete="name"></label><div class="form-line"><label>Email address<input name="email" type="email" placeholder="portfolio@example.invalid" maxlength="200" autocomplete="email"></label><label>Phone number<input name="phone" type="tel" placeholder="+1 234 567 890" maxlength="40" autocomplete="tel"></label></div><p class="contact-hint">Enter at least one contact method.</p><label>Your message<textarea name="message" placeholder="Tell me about your idea or opportunity…" required maxlength="1500" rows="5"></textarea></label><div class="contact-form-actions"><button class="pill" type="submit" '+(ready?'':'disabled aria-disabled="true"')+'>Send message</button><button type="button" id="copy-email" class="contact-copy">Copy email address</button></div><p class="contact-hint">'+(ready?'Your message is sent directly through Carlos’s Google mail relay. A delivery result opens in a new tab.':'Direct form delivery is temporarily unavailable. Please use the email address or copy it to contact Carlos.')+'</p><div id="contact-status" class="contact-status" role="status"></div></form></div></section>';
}
function wireContact(){
 const form=document.getElementById('contact-form'),status=document.getElementById('contact-status'),copy=document.getElementById('copy-email');
 const email=form.elements.email,phone=form.elements.phone;
 function validateContact(){const missing=!email.value.trim()&&!phone.value.trim();email.setCustomValidity(missing?'Enter your email address or a phone number.':'');return !missing;}
 email.addEventListener('input',()=>{email.setCustomValidity('')});phone.addEventListener('input',()=>{email.setCustomValidity('')});
 form.addEventListener('submit',e=>{if(!relayEndpoint()){e.preventDefault();status.textContent='Direct form delivery is not connected yet. Please email Carlos directly.';return;}if(!validateContact()){e.preventDefault();email.reportValidity();return;}status.textContent='Opening the delivery result…';});
 copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(profile.email);status.textContent='Email address copied.'}catch{status.textContent='Copy this email address manually: '+profile.email}});
}
function home(){
 disposeWebsite?.();disposeWebsite=null;
 const top=projects.filter(p=>p.featured).slice(0,3);
 root.innerHTML='<section id="home" class="shell hero reveal"><div><div class="kicker">'+esc(profile.name)+' / '+esc(profile.location)+'</div><h1>Design with purpose.<br><em>Build with care.</em></h1><p class="hero-role">'+esc(profile.title)+'</p><p>'+esc(profile.description)+'</p><div class="hero-actions"><a href="#work" class="pill">Explore selected work <span aria-hidden="true">↘</span></a><a class="text-link" href="'+esc(profile.resume)+'" download>Download résumé ↓</a></div></div><div class="hero-art" aria-label="Featured website projects"><span class="stack-label">Selected digital experiences</span><div class="orbit"></div><div class="orbit second"></div>'+top.map((p,i)=>mock(p,['one','two','three'][i])).join('')+'<span class="stack-foot">Explore a project ↗</span></div></section>'
 +'<section id="work" class="shell section"><div class="section-head"><div><div class="kicker">Selected work</div><h2>Built for real<br>businesses.</h2></div><p>Selected web experiences, visual identity projects and creative design across multiple industries.</p></div><div class="filters" role="group" aria-label="Filter projects">'+categories.map(c=>'<button type="button" class="filter" data-filter="'+esc(c)+'" aria-pressed="'+String(c===filter)+'">'+esc(c)+'</button>').join('')+'</div><p class="filter-status" id="filter-status" aria-live="polite"></p><div class="project-grid" aria-live="polite"></div></section>'
 +'<section id="about" class="shell section"><div class="section-head"><div><div class="kicker">About</div><h2>Design meets<br>problem-solving.</h2></div></div><div class="about-grid"><div class="about-display '+(profile.portrait?'has-portrait':'')+'">'+(profile.portrait?'<img src="'+esc(profile.portrait)+'" alt="'+esc(profile.name)+'" loading="lazy">':'')+'<div><strong>'+esc(profile.name)+'</strong><p>'+esc(profile.title)+'</p></div></div><div class="about-copy"><h3>'+esc(profile.about.heading)+'</h3>'+profile.about.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')+'<a class="text-link" href="#disciplines">Explore my capabilities ↘</a></div></div></section>'
 +disciplineSection()+processSection()+experienceSection()
 +contactSection();
 updateGrid();wireContact();isHome=true;document.title=profile.name+' — Web Design, Full-Stack Development & AI';
 const motion=root.querySelector('.motion-lab'),button=root.querySelector('.motion-toggle');
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){motion.classList.add('paused');button.textContent='Motion disabled';button.disabled=true;}
 button.addEventListener('click',()=>{const paused=motion.classList.toggle('paused');button.setAttribute('aria-pressed',String(paused));button.textContent=paused?'Play motion':'Pause motion';});
}
function interactiveExperience(p){
 if(p.originalArchive){
   const captures=p.showcase||[];
   return '<section class="website-experience" aria-label="'+esc(p.name)+' original website design"><div class="website-presentation creative-canvas">'+captures.map((item,i)=>'<img class="website-capture" src="'+img(p,item.file)+'" alt="'+esc(i===0?p.name+' original website and hero design':p.name+' — continuation of the original website')+'" width="'+item.width+'" height="'+item.height+'" loading="'+(i===0?'eager':'lazy')+'" decoding="async">').join('')+'</div><div class="website-interactive" hidden></div><p class="case-note">Original website design, presented from the captured design. The local interactive layout is available without navigating to an external site.</p></section>';
 }
 if(p.kind==='creative'){
   return '<section class="creative-experience" aria-label="Full original portfolio redesign"><div class="creative-canvas">'+p.gallery.map((item,i)=>'<img class="creative-spread" src="'+img(p,item.file)+'" alt="'+esc(item.alt)+'" width="3845" height="'+(i===0?2145:2160)+'" loading="'+(i<2?'eager':'lazy')+'" decoding="async">').join('')+'</div><p class="case-note">Original freelance portfolio redesign. María’s artwork is shown in context; private contact details are withheld.</p></section>';
 }
 return '';
}
// Use one main-page scrollbar. Preserve the original desktop proportions and
// live local HTML, instead of reducing the website to a compressed screenshot.
let disposeWebsite=null;
function mountWebsite(){
 const stage=root.querySelector('.website-canvas'),frame=root.querySelector('.website-embed');
 if(!stage||!frame)return;
 const desktopWidth=1440,desktopHeight=900;
 let doc=null,observer=null,scheduled=0,disposed=false,scale=1,fullHeight=desktopHeight;
 function layout(){
   if(disposed||!stage.isConnected)return;
   scale=Math.min(1,stage.clientWidth/desktopWidth);
   frame.style.width=desktopWidth+'px';
   frame.style.height=fullHeight+'px';
   frame.style.transform='scale('+scale+')';
   stage.style.height=Math.ceil(fullHeight*scale)+'px';
 }
 function freezeViewport(){
   // Full-page iframes would otherwise inflate original 100vh hero screens.
   // Keep their original 900px viewport geometry while allowing outer scrolling.
   function freezeStyle(style){
     if(!style)return;
     for(const name of [...style]){
       const val=style.getPropertyValue(name);
       if(/-?[\d.]+(?:dvh|svh|lvh|vh)\b/i.test(val)){
         style.setProperty(name,val.replace(/(-?[\d.]+)(?:dvh|svh|lvh|vh)\b/gi,(_,v)=>Number(v)*desktopHeight/100+'px'),style.getPropertyPriority(name));
       }
     }
   }
   function walk(rules){for(const rule of rules){if(rule.style)freezeStyle(rule.style);if(rule.cssRules)walk(rule.cssRules);}}
   for(const sheet of doc.styleSheets){try{walk(sheet.cssRules)}catch{}}
   for(const el of doc.querySelectorAll('[style]'))freezeStyle(el.style);
   const style=doc.createElement('style');
   style.textContent='html,body{overflow:hidden!important;min-height:0!important;height:auto!important}';
   doc.head.appendChild(style);
 }
 function measure(){
   if(disposed||!doc||!stage.isConnected)return;
   const body=doc.body,el=doc.documentElement;
   // With root minimum heights neutralized, measure the actual inner content.
   const height=Math.max(desktopHeight,body.scrollHeight,el.scrollHeight,Math.ceil(body.getBoundingClientRect().bottom));
   if(Number.isFinite(height)&&height<38000){
     fullHeight=height;
     layout();
     stage.classList.add('is-ready');
   }
 }
 function queueMeasure(){if(disposed)return;cancelAnimationFrame(scheduled);scheduled=requestAnimationFrame(measure);}
 function ready(){
   if(disposed||!stage.isConnected)return;
   try{
     doc=frame.contentDocument;
     if(!doc||doc.readyState==='loading'||!doc.body)return;
     freezeViewport();
     doc.querySelectorAll('img[loading=lazy]').forEach(el=>el.loading='eager');
     // Keep anchor navigation functional in the parent scrolling document.
     doc.addEventListener('click',e=>{
       const a=e.target.closest?.('a[href^="#"]');if(!a)return;
       const fragment=a.getAttribute('href').slice(1);
       let dest;try{dest=doc.getElementById(decodeURIComponent(fragment));}catch{}
       if(!fragment||!dest)return;
       e.preventDefault();
       const top=window.scrollY+stage.getBoundingClientRect().top+dest.getBoundingClientRect().top*scale-92;
       window.scrollTo({top:Math.max(0,top),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
     });
     // Wheel and section navigation continue to operate on the containing case study.
     doc.addEventListener('wheel',e=>{
       if(e.ctrlKey||!e.deltaY)return;
       if(e.target.closest?.('textarea,select'))return;
       e.preventDefault();
       const delta=e.deltaMode===1?e.deltaY*16:e.deltaMode===2?e.deltaY*window.innerHeight:e.deltaY;
       window.scrollBy({top:delta,behavior:'instant'});
     },{passive:false});
     doc.addEventListener('load',queueMeasure,true);
     if(doc.fonts)doc.fonts.ready.then(queueMeasure);
     observer=new ResizeObserver(queueMeasure);observer.observe(doc.body);
     measure();
   }catch(e){stage.classList.add('is-unavailable');}
 }
 layout();
 frame.addEventListener('load',ready,{once:true});
 if(frame.contentDocument?.readyState==='complete'&&frame.contentDocument?.body?.children.length)ready();
 const stageObserver=new ResizeObserver(layout);stageObserver.observe(stage);
 disposeWebsite=()=>{disposed=true;cancelAnimationFrame(scheduled);stageObserver.disconnect();observer?.disconnect();};
}
function wireWebsiteMode(p){
 const btn=root.querySelector('#interact-site'),holder=root.querySelector('.website-interactive'),visual=root.querySelector('.website-presentation');
 if(!btn||!holder||!visual)return;
 btn.addEventListener('click',()=>{
   const isInteractive=btn.getAttribute('aria-pressed')==='true';
   if(isInteractive){
     disposeWebsite?.();disposeWebsite=null;
     holder.replaceChildren();holder.hidden=true;visual.hidden=false;
   }else{
     visual.hidden=true;holder.hidden=false;
     holder.innerHTML='<div class="website-canvas"><img class="website-loading" src="'+img(p)+'" width="1800" height="1170" alt="'+esc(p.name)+' original website"><iframe class="website-embed" title="'+esc(p.name)+' local interactive website" src="'+demoUrl(p,true)+'" sandbox="allow-same-origin" loading="eager" referrerpolicy="no-referrer" scrolling="no"></iframe></div>';
     mountWebsite();
   }
   btn.setAttribute('aria-pressed',String(!isInteractive));
   btn.textContent=isInteractive?'Interactive layout':'Original presentation';
 });
}
function caseSummary(p){
 const d=p.caseStudy;
 return '<div class="case-summary"><div><span>My contribution</span><strong>'+esc(d.role)+'</strong></div><div><span>Project scope</span><strong>'+esc(d.scope)+'</strong></div><div class="case-actions">'+(p.originalArchive?'<button type="button" id="interact-site" aria-pressed="false" class="text-link">Interactive layout</button>':'')+'<button type="button" id="read-study" class="text-link">Read case study ↓</button></div></div>';
}
function caseStudy(p){
 const d=p.caseStudy;
 const part=(title,body,extra='')=>'<article class="study-part '+extra+'"><h3>'+esc(title)+'</h3><p>'+esc(body)+'</p></article>';
 const decisions=p.decisions.map(d=>'<div class="decision">'+esc(d)+'</div>').join('');
 return '<section id="case-study" class="case-story" aria-label="Case study"><div class="study-heading"><div><span class="kicker">Case study</span><h2>From challenge<br>to delivery.</h2></div><div class="study-tools"><h3>Focus & capabilities</h3>'+chips(d.tools)+'</div></div><div class="study-grid">'+part('The business challenge',d.challenge)+part('Approach & execution',d.approach)+'</div><div class="case-details study-decisions"><h2>Key design decisions</h2><div class="decisions">'+decisions+'</div></div><div class="study-grid">'+part('Testing & validation',d.validation)+part('Completion & handoff',d.outcome,'study-outcome')+'</div>'+(d.engagement?'<aside class="engagement-note"><h3>Engagement model</h3><p>'+esc(d.engagement)+'</p></aside>':'')+'<div class="study-grid study-future">'+part('What I would improve next',d.next)+part('My role & attribution',p.roleNote)+'</div></section>';
}
function showCase(p){
 disposeWebsite?.();disposeWebsite=null;
 isHome=false;
 const index=projects.indexOf(p),next=projects[(index+1)%projects.length];
 root.innerHTML='<article class="shell case reveal"><a class="back" href="#work">← All projects</a><div class="case-head"><div><div class="kicker">'+esc(p.type)+'</div><h1>'+esc(p.name)+'</h1></div><h2>'+esc(p.headline)+'</h2></div>'+caseSummary(p)+interactiveExperience(p)+caseStudy(p)+'<a class="next-project" href="#project/'+encodeURIComponent(next.slug)+'"><div><span class="kicker">Next project</span><strong>'+esc(next.name)+'</strong></div><span class="arrow">↗</span></a></article>';
 document.title=p.name+' — '+profile.name;
 root.querySelector('#read-study').addEventListener('click',()=>root.querySelector('#case-study').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'}));
 wireWebsiteMode(p);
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
 if(hash==='contact-sent'){document.getElementById('contact-status').textContent='A submission screen does not confirm receipt. Please contact Carlos by email if needed.';document.getElementById('contact').scrollIntoView({block:'start'});return;}
 const target=document.getElementById(hash==='lab'?'work':['home','work','about','disciplines','process','experience','contact'].includes(hash)?hash:'home');
 if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));
}
root.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(b){filter=filter===b.dataset.filter?null:b.dataset.filter;updateGrid()}});
window.addEventListener('hashchange',route);route();
