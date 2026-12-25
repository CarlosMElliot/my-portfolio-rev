# Nexotrazo · Carlos Mercado — Portfolio

**An evolving multidisciplinary portfolio · design, engineering, strategy and problem-solving**

> Design with purpose. Build with care.

**Development journal:** December 24–25, 2026 (Managua / UTC−06:00). **Current hosted checkpoint:** v37, December 25, 2026. **Status:** active work in progress, not final release.

[View the owner-private hosted portfolio](https://carlos-mercado-portfolio.tiledcrane512.chatgpt.site) · [Public-safe version archive](https://github.com/CarlosMElliot/my-portfolio-rev/tree/archive/portfolio-source-v01-v35) · [UX case study for this portfolio](docs/portfolio-history/PORTFOLIO-UX.md) · [Implementation handbook](docs/portfolio-history/IMPLEMENTATION.md) · [Feedback & decision ledger](docs/portfolio-history/FEEDBACK.md) · [Project design system index](docs/portfolio-history/PROJECT-SYSTEMS.md)

## Why this record exists

The portfolio began as an urgent interview-preparation challenge: Carlos had designed client websites using Duda and worked on freelance Figma projects, but did not want to spend money on HTML-to-Figma imports, paid generators or hosting integrations. The goal was to make past work reviewable, preserve its visual identity, demonstrate genuine design judgment and communicate a broader professional identity than “full-stack developer” alone. The chosen solution was a scalable, data-driven website, not a collection of unrelated exported templates.

This README is a living engineering and design record. It documents what was asked, attempted, changed, rolled back and learned. The accompanying files hold detailed UX, source syntax, typography, test criteria, original commitment evidence and a normalized feedback ledger. The project is still evolving.

### Evidence and privacy

- The initial 35-version timeline below is anchored to **actual source Git commits** and matching archived deployment outputs. Commit timestamps are from local Git history, shown in UTC−06:00. Git's generic historical commit subject was “Update Site source”; the readable titles below are retrospective descriptions of the diffs.
- Feedback notes are a normalized reconstruction of the available project conversation and implemented changes. Earlier full assistant replies and some exact historical design evidence are not available as verbatim transcripts. Do not mistake paraphrased discussion, inferred rationale, or proposed personas for an independently recorded transcript or validated research. No fabricated timestamps or conversion outcomes.
- The initial public GitHub repository contained early v2 material. This documentation update keeps that branch's existing website files intact. The owner-private hosted site was v35 at the initial documentation milestone; it is now v37. The separate `archive/portfolio-source-v01-v35` branch contains chronological public-safe source snapshots, **not original Git SHA-identical mirrors**. The historical source SHA and new archive SHA are mapped in the release index.
- The full original 35-commit Git history (including superseded raw captures and image assets) was verified and preserved privately in `Nexotrazo_Private_Source_History_v01-v35.zip`. It is not published to this public repository. Ask Carlos for access to the private recovery bundle rather than redistributing client material. No NDA-restricted work, unredacted client exports, private contact data, or live contact/test submissions are included in the public archive.
- v1–v35 were site source checkpoints, not formal semantic releases. Historical external forms and original customer sites are intentionally not presumed to function or remain safe to use.

## The experience

![Retrospective homepage wireframe — identity, value proposition, project stack, filters and profile hierarchy](docs/portfolio-history/wireframes/01-desktop-home.svg)

The home experience is an original editorial portfolio with a dark field, lime identity, large typography, and a layered project scene. It remains a cohesive scrolling landing page. Project categories are Corporate (default), Lifestyle, Services, and Creative; visitors can choose a card, examine the design locally, read the challenge and response, and optionally expand the deeper evidence. The portfolio's own motion is separate from the historical websites' captured visual content.

### Current surface at v37

| Layer | Outcome |
|---|---|
| Header | Nexotrazo custom vector identity, compact mobile mark, sticky navigation |
| Hero | “Design with purpose. Build with care.”, multidisciplinary role, two calls to action, three linked project previews |
| Motion | Short assembly/dissolve logo intro; floating project cards; fine-pointer 3D tilt; pause control; reduced motion; offscreen pause |
| Work | Corporate default, three other category buttons, 12 case records (8 web projects and 4 creative projects) |
| Project | Title and role at top; original/design concept/delivered preview separated; progressive disclosure for audit, personas/journey, wireframes, palette/type, tech and story |
| Professional profile | About, portrait, scope of work, positioning diagram, capabilities, tools, process and experience |
| Contact | Direct Gmail compose, copy email, email-app fallback, social links and résumé. This is not a server-delivered contact form. |
| Accessibility | Semantic headings, named links/buttons, keyboard focus, motion controls and reduced-motion support; verification remains ongoing |
| Hosting | Static HTML/CSS/JS; no recurring paid integration required; owner-private preview until approved for distribution |

## From brief to implementation

![Retrospective process map, from assets and career goal to visual fidelity and motion](docs/portfolio-history/wireframes/04-process-map.svg)

1. **Discover:** Clarify career goal, audience, permissions and portfolio evidence. Use what was actually supplied; exclude work under NDA.
2. **Organize:** Save Duda originals and high-resolution screenshots locally, inspect original font/asset limitations, identify suitable projects and Figma exports.
3. **Ideate:** Explore a Framer-inspired *feel* without recreating a proprietary UI. Consider screenshot-only, local website captures and editable design frames. Establish a reusable editorial layout.
4. **Build:** Use a zero-install, static data-driven app; build a gallery, distinct case study routes and reusable components. Theme via CSS variables, use visual assets judiciously.
5. **Evaluate:** Review fidelity, category navigation, contact behavior, project previews, crop accuracy, disclosure and responsive hierarchy. Preserve evidence and describe hypotheses honestly.
6. **Iterate:** Reject visually similar replacement demos; restore original references. Add deep process content, then organize it inside progressive disclosures. Restore the original homepage following a rejected multipage experiment.
7. **Polish:** Introduce Nexotrazo, viewport-aware sizing, fix initialization flash, animate the logo and restore interactive 3D project previews.

## UX strategy for Nexotrazo itself

The proposed audience personas are design hypotheses, not interview findings. Carlos is the product owner and maintainer; the portfolio should answer employer questions quickly, not force a recruiter to interpret the entire technical stack.

| Persona | Need | Friction | Design response |
|---|---|---|---|
| Recruiter / hiring coordinator | Identify role fit, quickly see evidence, download résumé | Long walls of text and unclear focus | Concise hero, recognizable identity, visible work and résumé, consistent filters |
| Design / UX lead | Evaluate judgment, process, interaction and attribution | Pretty screenshots without explanation; unclear contribution | Explicit role, original vs concept, annotated wireframes, persona and decision context |
| Engineering / product lead | Understand implementation, reproducibility, problem solving | Unsupported claims, unmaintainable static pages | Technology and scope per case, sourced code history, modular JS/CSS, documented limitations |
| Founder or small business owner | See relevant examples and a way to initiate contact | Too much jargon; dead lead form | Category filters, clear project stories, direct email contact |
| Carlos, owner / future maintainer | Add new cases without restructuring pages | Repeated custom HTML, unclear files and lost versions | Stable slugs, data catalogs, separate assets, archive checkpoints, reproducible docs |

**Primary journey:** landing → scan identity/value → select category or hero project → open case from the top → review the preview (original/delivered or concept) → expand the process as needed → return to work, download résumé or contact. Secondary journey: jump to About/Skills to understand multidisciplinary fit, then see relevant work. Failure paths should remain clear: no matching projects, missing capture, reduced motion, direct case link, unavailable Gmail, or keyboard-only navigation.

**Proposed validation:** Can a recruiter identify the positioning and find a case in 10 seconds of a moderated test? Can a design lead tell the difference between delivered work and independent redesign? Can a visitor reach the contact method without encountering a false success state? Can a maintainer add a case without touching the router? These are future test tasks, not measured success metrics.

See the [full portfolio UX case study](docs/portfolio-history/PORTFOLIO-UX.md) for pain points, jobs to be done, task flow, acceptance criteria and research plan.

## Wireframe system (retrospective)

![Tablet and phone low-fidelity wireframes](docs/portfolio-history/wireframes/02-responsive.svg)

![Project detail low-fidelity annotated wireframe](docs/portfolio-history/wireframes/03-case-detail.svg)

These images document the implemented hierarchy, not historical pre-design sketches. They use plain geometry, labels, annotations and arrows to explain decisions rather than invent past artifacts. The actual case-study wireframe data is in `dist/data/wireframes.js`, rendered by `dist/js/wireframes.js`. The portfolio-specific diagrams above were created during documentation, with source under `docs/portfolio-history/wireframes/`.

## Design system · portfolio identity

| Token | Value | Purpose |
|---|---|---|
| `--bg` | `#141614` | Main graphite-black field |
| `--panel` | `#20231F` | Dark content panel |
| `--ink` | `#F3F3E9` | Warm off-white primary text |
| `--muted` | `#A7ADA2` | Secondary copy |
| `--line` | `#3B4038` | Borders and visual separation |
| `--acid` | `#E3FF79` | Lime identity, emphasis and primary actions |
| `--max` | `1320px` | Maximum content container |
| `--radius` | `20px` | Standard rounded surface |
| `--ease` | `cubic-bezier(.22,1,.36,1)` | Shared motion easing |

**Typography:** the portfolio itself uses `Arial, Helvetica, sans-serif` (system font stacks, not an external font subscription). The hero uses `clamp(2.8rem, min(15.2cqi, 11.5svh), 6.15rem)`, weight 800, letter-spacing −.075em, and line-height .91 on standard desktop; compact breakpoints use their own constrained scales. Section headings scale from 43px to 83px; supporting copy generally 16–18px, nav 14px, short secondary labels 11–13px, and buttons 13–14px. The project design systems are **separate** from the portfolio UI; see the [project design system index](docs/portfolio-history/PROJECT-SYSTEMS.md) and archived `dist/data/typography.js` for the original measured family/weights/sizes and independently proposed redesign type scales.

**Layout:** shared content width, flexible CSS Grid for the hero and galleries; Flexbox for nav and controls; consistent vertical rhythm; rounded surfaces, restrained shadows, no need for decorative badges. Project cover images use original or redesign-specific assets; no single aesthetic is imposed on the historic client designs.

**Motion:** differentiate branding and visual affordance from original project behavior. Implement short CSS animations, GPU-friendly transforms, staggered sequences, pause/reduced-motion rules. Mouse tilt is a small perspective effect, not a WebGL scene. The floating thumbnails are links, not separate live client websites.

**Responsive system:** The hero uses `100svh` and measured sticky-header height rather than hard-coded canvas height. Container-relative units `cqi/cqw/cqh` coordinate headings and card sizes. At 760px and below, columns stack; at 520px and below the brand displays the compact mark; at 400px and below the hero uses denser but legible sizing. Short desktop viewports (≤660px, ≤500px) get tighter vertical space and line lengths. iPads must adapt to viewport/orientation, not device-name detection. At large zoom or very narrow width, allow natural scroll rather than shrink typography to illegible sizes. Test 320, 390, 768, 820, 1024, 1280, 1440px widths and short heights, landscape/portrait, keyboard, reduced motion and common zoom levels.

## Technologies actually employed versus displayed skills

- **Implemented in the portfolio:** HTML5, CSS3 (Grid, Flexbox, variables, clamp, media/container units, keyframes, transform), vanilla JavaScript (DOM, hash router, data modules, event listeners, requestAnimationFrame, IntersectionObserver, ResizeObserver, matchMedia, clipboard and history), SVG brand/diagrams, JPG/WebP/PDF presentation assets, Git with content-addressed commits, static hosting. No runtime React, Next.js, Tailwind, Python backend, PostgreSQL database, OpenAI API or Spline dependency is necessary.
- **Preparation and workflow:** Existing Duda-built sites, Figma design exports, saved HTML and local assets, browser screenshots, file organization, local Python HTTP serving and asset-processing/documentation scripts; AI-assisted design iteration, browser QA, GitHub and Sites deployment. Original client code/credits and design ownership remain distinct.
- **Explored, not current integration:** FormSubmit, optional Apps Script relay, embedded local HTML motion/interaction replay. These were tried or proposed and then rolled back or replaced. Confirm receipt before claiming any automated email delivery.
- **Displayed professional repertoire:** Figma, Framer, Miro, Spline, Microsoft Clarity; Microsoft Copilot, Claude Code, Claude Cowork, Gemini, Cursor; n8n, Make, OpenAI API, LangChain, Python; GitHub/Git, Google Cloud, Vercel, Supabase, PostgreSQL; GA4, Search Console, Looker Studio/Data Studio, NotebookLM, Google Trends; Notion, ClickUp, Jira, Postman, Playwright. This is a skills catalog, not a list of libraries running this portfolio.

## Architecture and code syntax

The latest source is organized under `dist/` in the archived branch. The older public `main` app uses the same essential structure at repository root.

```text
dist/
  index.html              # semantic shell, critical loader, ordered defer scripts
  css/                    # base styles plus modular project and brand styling
  data/                   # profile, projects, UX, wireframes, typography, redesigns, tools
  js/                     # router, rendering, diagrams, disclosures, showcase behavior
  concepts/               # four separate exploratory redesign landing pages
  demos/                  # legacy experiment (not current default)
  assets/                 # logo, authorized covers / design exports, tool icons
  originals/              # private preservation area; excluded from public history
  docs/                   # résumé text (private recovery only where appropriate)
```

Representative implementation patterns (adapted excerpts, not separate framework code):

```js
let isHome = false, filter = 'Corporate';
const projects = window.PORTFOLIO_PROJECTS || [];
const filtered = () => projects.filter(p => !filter || p.category === filter);
function route() {
  const requested = location.hash.slice(1) || 'home';
  if (requested.startsWith('project/')) {
    const project = projects.find(p => p.slug === requested.slice(8));
    if (project) { showCase(project); return; }
  }
  if (!isHome) home();
  // Resolve allowed anchor, reset/scroll as required.
}
window.addEventListener('hashchange', route);
route();
```

```css
:root { --bg:#141614; --ink:#f3f3e9; --acid:#e3ff79; --max:1320px; }
.hero {
  min-height:calc(100svh - var(--hero-header-height,80px));
  display:grid; grid-template-columns:minmax(0,1.04fr) minmax(0,.96fr);
  align-items:center;
}
.hero-copy { min-width:0; container-type:inline-size; }
.hero h1 { font-size:clamp(2.8rem,min(15.2cqi,11.5svh),6.15rem); }
@media (max-width:760px) { .hero { grid-template-columns:minmax(0,1fr); } }
@media (prefers-reduced-motion:reduce) {
  *,*::before,*::after { animation:none!important; transition:none!important; }
}
```

Use `textContent` or escaping for catalog-derived HTML. Do not point old capture forms at client endpoints. The [implementation handbook](docs/portfolio-history/IMPLEMENTATION.md) contains concrete snippets for the data schema, renderer, routing, initialization flash fix, responsive hero, loading motion, floating card/pointer motion, UX disclosures, local hosting, asset preparation, reproducibility, and testing. Recover the actual code for any version on the archive branch rather than relying only on pseudocode.

## Reproduce or extend the project

To inspect this repository's original public starter:

```bash
git clone https://github.com/CarlosMElliot/my-portfolio-rev.git
cd my-portfolio-rev
python -m http.server 8000
```

To study or restore the v35 **public-safe source archive**:

```bash
git fetch origin archive/portfolio-source-v01-v35
git switch --detach origin/archive/portfolio-source-v01-v35
python -m http.server 8000 --directory dist
```

Open `http://localhost:8000`. This source-only snapshot deliberately omits historical client visuals/raw exports, personal images, résumé, external brand assets and host config. Supply only permitted, redacted assets at their expected paths; broken/missing assets in the archive are expected, not a deployed UX defect. For a byte-complete and SHA-identical checkout, use the private recovery zip, run `git clone Nexotrazo_Private_Source_History_v01-v35.bundle nexotrazo-private`, pick the original SHA and serve `dist/`. Never push the private bundle wholesale into a public repository.

**Adding a case:** (1) verify permission/role, (2) choose a unique stable slug and category, (3) prepare optimized high-resolution cover/section images and optional mobile exports, (4) create an entry in `data/projects.js`, (5) add truthful timeline, decisions, technology, UX hypotheses, palette and typography data in companion modules, (6) add redesign data/standalone concept files only if there is a separate proposal, (7) test actual cards, case route, keyboard, compact size and links, (8) commit, review and archive. Never mislabel a redesign concept or invent metrics.

---

## Verified version timeline — December 24–25, 2026

Every version below links to the original hosted source SHA in the local/private bundle, with a GitHub archive counterpart indexed in [the revision mapping](docs/portfolio-history/VERSIONS.md). The original SHA is evidence, not a clickable public GitHub commit. Times are timestamps recorded by Git, not approximate chat message times.

| Version | Timestamp (UTC−06) | Original source SHA | Main change |
|:--|:--|:--|:--|
| v01 | 2026-12-24 12:30:28 | `3d25304643c6` | Initial editorial portfolio and approved case previews |
| v02 | 2026-12-24 12:58:13 | `24e14d119416` | Personal positioning, résumé and capabilities |
| v03 | 2026-12-24 13:10:32 | `5887352ef37c` | Creative portfolio showcase |
| v04 | 2026-12-24 13:24:32 | `53c3196efac2` | Interactive demo experiment and contact form |
| v05 | 2026-12-24 13:35:09 | `5af431859340` | Original captured sites and delivery form |
| v06 | 2026-12-24 13:43:52 | `78e693dc165c` | Restore client originals, add attribution and case stories |
| v07 | 2026-12-24 15:14:48 | `5751f20caeb7` | High-resolution previews and honest email fallback |
| v08 | 2026-12-24 15:23:19 | `4e7dbe74ec73` | Complete María portfolio presentation |
| v09 | 2026-12-24 15:31:09 | `656eb8513720` | Full-height original website preview and image sections |
| v10 | 2026-12-24 15:41:24 | `731366df6b98` | Prototype original motion replay |
| v11 | 2026-12-24 15:50:57 | `7ed263c2a793` | Local interaction restoration and Gmail compose |
| v12 | 2026-12-24 15:54:08 | `372c111b7a52` | Rollback interactive changes; preserve contact path |
| v13 | 2026-12-24 15:58:47 | `2b887d4dee4d` | Project technology cards |
| v14 | 2026-12-24 16:09:31 | `c847222e1cf9` | Personal-brand narrative and project storytelling |
| v15 | 2026-12-24 16:14:39 | `f1e7145218a4` | Add Maryland DTF, Sedra and SADINT creative designs |
| v16 | 2026-12-25 01:18:41 | `7e6a1d0194fa` | Retrospective low-fidelity wireframes |
| v17 | 2026-12-25 01:24:56 | `aa4ef04438de` | Toolkit section |
| v18 | 2026-12-25 01:30:10 | `b10acbd403a8` | Corporate default filter and official logo assets |
| v19 | 2026-12-25 01:32:35 | `d03807aa3b50` | Google Cloud, Gemini and NotebookLM |
| v20 | 2026-12-25 01:39:27 | `b6fcc9303836` | Expanded toolkit and multidisciplinary positioning diagram |
| v21 | 2026-12-25 01:43:34 | `26a1aa84b6d4` | Analytics toolkit: Google Trends |
| v22 | 2026-12-25 01:51:57 | `96fb42697fe5` | Project UX dossiers: personas, journeys and design palettes |
| v23 | 2026-12-25 02:02:50 | `e728017cc89f` | Independent redesign audits and strategy |
| v24 | 2026-12-25 02:23:13 | `de102ae2dc7e` | Distinct full-page redesign concepts |
| v25 | 2026-12-25 02:32:52 | `b44937c1493e` | Align concept journeys, palettes, personas and disclosure |
| v26 | 2026-12-25 07:50:25 | `3c2c3b80ad55` | Project typography dossiers and updated concept thumbnails |
| v27 | 2026-12-25 08:19:14 | `78cc7b09b009` | Information architecture refinement experiment |
| v28 | 2026-12-25 08:26:59 | `974838e92e35` | Restore original homepage; retain refined project views |
| v29 | 2026-12-25 08:32:24 | `b7bddb8cc2a5` | Fix project-opening scroll restoration |
| v30 | 2026-12-25 08:39:20 | `355ad6a6d454` | WORKCORP before/after and homepage refresh behavior |
| v31 | 2026-12-25 08:46:38 | `7e2c7b435d33` | Nexotrazo wordmark, mark and favicon |
| v32 | 2026-12-25 08:51:52 | `34747cdd743c` | Viewport-responsive hero and card framing |
| v33 | 2026-12-25 08:55:52 | `91a2d92069ab` | Fix footer logo flash during initialization |
| v34 | 2026-12-25 08:59:19 | `d4a0ad3cd5dc` | Animated Nexotrazo loading introduction |
| v35 | 2026-12-25 09:04:16 | `2a34d163c495` | Restore animated hero showcase and pointer interaction |

### Detailed chronological evolution

#### v01 — Initial editorial portfolio and approved case previews

Initial static HTML/CSS/JS, project records, reusable project cards, hash routing, case previews, filter buttons, and dark palette. The first curated site intentionally excluded some review-stage designs. Original client material was not treated as authored platform code.

#### v02 — Personal positioning, résumé and capabilities

Add professional positioning, skills, process, employment and motion-study sections; tailored résumé and profile data. Separate broad UX, engineering and automation capabilities from specific case evidence.

#### v03 — Creative portfolio showcase

Include the approved creative design gallery. Present the freelance work as a design contribution; retain original ownership and avoid client contact details.

#### v04 — Interactive demo experiment and contact form

Remove All/Featured buttons; add category-specific filtering, interactive demo prototypes, contact fields and archive reference options. The uniform rebuilt demos later caused a fidelity problem.

#### v05 — Original captured sites and delivery form

Integrate locally saved original HTML captures and assets instead of treating rebuilt templates as delivered work. Try a FormSubmit endpoint after collecting name, email/phone and message. Local client forms/widgets remain disabled. Do not publish these raw archives publicly.

#### v06 — Restore client originals, add attribution and case stories

Restore the actual detail and fencing design context; add Ceramic Enthusiasts with credited original authorship and include other approved originals. Consolidate projects and aliases; add challenge, approach, validation, outcome and role notes. Live links remained an issue for the next feedback.

#### v07 — High-resolution previews and honest email fallback

Increase thumbnail and creative image resolution; remove external live-site route from the project experience. Try a configurable Google Apps Script relay only if configured, with an explicit fallback. Do not claim inbox delivery without an actual received message.

#### v08 — Complete María portfolio presentation

Remove PDF viewer controls; present the complete permitted María design in coherent sections, rather than an incomplete crop. Retain high-quality web and creative assets and exclude private contact information.

#### v09 — Full-height original website preview and image sections

Introduce section-based full-size image captures and a scaled local website canvas prototype, with full-height iframe measuring and viewport freezing. Address blur and the desire for an in-portfolio scroll rather than external navigation.

#### v10 — Prototype original motion replay

Attempt to replay retained Duda/Elementor motion metadata, reveals and parallax in the captured sites; introduce a separate motion module. Original server-side integrations and platform scripts are not reconstructed. Contact remains an independent concern.

#### v11 — Local interaction restoration and Gmail compose

Experiment with anchor mapping and demo-only actions/booking dialogs plus parallax, and use Gmail compose as direct contact. Demo actions must not contact a real business. User reported missing original interactions and motion; fidelity was still imperfect.

#### v12 — Rollback interactive changes; preserve contact path

Roll back the new website interaction behavior toward the earlier preview experience; retain the direct email contact improvement. Archived motion/interaction files may remain in source but are not evidence every effect is live. Verify the actual route and preview behavior, not just files.

#### v13 — Project technology cards

Add project-specific technologies and descriptions, tags on cards and motion-friendly presentation. Distinguish actual original implementation from the tools used to prepare the portfolio.

#### v14 — Personal-brand narrative and project storytelling

Reframe the professional brand around design, problem-solving, engineering and strategy. Expand natural narrative and project timelines (brief, implementation/design, review and handoff). Describe low-budget business scope without inventing analytics, exact conversion results or dates.

#### v15 — Add Maryland DTF, Sedra and SADINT creative designs

Use provided Figma exports to incorporate Maryland DTF, Sedra and SADINT as freelance/creative design contributions. Add selectable design views, high-resolution sectional exports and accurate credit; distinguish compact and expanded frames.

#### v16 — Retrospective low-fidelity wireframes

Add a wireframe renderer and annotated low-fidelity sketches for case studies. Label them retrospective reconstructions, not artifacts created at the time of original work; connect annotations to visible layout decisions.

#### v17 — Toolkit section

Create a categorized toolkit showcase, initially with extracted icon sprites; add Miro and existing requested design, AI, delivery tools.

#### v18 — Corporate default filter and official logo assets

Replace screenshot-like icons with separate brand assets; Corporate becomes deterministic default after page refresh. Keep Lifestyle, Services and Creative filters without All or Featured.

#### v19 — Google Cloud, Gemini and NotebookLM

Add the requested Google Cloud, Gemini and NotebookLM tools using individual brand assets and source documentation.

#### v20 — Expanded toolkit and multidisciplinary positioning diagram

Expand tools to include Spline, OpenAI API, Cursor, LangChain, Python, PostgreSQL and related platforms. Add the interactive positioning diagram linking UX/UI, engineering and business strategy through problem-solving, supported by AI and automation.

#### v21 — Analytics toolkit: Google Trends

Add Google Trends to complete the requested analytics/research group.

#### v22 — Project UX dossiers: personas, journeys and design palettes

Add project-specific colors, proposed audience personas and journey stages with an expandable UX dossier. Treat persona and outcomes as hypotheses unless validated by primary research.

#### v23 — Independent redesign audits and strategy

Audit SADINT, Maryland DTF, AAA Tree Service and Table 4 One. Add redesign strategy, identified issues and validation criteria as independent concepts, separate from earlier client delivery.

#### v24 — Distinct full-page redesign concepts

Replace similar-looking partial concepts with distinct standalone full landing-page studies, separate CSS/JS per concept with shared utilities; use appropriate imagery, structure and actions for each industry.

#### v25 — Align concept journeys, palettes, personas and disclosure

Clearly label independent redesign work; align updated personas, journeys and colors with proposed solutions. Remove unsupported animated-layout options; show original and redesigned work in separate views and explain the problem being solved.

#### v26 — Project typography dossiers and updated concept thumbnails

Document type families and scale across projects and generate new thumbnails for the recent redesigns. Mark measured/observed values and estimates according to data provenance; do not substitute portfolio type for original project type.

#### v27 — Information architecture refinement experiment

Test an alternate multipage information architecture and progressive disclosure to reduce clutter. Separate Work, About, Capabilities and Lab pages; reorganize projects and disclosure panels. The owner disliked the changed homepage.

#### v28 — Restore original homepage; retain refined project views

Rollback the homepage/navigation to the approved single-page hero and sections while retaining the improved case-study views: summary, controlled preview, attribution and expandable design process. Preserve Corporate default.

#### v29 — Fix project-opening scroll restoration

Fix inherited scroll causing project detail to open near the lower accordion area. Reset scroll before/after render, focus the new heading without scroll, guard delayed route restoration.

#### v30 — WORKCORP before/after and homepage refresh behavior

Classify WORKCORP as a delivered redesign; add original website reference and before/after rationale; do not claim authorship of baseline. On refresh reset non-project homepage anchors to top while retaining direct case and contact-sent routes.

#### v31 — Nexotrazo wordmark, mark and favicon

Implement approved custom Nexotrazo identity (lime interlocking mark + light wordmark, responsive small mark and favicon). Replace header/footer lockups, reuse existing identity color system.

#### v32 — Viewport-responsive hero and card framing

Fit the hero within available viewport rather than a fixed-height artboard. Use container-size typography, viewport-height budget, responsive grid, measured sticky-header height and mobile stacking. Keep emphasis and both calls to action readable.

#### v33 — Fix footer logo flash during initialization

Fix duplicate logo flash: header and footer appeared adjacent while main was empty. Reserve initial main height and hide the footer until main renders; keep normal footer after load.

#### v34 — Animated Nexotrazo loading introduction

Add a short original CSS/SVG logo introduction: two mark shapes assemble, wordmark reveals, fade to the loaded page. Include skip, timeout and reduced-motion. Measured in browser: curtain removed after about 1.6 seconds on normal load.

#### v35 — Restore animated hero showcase and pointer interaction

Restore interactive hero stack after responsive CSS overrode hover transforms. Separate continuous translation/rotation from responsive placement; pointer tilt, fan and focus, pause/resume, visibility-aware animation. Check links and preserve layout. No original client site animations were re-enabled by this change.


## Continuing development — v36

**v36 · Hero-only homepage previews — December 25, 2026, 14:09:31 (UTC−06:00).** User noticed strips of the next website section at the bottom of stacked hero cards and Selected Work thumbnails. Measured hero boundary pixels for ten website/concept previews; added a proportional, overflow-hidden CSS crop that keeps full-width source content, navigation and calls to action. No bitmap edits, case-study capture changes, contact changes or motion redesign. Desktop browser preview verified all four category filters and crop geometry; published privately. Compact-device visual QA remains pending.

- Original hosted source: `a26b44122d9aa38f132e7b06b2a0df25f51b59b8`.
- [Public-safe v36 source checkpoint](https://github.com/CarlosMElliot/my-portfolio-rev/commit/e25d208d493a941097a1f3aca80911513444f957) · [Continuing archive branch](https://github.com/CarlosMElliot/my-portfolio-rev/tree/archive/portfolio-source-current).
- The previous v01–v35 archive branch and original v01–v35 private recovery bundle are unchanged.

### v37 — Typography as a semantic design system

**December 25, 2026, 14:27:21 (UTC−06:00).** Replaced the typography inventory-first UI with semantic specimen boards in all 12 project case records. Independently measured 12 web variants, 385 role/location/type combinations at 1348 px and 375 px preview-frame widths, and 30 actual PDF text excerpts with page and point measurements. Specimens identify use, actual text, declared type family, weight/style, line height, responsive sizes, and local font assets when available. Desktop/compact and redesign/earlier toggles remain independent. Complete measured inventory remains collapsible. PDF examples use illustrative fonts, not inferred originals. No original client layout or contact form altered. Browser preview verified Loud Looks Studio specimen board/compact toggle and SADINT version toggle; all 12 project renderers passed syntax/static checks. Private deployment succeeded; full physical-device visual QA remains pending.

- Original hosted source: `94749cdf1ee2aa8fbb1193147fc2c7aec5ab600c`
- [Public-safe v37 source checkpoint](https://github.com/CarlosMElliot/my-portfolio-rev/commit/741b5d250755ac85044e8fe6bdfdaeff6724d1a2); detailed original-site excerpts, client exports, and font binaries remain private.
- [Typography evidence and implementation](docs/portfolio-history/TYPE-USAGE.md).

## Lessons, bugs and rollbacks worth remembering

| Finding | Why it mattered | Decision / lesson |
|---|---|---|
| HTML-to-Figma plugins required payment; imported HTML was misaligned and stripped assets | Paying for conversion was incompatible with the constraint and did not guarantee fidelity | Use local captures and screenshots as reference; export actual creative frames instead of rebuilding every old web page in Figma |
| Local typography differed | Browser computed font names do not guarantee font files load, and offline CSS/url paths may fail | Inspect `document.fonts`, computed font stacks, weights, CORS/local files; distinguish observed type from unavailable font data |
| Template-like rebuilt demos looked similar and changed originals | Original design evidence was damaged; the viewer could mistake new patterns for client work | Restore approved original references; separate independent redesigns and record actual scope |
| Ceramic initially omitted; original credit required | Attribution and consent matter more than project count | Include after the owner confirmed contribution/permission; retain Design On My Mind credit and explain collaborative role |
| María presentation cut off; PDF controls cluttered the narrative | An incomplete export weakens design evidence | Export every permitted section and present the entire flowing banner, no PDF viewer chrome; redact phone/email |
| FormSubmit claimed success but inbox activation never arrived | A success message is not proof of delivery | Remove unverified submit claims; direct Gmail compose/copy address/email-app fallback is honest. Genuine server delivery is future work |
| Attempted replay of original website motion and buttons did not meet expectations | Local captures lack proprietary runtime, widgets and server integrations | Archive the experiment, revert as requested; do not promise native behavior. Animate the portfolio's own showcase |
| Overcomplicated v27 homepage | Progressive disclosure was useful at project level, but moving core profile sections changed approved hierarchy | v28 restored the single-page hero and kept redesigned case detail pages |
| Project route opened at bottom | Fragment/history restoration carried old scroll position into the next view | v29 resets scroll, focuses heading with preventScroll and guards the next frame |
| Home refresh restored Work section | First impression was inconsistent | v30 replaces non-project refresh hash with home, without breaking deep links |
| Hero clipped at zoom | Fixed dimensions pushed CTAs below visible area | v32 uses viewport/container-relative sizing and normal-flow fallback; do not force illegible all-content fit |
| Logo showed twice | Header and footer rendered before the empty app root acquired content | v33 hides footer while main is empty and reserves viewport height |
| Loader risked becoming dead time | A long blocking animation discourages recruiters | v34 uses short CSS/SVG intro, readiness/timeout/skip; no additional runtime library |
| Cards stopped responding | CSS cascade introduced identical base and hover transforms | v35 uses distinct independent translation/rotation, pointer-responsive perspective, controlled lift and pause |

## Project catalog and truthful scope

| Project | Category | Scope shown |
|---|---|---|
| WORKCORP Nicaragua | Corporate | Delivered client website redesign; original website is baseline, not Carlos's original work |
| Loud Looks Studio | Lifestyle | Agency Duda web design and implementation |
| Barry Helm | Lifestyle | Agency Duda web design and implementation |
| Territory Fence | Services | Agency Duda web design and implementation; restored original reference |
| Table 4 One | Lifestyle | Original agency work plus separately labeled redesign concept |
| Ceramic Enthusiasts | Services | Collaborative design; original credit retained with permission |
| 3D Kingdom Services / Detail Lab | Services | Original agency work; earlier demo alias normalized |
| AAA Tree Service | Services | Agency original plus separately labeled redesign concept |
| María — Portfolio redesign | Creative | Freelance portfolio design contribution; permitted visuals, private contact information excluded |
| Maryland DTF | Creative | Freelance design contribution in Figma; independent full landing-page redesign proposal |
| Sedra — Developer portfolio | Creative | Freelance design reference; original identity, credentials and illustrations not claimed as Carlos's |
| SADINT — Redesign concept | Creative | Collaborative redesign concept only; original credit preserved; independent exploratory redesign |

## Quality gates and ongoing roadmap

- **Regression test before each publication:** Logo shows once on load; intro exits; reduced motion skips; hero links visible; corporate default persists on refresh; click each exposed project; detail starts at top; next project and back links; original vs proposed views correctly labeled; no broken media on deployed site; accordions keyboard-accessible; email compose opens without false success; mobile/iPad/landscape/zoom; no layout overflow or unnecessary movement.
- **Future improvements:** validated recruiter usability study; real analytics only after consent/requirements; honest automated contact integration with end-to-end inbox confirmation if needed; automated cross-browser smoke tests; audit third-party artwork and attribution before broad public launch; add future AI/automation projects as actual evidence becomes available; versioned catalog of new cases.
- **Maintenance discipline:** retain no credentials in source; keep NDA assets and raw client exports private; public archive branches are read-only reference by convention, new work should be committed on feature branches. Use tagged checkpoints or a branch per milestone; never rewrite shared history solely to “clean up” failed experiments.
- **What remains uncertain:** no complete verbatim prior assistant transcript; no independent evidence of recruiter performance or conversion uplift; original platform animations and actual lead delivery are not claimed; not all historical visuals are licensed for public redistribution. These are explicit limitations, not hidden defects.

## Security and privacy

The portfolio is static and avoids server-side forms, account systems and data storage at v35. Security still matters for client asset protection, public Git history, browser rendering, isolated previews and hosting policies. The [security audit and hardening roadmap](docs/portfolio-history/SECURITY-AUDIT.md) records existing safeguards, pending controls and verification limits. Use the [security reporting policy](SECURITY.md) for concerns; do not disclose private information publicly.

## Documentation map

| File | Purpose |
|---|---|
| [SECURITY.md](SECURITY.md) | Reporting policy and responsible handling |
| [SECURITY-AUDIT.md](docs/portfolio-history/SECURITY-AUDIT.md) | Threat model, current safeguards, findings, proposed controls and security release checklist |
| [VERSIONS.md](docs/portfolio-history/VERSIONS.md) | All 36 source SHA / archive SHA pairs, timestamp, observed file changes, rollback and version rationale |
| [version-index.json](docs/portfolio-history/version-index.json) | Machine-readable version mapping |
| [FEEDBACK.md](docs/portfolio-history/FEEDBACK.md) | Chronological development conversation, feedback, decisions, accepted/rejected suggestions and unresolved questions |
| [PORTFOLIO-UX.md](docs/portfolio-history/PORTFOLIO-UX.md) | The portfolio's own UX case study, personas, journeys, hypotheses and validation plan |
| [IMPLEMENTATION.md](docs/portfolio-history/IMPLEMENTATION.md) | Detailed developer handbook and code patterns, technology, responsive/motion behavior, publish and rollback steps |
| [PROJECT-SYSTEMS.md](docs/portfolio-history/PROJECT-SYSTEMS.md) | Project-by-project palette, type family/size details and concept distinction from actual source |
| [Wireframes](docs/portfolio-history/wireframes/) | Four annotated retrospective images |
| [Public-safe source history](https://github.com/CarlosMElliot/my-portfolio-rev/tree/archive/portfolio-source-v01-v35) | Individually recoverable source checkpoints for v1–v35; complete original source and media remain private |

**Maintainer:** Carlos Mercado / Nexotrazo. Keep this README and revision ledger current as new cases, tests and designs are added.

---

## Complete available conversational decision history

Below is the ordered feedback record for the available project conversation. This is intentionally normalized rather than a literal dump of speech-to-text errors and private attachments. See the standalone [feedback ledger](docs/portfolio-history/FEEDBACK.md) for the same evidence and maintained decision list.

| # | Carlos's request, observation or confirmation | Action / result / learning |
|---:|---|---|
| 01 | I have websites I made for companies at ZING using Duda. Extract them into Figma as a reference base and create a personal interview portfolio. | Start with existing work, define scalable structure, choose original Framer-inspired motion and professional identity. |
| 02 | Make it realistic, personal, interactive, 3D and motion-rich; include face/photos, case scenarios and UI assistance. Initial design DNA/color direction is open. I need to move quickly (2–3 hours). | Set no-cost, iterative design constraint; create an editorial portfolio rather than a literal copy of a reference. |
| 03 | The HTML-to-Figma plugin requires payment; I cannot pay for it or Figma. How can I import the extracted file into Figma? | Avoid paid conversion. Use local export/screenshot references; do not require editable Figma conversion to build the portfolio. |
| 04 | I hit a roadblock — can I extract manually or use a free workaround? | Choose browser-based capture and local assets over paid plugin. |
| 05 | Supported types: H2F, HTML, HTM, ZIP, MHTML, MHT and email archives. | File support does not imply rendering fidelity; inspect actual export. |
| 06 | Shared multiple screenshots of import/export problems. Saved HTML opens with no images/resources; Figma is empty and misaligned. | Identify missing relative/shared assets and offline CSS/runtime limitations. |
| 07 | I still want copy/paste from other builders, without spending more tokens or money. | Capture the rendered designs once and separate evidence from editable source; avoid repeated import attempts. |
| 08 | Let's work with screenshot references and see how it goes. | Accept a screenshot-first workflow. |
| 09 | Good full-page capture; should images go in independent PC folders or Figma? Can Stitch convert to Framer later? | Store repeatable local project folders; later tools optional, not prerequisites. |
| 10 | I have A01BERRYHELM with only a desktop image; mobile screenshot cuts off. No project text yet. | Do not fabricate mobile views or project information. Use available desktop evidence and add metadata in steps. |
| 11 | Give me JavaScript console code to isolate other Duda sites and extract screenshots. | Browser/DOM capture workflow; operate on saved user-authored material. |
| 12 | It works! Can we remove all parallax from the site? | Temporarily neutralize motion for clear, complete static capture. |
| 13 | Saved complete HTML now shows everything; original JS/parallax disabled. Should I take screenshot and complement it with animated HTML? | Preserve screenshot for fidelity and HTML for local review only; clarify which original functionality survives. |
| 14 | Why is local font different from the original? | Compare loaded font list and computed font stack/weights/sizes. Local saving may lose font binaries or URL access. |
| 15 | Ran console.table over document.fonts: family, weight, style, status. | Useful diagnostic, not proof that all fonts have downloaded. |
| 16 | Ran console.table for nav anchors/headings/buttons: text, computed fontFamily, fontWeight and fontSize; sent screenshot. | Inspect visible elements, compare CSS and loaded font resources. |
| 17 | Is my head here? Pasted enormous exported HTML head with extension-injected overlay and Duda preview metadata. | Identify the actual head and extraneous injected capture UI. Do not reuse extension overlays or private preview URLs in public docs. |
| 18 | Update the original whole thing for me (another exported head). | Clean local archive pragmatically, preserve original capture separately. |
| 19 | Most saved complete websites still do not show original elements. | Recognize the limits of static save, fonts, assets, runtime state. Avoid pretending complete offline behavior. |
| 20 | Extension saves embedded HTML, not separated images/fonts like Chrome complete save. | Extract embedded resources, use logical hierarchy, avoid stuffing output into one unreadable file. |
| 21 | Code is too messy; separate images, font, HTML as a programmer would document. | Organize source/assets by project, CSS/JS/image/font; preserve provenance. |
| 22 | I'll send zip of all saved websites; can you restructure everything correctly? | Agree to organize and validate material supplied by the owner, not fetch protected or NDA work. |
| 23 | Here are all the projects I can share; some are low-budget designs, others excluded under NDA. Evaluate whether this is appropriate for 2–3 years experience. | Curate, select strongest cases, audit and document permission, avoid confidential projects. |
| 24 | Remove ZING-powered footer logos from presentation crops/code so employers don't mistake my work as copied. | Crop promotional strip for presentation where authorized; keep underlying affiliation/credit in the role notes and unchanged private originals. Do not erase legally required attribution. |
| 25 | Evaluate, teach, correct and make a portfolio scalable for future cases. | v1 static portfolio starter and private organized project archive; data-driven cases. |
| 26 | Shared GitHub repository; position me as multidisciplinary designer/developer and problem solver, not just full-stack. Add résumé, LinkedIn, personal email, About and 3D/automation/motion graphics. | v2 professional positioning, skills, experience, résumé, contact and original motion study; bio reframing. No invented qualifications. |
| 27 | Confirmed: I will upload a portrait. | Replace provisional CM placeholder when valid portrait available. |
| 28 | Use my supplied portraits creatively: edit light, crop, contrast, backgrounds and angle to fit current palette. | Use approved portrait asset for About; avoid unnecessary edits to identity. |
| 29 | Love the professional direction. Audit freelance work outside web design, portfolio redesign, rebranding and Figma projects. | Evaluate supplied Figma links; later add export-based design evidence. One link was duplicated; no duplicate project. |
| 30 | Confirmed: permission for María's cropped design, publicly, without her private contact information. | v3 creative work, later full permitted banner. |
| 31 | Confirmed: my SADINT contribution was redesign concept only. | Preserve developer credit; do not claim original programming. |
| 32 | Remove All/Featured buttons; keep other filters. Want visitors to navigate through real designs, see PDFs/documents, not just static preview; add simple email contact, refine weaker work, make interactive. | v4 experiment: category-only filters, local interactive demos, contact form. Not all demo changes satisfied original fidelity. |
| 33 | Are we good? What else do you need? | Clarify remaining inputs and blockers rather than requesting vague context. |
| 34 | Turn ended; what does “add more context to continue” mean? | Resume using current evidence; no extra context needed unless specific permission/export missing. |
| 35 | Provide updated portfolio link. | Hosted preview link for review and iterative feedback. |
| 36 | Want standard contact form with visitor name, phone or email, message sent straight to Gmail, free. Initial six projects: missing Ceramic? Why are detail/fence demos altered and all websites looking the same? | v5–v6 restore original captures, contextual fidelity, truthful project records; attempt no-cost form relay; reconsider omitted Ceramic. |
| 37 | Confirmed: contributed to Ceramic design and have permission, with original attribution. | Include case and credit. |
| 38 | Confirmed: use the portfolio Gmail address. | Keep owner-approved preferred contact; this public ledger does not reproduce the address. |
| 39 | Detail/Lab thumbnail okay but restore original website; remove “View archive capture”; make case studies longer, explain initial online presence, low budgets, leads, testing and client choice not to continue SEO/analytics. Freelance redesigns mostly design collaboration, majority agency work implemented by me. | v6–v7 original visual references, detailed scope/challenge/approach/review/outcome, alias normalization. Do not invent quantitative results or claim all cases gained leads. Document actual scope and limited ongoing optimization. |
| 40 | Remove open live website; use hosted/internal previews. Contact success message appears but no emails arrived. | Remove external live action, investigate FormSubmit activation, use truthful non-delivery fallback. |
| 41 | Confirmed: never received the activation email. | A form cannot be called delivered just because frontend says success. v7 and later direct-contact evolution; genuine integration remains future task. |
| 42 | This is María's portfolio redesign; previews are too blurry. | Increase visual quality and accurately name the freelance scope. |
| 43 | María PDF is incomplete/cut off; include all sections. Don't show open PDF, zoom or page numbers; show full portfolio banner. | v8 full-length permitted presentation, no PDF viewer chrome. |
| 44 | Like the banner presentation. Can we apply scrolling center-banner previews to all web projects and keep high quality? | v9 screenshot sectioning + full-height local preview experiment. |
| 45 | Can we preserve original parallax and animation? | v10 motion replay experiment based on captured metadata; do not claim proprietary runtime or actual integration restored. |
| 46 | Restore animations for all websites except María; form still doesn't send — worth keeping? | Try motion replay while isolating contact; direct compose is a lower-maintenance, verifiable contact path. |
| 47 | Email Carlos click isn't opening; original appointment buttons and mountain hover/parallax don't work. What happened to motion? | v11 Gmail compose and local interaction simulation (demo-only, not contacting original clients). Original fidelity incomplete. |
| 48 | On second thought restore previous static versions; preserve functional contact change only, leave projects static as before. | v12 rollback of interactive modifications, maintain email contact. This decision does not ban motion in the portfolio's own hero and branding. |
| 49 | Audit portfolio gaps; add technology per project, animate if appropriate. | v13 contextual tech cards; distinguish actual project tech vs skills. |
| 50 | Add personal-brand recommendation; skip recommendation #3 because no project yet. Improve human case-study storytelling and timelines. Missing Maryland, Sedra and SADINT Figma links. | v14 strengthen profile / story timeline; request actual exports. |
| 51 | Confirmed: will upload three PDF/PNG exports after Figma access/rate limits. | Free export path, no paid plugin. |
| 52 | Uploaded requested Figma exports. | v15 add all three creative cases with rendered frame views, permission and contribution caveats. |
| 53 | Can we create rough sketches / low-fidelity frames with arrows and design decisions based on original designs? | v16 retrospective wireframes, clearly documented as reconstruction. Do not imply original ideation evidence existed before work. |
| 54 | Resume. | Continue planned implementation; preserve version context. |
| 55 | Add a section for tools I use, and Miro (“Mirror”). Provided screenshot with Figma, Framer, Clarity, Copilot, Claude Code/Cowork, Notion, ClickUp, Jira. | v17 toolkit section. Tool competence remains owner-reported/ongoing learning, not proof that each was used in each project. |
| 56 | Corporate must remain default after refresh. Tool icons look like cutouts; use actual brand icons. | v18 deterministic Corporate initial state and separate brand icon artwork. |
| 57 | Add Google Cloud, Gemini, NotebookLM with actual branded icons. | v19 additional tools. |
| 58 | What else should I know? | Recommend complementary UX, analytics, AI, cloud, engineering and testing tools; do not portray every tool as installed. |
| 59 | Add suggested first list items; Spline; OpenAI API, Cursor, LangChain, Python, PostgreSQL; love the diagram, can we implement it? | v20 expanded toolkit and interactive multidisciplinary diagram showing overlapping design, engineering, strategy and problem-solving. |
| 60 | Add one more tool to Analytics & Research. | v21 Google Trends. |
| 61 | Each web project should have its own color scheme, user journeys and personas. | v22 per-project UX dossiers, proposed rather than researched personas/journeys. |
| 62 | Audit SADINT, Maryland DTF, AAA Tree Service, Table 4 One; suggest revamped design matching business trends/journey. | v23 independent redesign audits, business rationale, friction and criteria. |
| 63 | New designs aren't complete landing pages; they all look similar. Need more modern, appealing and distinct work. | v24 four different full-page concepts, unique typography/layout and service priorities; shared utility only. |
| 64 | Are these labeled redesign? Remove animated-layout option if not animated. Align personas, journeys, colors, explain problems solved. | v25 accurate concept labels, dedicated redesign UX data and separate original/preview. Remove unsupported affordance. |
| 65 | Mention every font family and size in every project. Replace old thumbnails with recent redesign thumbnails. | v26 typography measurement at desktop/compact widths, Figma/PDF data limitations and new concepts cover previews. |
| 66 | Resume. | Complete pending typography and visual changes. |
| 67 | Is project showcase too cluttered? Are elements positioned and organized on individual pages? | Recommend clearer hierarchy and progressive disclosures, not merely less information. |
| 68 | Approved refinement; save restore version for rollback. | v27 explore separate top-level pages and reorganized detail sections. v26 remains recoverable. |
| 69 | Not good; restore hero as before. Only preserve the project-view improvements. | v28 single-page homepage restored, project progressive disclosure retained. |
| 70 | How about this combination? | Combine approved hero with improved individual case views. |
| 71 | Opening a project sends me directly to “Explore the design process” near bottom. | v29 scroll/route correction. |
| 72 | WORKCORP is a redesign; here is original website. | v30 clearly label delivered redesign and baseline, add before/after rationale; no claim of original ownership. |
| 73 | Refreshing homepage sends me back to selected work. | v30 conditional refresh reset to hero, deep link cases still resolve. |
| 74 | Can I use Nexotrazo brand instead of my personal name? Create logo first and show before upload. | Present brand concept first; personal name remains visible in positioning. |
| 75 | Love it, implement and commit. | v31 approved vector wordmark, compact mark, favicon. |
| 76 | Fit all hero elements into viewport regardless of browser zoom, preserve hierarchy; is right project image good enough size? | v32 fluid hero height/width, container scale, desktop or stacked mobile and compact controls. Initial visual hierarchy remains; scroll naturally if viewport cannot fit legibly. |
| 77 | Why logo shows twice on refresh? Sent recording. | v33 confirmed footer jumped up while main empty; fix footer hiding and reserve initial space. Actual browser checks found footer hidden during empty state, correctly placed after render. |
| 78 | When loading, animate logo with motion graphics. | v34 original mark assembles in center, wordmark reveals and dissolves, about 1.6 seconds. Built-in reduced-motion skip and timeout prevent obstruction. Verified normal load, removal and ready hero. |
| 79 | Why isn't hero project card animated? Screenshot of three previews. | v35 responsive CSS overrode earlier hover transforms; restore hover fan/tilt, independent float, small pause control. Verified animation states and direct visual click; no client interactions changed. |
| 80 | Document this entire design process in README, timeline, all comments/version mistakes/rollbacks, personas/ideation/journey, wireframes images, code syntax, step-by-step, palette/type/responsive and archive versions to GitHub. | Current documentation milestone. 35 exact original commits recovered; 35 public-safe archived source snapshots, private complete recovery bundle, four portfolio-specific wireframes and detailed technical/UX documentation. Keep updating after v35. |
| 81 | How about the security aspect? | Security source and privacy audit documented separately from deployment; limitations and proposed hardening recorded. No site change made. |
| 82 | Hero stack and Built for real businesses preview frames show unwanted lines of the next section; show the hero artwork only. | v36 measured responsive crop windows in the two homepage surfaces. Original source screenshots remain intact. Tested desktop gallery filters, privately deployed, archived two source changes. |
| 83 | Typography inventory lists font families and sizes but does not show where each size is actually used; use a visual industry-style hierarchy. | v37 semantic specimen boards, source text and responsive measurements; full inventory retained, PDF units disclosed, no client design modifications. |

