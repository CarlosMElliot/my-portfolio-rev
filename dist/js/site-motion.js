/* Replay motion metadata retained in the original local website captures.
   This stays in the portfolio parent; captured client scripts remain disabled. */
(function(){
 'use strict';
 const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
 const num=(v,fallback=0)=>Number.isFinite(Number(v))?Number(v):fallback;
 const parseJSON=s=>{try{return JSON.parse(s)}catch{return null}};
 const decode=s=>{try{return parseJSON(atob(s))}catch{return null}};
 const position=s=>{
   const m=String(s||'').match(/background-position\s*:\s*([\d.]+%)\s+(-?[\d.]+)px/i);
   return m?{x:m[1],y:Number(m[2])}:null;
 };
 const cssTime=(s,fallback=1000)=>{
   const m=String(s||'').match(/^([\d.]+)(ms|s)$/);
   return m?clamp(Number(m[1])*(m[2]==='s'?1000:1),0,3000):fallback;
 };
 window.mountPortfolioMotion=function(doc,stage,getScale,slug){
   const media=window.matchMedia('(prefers-reduced-motion: reduce)');
   const reveals=new Map(),parallax=[],elementor=[],animations=new Set();
   const localWindow=doc.defaultView;
   const pointerListeners=[];
   let raf=0,disposed=false;
   const motionStyle=doc.createElement('style');
   motionStyle.textContent='[data-portfolio-motion-pending]{opacity:0!important}@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}';
   doc.head.appendChild(motionStyle);
   function reveal(el,config){
     if(!el||reveals.has(el))return;
     const c={duration:850,delay:0,threshold:0,dir:'up',intensity:1,kind:'fade',...config,el,played:false};
     reveals.set(el,c);
     el.setAttribute('data-portfolio-motion',c.kind==='gallery'?c.name:'reveal');
     if(c.kind==='gallery')el.style.setProperty('animation','none','important');
     if(!media.matches&&(c.kind!=='gallery'||c.name==='fadeInUp'))el.setAttribute('data-portfolio-motion-pending','');
   }
   // Duda and Skrollr retain their real start, center and end position keyframes.
   for(const el of doc.querySelectorAll('[data-bottom-top][data-center][data-top-bottom]')){
     const start=position(el.getAttribute('data-bottom-top')),center=position(el.getAttribute('data-center')),end=position(el.getAttribute('data-top-bottom'));
     if(!start||!center||!end)continue;
     const item={el,start,center,end,image:null};
     parallax.push(item);el.setAttribute('data-portfolio-motion','parallax');
     el.style.setProperty('background-attachment','scroll','important');
     const bg=localWindow.getComputedStyle(el).backgroundImage;
     const m=bg.match(/^url\(["']?(.*?)["']?\)$/i);
     // Overscan the original source image just enough for its saved travel range
     // so the moving image does not expose blank strips.
     if(m){try{const url=new URL(m[1],doc.baseURI);if(url.origin===location.origin){
       const image=new Image();image.onload=()=>{if(!disposed){item.image=image;queue()}};image.src=url.href;
     }}catch{}}
   }
   // Fixed backgrounds in the original CSS become ordinary backgrounds inside
   // full-page iframes. Recreate their scroll motion using the same source image.
   const hoverHero={'3d-kingdom-services':'1175519632','aaa-tree-service':'pa_8552430'}[slug];
   for(const el of doc.querySelectorAll('.dmRespRow,.dmSection,.elementor-section,.elementor-element')){
     const style=localWindow.getComputedStyle(el),pointer=el.id===hoverHero;
     const m=style.backgroundImage.match(/^url\(["']?(.*?)["']?\)$/i);
     if(!m||(!pointer&&style.backgroundAttachment!=='fixed')||parallax.some(x=>x.el===el))continue;
     const travel=style.backgroundAttachment==='fixed'?72:0;
     const item={el,start:{x:'50%',y:-travel},center:{x:'50%',y:0},end:{x:'50%',y:travel},image:null};
     parallax.push(item);el.dataset.portfolioMotion='parallax';
     el.style.setProperty('background-attachment','scroll','important');
     el.style.setProperty('background-size','cover','important');
     try{const url=new URL(m[1],doc.baseURI);if(url.origin===location.origin){const image=new Image();image.onload=()=>{if(!disposed){item.image=image;queue()}};image.src=url.href}}catch{}
   }
   for(const item of parallax){
     if(item.el.id!==hoverHero)continue;
     item.pointer=true;item.mx=0;item.my=0;
     const move=e=>{if(media.matches||e.pointerType==='touch')return;const r=item.el.getBoundingClientRect();item.mx=clamp(((e.clientX-r.left)/r.width-.5)*64,-32,32);item.my=clamp(((e.clientY-r.top)/r.height-.5)*32,-16,16);queue()};
     const leave=()=>{item.mx=0;item.my=0;queue()};
     item.el.addEventListener('pointermove',move);item.el.addEventListener('pointerleave',leave);
     pointerListeners.push(()=>{item.el.removeEventListener('pointermove',move);item.el.removeEventListener('pointerleave',leave)});
     item.el.dataset.portfolioPointer='true';
   }
   // Duda Flex serialized animation configuration (direction, timing, intensity).
   for(const el of doc.querySelectorAll('[data-anim-extended]')){
     const cfg=decode(el.getAttribute('data-anim-extended'))?.desktop;
     if(!cfg||!['entrance','viewport'].includes(cfg.trigger)||!['fadeInCombo','fadeInUp'].includes(cfg.animation))continue;
     const dir=cfg.dir||'up';
     reveal(el,{kind:'fade',dir,duration:clamp(num(cfg.duration,.85)*1000,100,3000),delay:clamp(num(cfg.delay,0)*1000,0,3000),intensity:clamp(num(cfg.intensity,1),0,2),threshold:clamp(parseFloat(cfg.viewportThresholds?.top||'0')/100,0,.8),reverse:!!cfg.reverse});
   }
   // Use the actual animate.css keyframe names preserved in each Duda export.
   for(const gallery of doc.querySelectorAll('[data-image-animation]')){
     const name=gallery.getAttribute('data-image-animation');
     if(!['bounce','pulse','fadeInUp','fadeInRight'].includes(name))continue;
     const nodes=gallery.querySelectorAll('.photoGalleryThumbs');
     nodes.forEach((el,i)=>reveal(el,{kind:'gallery',name,duration:cssTime(localWindow.getComputedStyle(el).animationDuration,1000)||1000,delay:cssTime(el.style.animationDelay,Math.min(i,8)*70)}));
   }
   for(const el of doc.querySelectorAll('.photoGalleryThumbs.animated.fadeInUp,.photoGalleryThumbs.animated.fadeInRight')){
     const name=el.classList.contains('fadeInUp')?'fadeInUp':'fadeInRight';
     reveal(el,{kind:'gallery',name,duration:1000,delay:cssTime(el.style.animationDelay,0)});
   }
   // Elementor actually retained these controls for Ceramic Enthusiasts.
   for(const el of doc.querySelectorAll('[data-settings]')){
     const cfg=parseJSON(el.getAttribute('data-settings'));
     if(!cfg)continue;
     if(cfg.motion_fx_motion_fx_scrolling==='yes'){
       const translate=[];
       for(const axis of ['X','Y']){
         if(cfg['motion_fx_translate'+axis+'_effect']!=='yes')continue;
         const speed=num(cfg['motion_fx_translate'+axis+'_speed']?.size,0);
         if(!speed)continue;
         const range=cfg['motion_fx_translate'+axis+'_affectedRange']?.sizes||{};
         const direction=cfg['motion_fx_translate'+axis+'_direction']==='negative'?-1:1;
         translate.push({axis,speed,range:[num(range.start,0)/100,num(range.end,100)/100],direction});
       }
       if(translate.length){elementor.push({el,translate});el.setAttribute('data-portfolio-motion','scroll-translate')}
     }
     if(['fadeInRight','fadeInLeft','fadeInUp','fadeIn'].includes(cfg._animation)){
       const dir=({fadeInRight:'right',fadeInLeft:'left',fadeInUp:'up',fadeIn:'in-place'})[cfg._animation];
       reveal(el,{kind:'fade',dir,duration:cfg._animation_duration==='slow'?2000:cfg._animation_duration==='fast'?750:1000,delay:clamp(num(cfg._animation_delay,0),0,3000)});
     }
   }
   // Workcorp's original CSS specifies reveal transitions and visible-state class.
   if(doc.querySelector('.brand-motion-surface')){
     for(const el of doc.querySelectorAll('.reveal')){
       reveal(el,{kind:'workcorp',dir:'up',duration:850,intensity:.55});
     }
   }
   function outerRect(el){
     const r=el.getBoundingClientRect(),base=stage.getBoundingClientRect(),scale=getScale();
     return {top:base.top+r.top*scale,bottom:base.top+r.bottom*scale,height:r.height*scale};
   }
   function progress(el){
     const r=outerRect(el),vh=window.innerHeight;
     return clamp((vh-r.top)/(vh+Math.max(r.height,1)),0,1);
   }
   function play(c){
     c.played=true;
     c.el.removeAttribute('data-portfolio-motion-pending');
     c.el.setAttribute('data-portfolio-motion-played','true');
     if(media.matches)return;
     if(c.kind==='gallery'){
       // Replay the saved named CSS animation rather than substitute a generic effect.
       c.el.style.setProperty('animation',c.name+' '+c.duration+'ms ease '+c.delay+'ms 1 both','important');
       return;
     }
     const offset=clamp(48*c.intensity,0,96);
     let x=0,y=0;
     if(c.dir==='up')y=offset;
     if(c.dir==='down')y=-offset;
     if(c.dir==='left')x=-offset;
     if(c.dir==='right')x=offset;
     try{
       // Individual translate preserves the original transform and Elementor scroll axes.
       const anim=c.el.animate([{opacity:0,translate:x+'px '+y+'px'},{opacity:1,translate:'0px 0px'}],{duration:c.duration,delay:c.delay,easing:'cubic-bezier(.2,.7,0,1)',fill:'both'});
       animations.add(anim);
       anim.finished.then(()=>{animations.delete(anim);anim.cancel()}).catch(()=>animations.delete(anim));
     }catch{}
   }
   function paint(){
     raf=0;if(disposed||!stage.isConnected)return;
     if(media.matches){
       for(const anim of animations)anim.cancel();animations.clear();
       for(const c of reveals.values()){c.el.removeAttribute('data-portfolio-motion-pending');if(c.kind==='gallery')c.el.style.setProperty('animation','none','important')}
       for(const {el,center} of parallax){el.style.setProperty('background-position',center.x+' center','important');el.style.setProperty('background-size','cover','important');}
       for(const item of elementor)for(const t of item.translate)item.el.style.setProperty('--translate'+t.axis,'0px');
       stage.dataset.motionReduced='true';return;
     }
     stage.dataset.motionReduced='false';
     const viewport=window.innerHeight;
     for(const item of parallax){
       const {el,start,center,end,image}=item;
       const p=progress(el),a=p<=.5?start:center,b=p<=.5?center:end,k=p<=.5?p*2:(p-.5)*2;
       const y=a.y+(b.y-a.y)*k;
       if(image?.naturalWidth&&image?.naturalHeight){
         const travel=Math.max(Math.abs(start.y),Math.abs(center.y),Math.abs(end.y));
         const factor=Math.max((el.clientWidth+(item.pointer?64:0))/image.naturalWidth,(el.clientHeight+travel*2+(item.pointer?32:0))/image.naturalHeight);
         el.style.setProperty('background-size',Math.ceil(image.naturalWidth*factor)+'px '+Math.ceil(image.naturalHeight*factor)+'px','important');
       }
       el.style.setProperty('background-position','calc('+center.x+' + '+(item.mx||0).toFixed(2)+'px) calc(50% + '+(y+(item.my||0)).toFixed(2)+'px)','important');
       el.dataset.portfolioMotionProgress=p.toFixed(3);
     }
     for(const item of elementor){
       const p=progress(item.el);
       for(const t of item.translate){
         const [lo,hi]=t.range,rangeP=clamp((p-lo)/Math.max(.01,hi-lo),0,1);
         // Captured Elementor offsets equal the speed × 50; reuse that travel range.
         const shift=(1-2*rangeP)*t.speed*50*t.direction;
         item.el.style.setProperty('--translate'+t.axis,shift.toFixed(2)+'px');
       }
       item.el.dataset.portfolioMotionProgress=p.toFixed(3);
     }
     for(const c of reveals.values()){
       const r=outerRect(c.el);
       if(!c.played&&r.bottom>0&&r.top<viewport*(1-c.threshold))play(c);
       else if(!c.played&&r.bottom<=0){c.played=true;c.el.removeAttribute('data-portfolio-motion-pending')}
     }
   }
   function queue(){if(!raf&&!disposed)raf=requestAnimationFrame(paint)}
   function preferences(){if(!media.matches)for(const c of reveals.values())if(!c.played&&(c.kind!=='gallery'||c.name==='fadeInUp'))c.el.setAttribute('data-portfolio-motion-pending','');queue()}
   stage.dataset.motionReady='true';
   stage.dataset.motionParallax=String(parallax.length);
   stage.dataset.motionReveals=String(reveals.size);
   stage.dataset.motionTranslate=String(elementor.length);
   window.addEventListener('scroll',queue,{passive:true});
   window.addEventListener('resize',queue,{passive:true});
   media.addEventListener('change',preferences);
   queue();
   return function(){
     disposed=true;cancelAnimationFrame(raf);window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);media.removeEventListener('change',preferences);
     for(const fn of pointerListeners)fn();
     for(const a of animations)a.cancel();animations.clear();
     for(const c of reveals.values())c.el.removeAttribute('data-portfolio-motion-pending');
   };
 };
})();
