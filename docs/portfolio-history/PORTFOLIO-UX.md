# Nexotrazo — UX case study of the portfolio itself

[Back to README](../../README.md) · [Feedback ledger](FEEDBACK.md) · [Implementation handbook](IMPLEMENTATION.md)

**Scope:** personal professional portfolio, December 24–25, 2026. Current checkpoint: v35. The product is still under active iteration. UX assumptions have not yet been validated by a formal user research study.

## 1. Discovery and problem definition

Carlos had multiple agency websites created with Duda and freelance Figma designs, plus an interest in code, AI automation, user adoption and marketing strategy. His challenge was not to create more mockups solely for appearance. It was to convert fragmented evidence into a coherent, trustworthy presentation within a limited budget and preparation window.

**Problem statement:** A prospective employer or collaborator needs to quickly understand what Carlos can do, see relevant credible examples and distinguish his contributions from the platform or collaborator's work. Carlos needs a maintainable system to add, revise and remove projects without purchasing a conversion tool or rebuilding the site for each case.

**Constraints:**

- No paid HTML-to-Figma plugin or assumed premium infrastructure.
- Real project originals should retain visual character; copyrighted/client material, NDA material, personal contact details and third-party credits require care.
- Information must remain legible on mobile, desktop, tablet and browser zoom.
- Interactive visual craft matters, but not at the expense of navigation, contact, truthful evidence or performance.
- Developer, designer and business/problem-solving skills must be shown together without implying all displayed tools were used to build this app.
- Case outcomes must be described qualitatively unless verified measurements are available.

### Jobs to be done

| When I am… | I want to… | So that I can… |
|---|---|---|
| a recruiter approaching an unfamiliar candidate | understand his role and open relevant work rapidly | decide whether to schedule an interview |
| a UX/design lead assessing a case | see the original or clearly labeled redesign, contribution, reasoning and process | judge the design decisions and collaboration |
| an engineering/product lead evaluating technical aptitude | inspect actual architecture, version history and tested behaviors | understand reproducibility and tradeoffs |
| a small-business owner looking for design help | recognize relatable business examples and contact Carlos | discuss a possible project |
| Carlos updating his portfolio | add a case, refine a story or restore a checkpoint with confidence | keep the site evolving without losing previous decisions |

## 2. Proto-personas

The following personas are deliberately **proposed archetypes** derived from the goal and conversational feedback, not profiles based on interviews or demographic data. No age, employer name or nonexistent research sample is asserted.

### Persona A — time-constrained recruiter

- Context: screens many candidates and may be viewing from a phone or laptop.
- Goals: identify the role fit, see two or three strong projects, download résumé, initiate contact.
- Barriers: oversized decorative hero with hidden call to action; confusing categories; excessive tools or unexplained claims.
- Behaviors: scans headline before deeper content; may skip About; expects common navigation.
- Design responses: readable headline and role, visible “Explore selected work”/résumé actions, Corporate default, concise case summaries and reliable direct contact.

### Persona B — design/UX lead

- Context: evaluates thinking, typography, interactions and problem framing, not only visual polish.
- Goals: see the deliverable, specific role, UX decisions, limitations, evidence of iteration, and contrast original with independent concept.
- Barriers: interchangeable demo websites, missing sections, ambiguous credit and fake historical artifacts.
- Behaviors: opens a case, studies the original, expands personas, journey, wireframes and system, then compares another project.
- Design responses: original visual fidelity, accurate labels, high-resolution scrollable presentation, annotated retrospective wireframes, separate design-system records and proposed validation criteria.

### Persona C — engineering/product lead

- Context: wants a designer who can bridge disciplines and collaborate on implementation.
- Goals: examine code choices, maintainability, practical constraints, technical scope and evidence of troubleshooting.
- Barriers: keywords without execution, broken forms, weak accessibility, missing histories or unsupported performance claims.
- Behaviors: opens GitHub, reads README, checks source and revisions, explores real controls.
- Design responses: modular vanilla JS/static architecture, accessible motion, clear fallback, honest contact limitations, version archive and reproducible handbook.

### Persona D — small-business decision maker

- Context: may not know design terminology; wants confidence a website can support a practical business goal.
- Goals: see examples from relevant industries, understand what a project solves, find contact.
- Barriers: unnecessary jargon, untrusted links, generic templates and dead contact flow.
- Behaviors: filters by services/lifestyle, explores one or two previews, reads the explanation, initiates email.
- Design responses: relevant categories, client-specific stories, clear role and plain-language calls to action, contact fallback.

### Persona E — Carlos, product owner and maintainer

- Context: works across creative and technical domains; new projects and case studies will be added over time.
- Goals: avoid lost work, maintain a consistent visual hierarchy, add content without duplicated page code, document lessons.
- Barriers: opaque monolithic exported HTML, accidental credit removal, overly complex homepage and no recoverable state.
- Behaviors: reviews live revisions, reports visual/fidelity failures, approves or rejects changes, needs to return to checkpoints.
- Design responses: stable slug schema, separate catalog modules, static assets per project, Git snapshots, version mapping and decision log.

## 3. Ideation and alternatives

| Alternative | Value | Risk / decision |
|---|---|---|
| Full Figma import of exported HTML | Editable reference and familiar workflow | Paywall and broken assets/fonts; rejected as primary workflow |
| Full-page screenshots only | Fidelity, easy to store, low-cost | No native interaction; acceptable as visual proof when supplemented by case context |
| Rebuilt uniform interactive client demos | Predictable controls, simple code | Changed the originals and obscured project-specific work; rejected as default |
| Local source replay | Can retain captured layout and limited behavior | Missing proprietary runtimes, external assets, form endpoints and animations; retain privately, do not claim full restoration |
| One long portfolio landing page | Strong narrative and approved first impression | Large case details would clutter it; keep summaries on home, details on case routes |
| Multipage homepage refinement (v27) | Separation of topics, progressive disclosure | Changed the approved hero/navigation; v28 rolled back home, retained better case pages |
| Motion-led hero | Signal interaction and creative capability | Can distract or delay; use short loader, restrained 3D and accessible motion controls |
| Static data-driven architecture | Low cost, no mandatory framework/build step, reusable pages | Requires explicit data/schema consistency and QA; chosen |

**Prioritization:** preserve original project evidence → make positioning clear → ensure navigation/contact are honest → build scalable architecture → add expressive motion. New features should not sacrifice the previously accepted home and case views.

![Process map](wireframes/04-process-map.svg)

## 4. Information architecture and wireframes

The homepage is a single narrative, led by identity and value rather than a list of software badges:

1. Sticky header / contact shortcut.
2. Hero, name/location, title and message, work + résumé actions, clickable layered project scene.
3. Selected work, four categories and curated cases.
4. About with portrait and personal approach.
5. Positioning diagram: UX/UI + engineering + business strategy with problem-solving at center, AI/automation connecting the disciplines.
6. Capabilities and toolkit.
7. Process and professional experience.
8. Contact and footer.

Each project is a separate hash route. Its summary is visible first; details are opt-in rather than walls of content. “Original” means the preserved earlier design; “delivered redesign” is work actually performed for a client; “independent redesign concept” is a proposed follow-up, not production work.

![Desktop wireframe](wireframes/01-desktop-home.svg)
![Responsive wireframe](wireframes/02-responsive.svg)
![Case study wireframe](wireframes/03-case-detail.svg)

These diagrams were made retrospectively from the implemented architecture and feedback. They are not historical sketches discovered after the fact. They depict hierarchy, click targets, information density and the accepted rollback direction, not visual pixel-perfect screenshots.

## 5. Journey maps

### Recruiter — first visit to qualified interest

| Stage | Action | Questions / friction | Design response | Proposed evidence |
|---|---|---|---|---|
| Discover | Open homepage | “Is this person a designer or engineer?” | Name, clear role, bold proposition and resume | Can accurately describe role after a short glance |
| Orient | View hero and work | “Which work is relevant?” | Three featured preview links and clear categories | Click target is predictable |
| Evaluate | Open case | “What was Carlos's actual contribution?” | Top-of-page title, scope and role; preview | No unexpected scroll or ambiguous attribution |
| Explore | Inspect design process | “Why were these decisions made?” | Expand specific accordion for UX/system/tech | Locate evidence with minimal navigation |
| Contact | Resume, email, LinkedIn | “Can I reach the candidate?” | Clear contact options, no false success | Verify external compose opens or copy works |
| Return | Navigate back or refresh | “Where am I?” | Stable routes, Corporate initial state, home at top | Refresh and direct case link tests |

### Design lead — original vs redesign

| Stage | Action | Concern | Response |
|---|---|---|---|
| Select | Find Maryland DTF, SADINT, AAA or Table 4 One | Concept mistaken for delivered work | Explicit concept badge and separate original state |
| Compare | Open preview and switch versions | Art loses fidelity or original is cut off | Separate internal high-resolution/complete presentation |
| Explain | Open redesign strategy, audience, system | Unrelated persona or common-template design | Redesign-specific pain points, proposed journeys, palette, type and evidence |
| Assess | Review role and project timeline | Unsupported outcomes | Distinguish concept, client scope, validation plan and actual contribution |
| Decide | Move to next case | Unclear navigation | Next project, explicit return and home |

### Engineering/product lead — code and problem solving

| Stage | Action | Friction | Response |
|---|---|---|---|
| See role | Scan hero and positioning | Too many disjointed skills | Multidisciplinary problem-solving proposition |
| Inspect | Review technical case details | Platform or design tool falsely attributed to custom implementation | Project-specific verified technologies, separate skill repertoire |
| Verify | Open public repo/README | Only stale starter or unexplained history | 35 source checkpoint archive, readable engineering journal |
| Reproduce | Recover a version or run locally | Missing original client assets or obsolete form services | Public-safe source-only branch plus private complete recovery bundle; warnings and steps |
| Assess | Check accessibility/responsiveness | Unclear exception handling | Responsive rules, motion controls and QA checklist |

### Maintainer — adding a new project

| Stage | Input | Work | Output / check |
|---|---|---|---|
| Permission | Original brief, role, contracts | Confirm whether showcase and asset use are allowed | No NDA or private information in public code |
| Prepare | Original capture or Figma export | High-quality crops, optimized files, stable slug | Visual fidelity and complete allowed sections |
| Describe | Scope and story | Case metadata, decisions, qualitative outcome | Distinguish delivery, concept and proposed metrics |
| Model | Data and visuals | Add contextual tech, UX hypotheses, type/palette, wireframe | Schema match and no duplicate slugs |
| Review | Local preview | Desktop/mobile, filter, direct route, keyboard, compare/scroll | Regression checklist |
| Release | Source commit | Save and deploy approved version | Record feedback, QA, timestamp, SHA and recovery point |

## 6. Validation plan and acceptance criteria

This is proposed testing, not a claim that a participant study was conducted. Begin with 5–8 task-based sessions across recruiter, design and technical audiences. Ask participants to think aloud, avoid leading questions, collect notes and obtain consent for recordings if used. Include keyboard and small-screen users; test real device settings when possible.

Tasks:
- Identify Carlos's role and locate a relevant case from the hero without prompting.
- Find Creative and Services, refresh, confirm Corporate default.
- Open one older original and one independent redesign; articulate which is delivered.
- Find UX process, type and tech details without scrolling through every disclosure.
- Initiate contact or copy the email without accidentally sending a test message.
- Open a direct case URL and return home.
- At mobile/zoom, find all navigation and calls to action; no forced illegible scaling.
- With reduced motion, confirm no prolonged animation or blocked content.

Collect task completion, time to find first evidence, navigation errors, confusion about role/attribution, contact-path failures, qualitative confidence and accessibility observations. Establish a baseline first; do not retrofit invented analytics. Iterate on observed friction, document version/SHA and actual QA. Keep the owner's approved visual hierarchy unless a tested improvement warrants a change.

## 7. Continuing design questions

- Which three cases best support the specific job application?
- Do real visitors understand the problem-solving positioning, or is it too broad?
- Can case preview sections be made lighter without sacrificing fidelity?
- Is a real email-delivery backend needed, or is direct compose sufficient?
- What actual automation/engineering work can be added as evidence beyond tool names?
- What attribution and asset permission reviews are required before broad public distribution?

The process remains open: future versions must update the ledger, tests and screenshots, not overwrite the historical record.
