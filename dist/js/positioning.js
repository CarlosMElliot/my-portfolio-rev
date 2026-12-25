/* Interactive professional positioning: design, engineering, and business strategy. */
(() => {
  const facts = {
    all: { title:'Problem-solving is the common thread.', description:'I connect what people need, what technology can deliver and what a business is trying to achieve. AI and automation help me explore and execute across all three.' },
    design:{ title:'Design for people.', description:'Understand the audience, clarify the user journey and turn ideas into thoughtful interfaces and prototypes.' },
    engineering:{ title:'Build what works.', description:'Connect interfaces to application logic, APIs and data. Investigate technical problems and choose maintainable solutions.' },
    strategy:{ title:'Give technology a purpose.', description:'Clarify business goals, turn feedback into requirements, evaluate usability and identify opportunities for improvement.' }
  };
  const options=[['all','Overview'],['design','UX/UI design'],['engineering','Engineering'],['strategy','Business strategy']];
  window.positioningSection = () => `<section id="positioning" class="shell section positioning-section" aria-labelledby="positioning-title">
    <div class="positioning-panel" data-focus="all">
      <div class="positioning-copy">
        <span class="kicker">My professional lens</span>
        <h2 id="positioning-title">Make the<br>connections.</h2>
        <div class="positioning-detail" aria-live="polite" aria-atomic="true"><h3 id="positioning-detail-title">${facts.all.title}</h3><p id="positioning-detail-description">${facts.all.description}</p></div>
        <div class="positioning-options" role="group" aria-label="Explore the disciplines">${options.map(([id,name],i)=>`<button type="button" data-positioning-focus="${id}" aria-pressed="${i===0}" aria-controls="positioning-detail-title positioning-detail-description">${name}</button>`).join('')}</div>
      </div>
      <figure class="positioning-figure">
        <svg class="positioning-venn" viewBox="0 0 440 353" role="img" aria-labelledby="positioning-svg-title positioning-svg-desc">
          <title id="positioning-svg-title">Three disciplines intersect at problem-solving</title>
          <desc id="positioning-svg-desc">UX/UI design, software engineering, and business strategy and analytics overlap. Problem-solving is in the shared central area. AI and automation support all three.</desc>
          <defs>
            <radialGradient id="positioningGlow"><stop offset="0" stop-color="#d9ff8b" stop-opacity=".12"/><stop offset="1" stop-color="#d9ff8b" stop-opacity="0"/></radialGradient>
            <linearGradient id="positioningDesign" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#73d4e7" stop-opacity=".19"/><stop offset="1" stop-color="#73d4e7" stop-opacity=".07"/></linearGradient>
            <linearGradient id="positioningEngineering" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b2a1ff" stop-opacity=".18"/><stop offset="1" stop-color="#b2a1ff" stop-opacity=".06"/></linearGradient>
            <linearGradient id="positioningStrategy" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e3ff79" stop-opacity=".16"/><stop offset="1" stop-color="#e3ff79" stop-opacity=".04"/></linearGradient>
          </defs>
          <ellipse cx="220" cy="177" rx="202" ry="174" fill="url(#positioningGlow)"/>
          <g class="positioning-orbit-grid" fill="none" stroke="#b8ccba" stroke-opacity=".1" stroke-dasharray="3 6"><circle cx="220" cy="175" r="161"/><path d="M20 175H420M220 9V340"/></g>
          <circle class="positioning-circle circle-design" cx="154" cy="113" r="104" fill="url(#positioningDesign)" stroke="#73d4e7" stroke-opacity=".7"/>
          <circle class="positioning-circle circle-engineering" cx="286" cy="113" r="104" fill="url(#positioningEngineering)" stroke="#b2a1ff" stroke-opacity=".7"/>
          <circle class="positioning-circle circle-strategy" cx="220" cy="226" r="104" fill="url(#positioningStrategy)" stroke="#d9ff8b" stroke-opacity=".7"/>
          <g class="positioning-label label-design" text-anchor="middle"><circle cx="113" cy="58" r="3.5" fill="#73d4e7"/><text x="113" y="82">UX/UI</text><text x="113" y="100">Design</text></g>
          <g class="positioning-label label-engineering" text-anchor="middle"><circle cx="327" cy="58" r="3.5" fill="#b2a1ff"/><text x="327" y="82">Software</text><text x="327" y="100">Engineering</text></g>
          <g class="positioning-label label-strategy" text-anchor="middle"><circle cx="220" cy="256" r="3.5" fill="#e3ff79"/><text x="220" y="280">Business Strategy</text><text x="220" y="298">&amp; Analytics</text></g>
          <g class="positioning-core" text-anchor="middle"><text x="220" y="162">PROBLEM</text><text x="220" y="177">SOLVING</text></g>
        </svg>
        <figcaption><span class="positioning-accent-dot"></span> AI &amp; automation connect all three disciplines.</figcaption>
      </figure>
    </div>
  </section>`;
  window.wirePositioning = () => {
    const panel=document.querySelector('.positioning-panel');
    if(!panel)return;
    panel.addEventListener('click',e=>{
      const button=e.target.closest('[data-positioning-focus]');
      if(!button)return;
      const id=button.dataset.positioningFocus;
      if(!facts[id])return;
      panel.dataset.focus=id;
      panel.querySelectorAll('[data-positioning-focus]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      panel.querySelector('#positioning-detail-title').textContent=facts[id].title;
      panel.querySelector('#positioning-detail-description').textContent=facts[id].description;
    });
  };
})();
