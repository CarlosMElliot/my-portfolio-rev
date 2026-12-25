# Nexotrazo implementation handbook

[Back to README](../../README.md) · [UX case study](PORTFOLIO-UX.md) · [Version history](VERSIONS.md)

This handbook explains the architecture that evolved through v35, not a promise that inactive historical integrations are functional. Code examples are exact or condensed patterns from the v35 source; the [archive branch](https://github.com/CarlosMElliot/my-portfolio-rev/tree/archive/portfolio-source-v01-v35) contains the full portfolio-authored source implementation for every historical checkpoint. The private recovery archive contains exact source history with permitted original assets and earlier captures; do not distribute it publicly wholesale.

## 1. Technology decisions

| Technology | Actual implementation and reason |
|---|---|
| HTML5 | Semantic document shell, sticky header, navigation, main/footer, buttons and links; no framework dependency |
| CSS3 | CSS variables, Grid/Flexbox, responsive container and viewport units, clamp, aspect-ratio, data/visual state classes, z-index and 3D transforms |
| Vanilla JavaScript | Data catalog templates, hash routing, DOM events, user-defined filters, accessible disclosures, contact, animation lifecycle |
| SVG | Original Nexotrazo mark, wordmark and favicon; vector geometry does not blur on zoom |
| WebP / JPEG / PDF | High-resolution allowed visual captures, concept thumbnails, creative design sections, résumé |
| Git/GitHub | Source history and public-safe checkpoints, non-destructive rollback via new commits |
| Static hosting | No runtime build or required database/server; original private site source/deployment is separate from this repo |
| Python / Node.js | File organization, asset/doc preparation, source inspection, local server / syntax and data checks; not runtime backends |
| Browser devtools | Computed styles and font diagnostics, visual QA, direct route and motion checks |
| Figma / Duda | Original project references and exports, not required runtime dependencies |

The **toolkit section** lists tools Carlos uses or explores; that does not mean this portfolio is an OpenAI API integration, a Spline scene, a PostgreSQL app, a Next.js site or a Framer file. The hover scene uses CSS perspective, not WebGL.

## 2. Set up a local working copy

### Public-safe, source-only history

```bash
git clone https://github.com/CarlosMElliot/my-portfolio-rev.git
cd my-portfolio-rev
git fetch origin archive/portfolio-source-v01-v35
git switch -c study-v35 origin/archive/portfolio-source-v01-v35
python -m http.server 8000 --directory dist
```

Open `http://localhost:8000`. This archive intentionally omits original client HTML, image captures, résumé, personal photo, third-party logo files, host metadata, and redacts contact values. Some image paths therefore have no files in the public snapshot. Use only authorized replacements when reconstructing the complete experience; use the private recovery bundle if authorized to review full historical source.

### Recreate the exact privately preserved source

```bash
unzip Nexotrazo_Private_Source_History_v01-v35.zip
git clone Nexotrazo_Private_Source_History_v01-v35.bundle nexotrazo-private
cd nexotrazo-private
git log --reverse --oneline
git switch --detach 2a34d163c495d543066907cef90e5a59854c9edf
python -m http.server 8000 --directory dist
```

The Git bundle retains the original Git commit IDs. It is not a backup of authentication credentials, service storage or external systems. **Never push it unreviewed to a public repository**. Do not try historical client or test forms. The public repo's earlier root app can be served with `python -m http.server 8000` from its own branch without `--directory dist`.

## 3. Folder architecture and ownership boundaries

```text
dist/
  index.html
  css/
    style.css                # shared baseline, sections, base components, motion
    wireframes.css           # retrospective sketches
    tools.css                # toolkit groups
    positioning.css          # interdisciplinary diagram
    ux-dossiers.css          # palette, personas, journey
    revamps.css              # independent redesign presentation
    typography.css           # type dossiers
    refinement.css           # case study progressive disclosure
    brand.css                # Nexotrazo lockup
    hero-responsive.css      # viewport fit, interactive hero scene
  data/
    profile.js               # owner-approved content and contact
    projects.js              # central catalog
    wireframes.js            # annotated low-fi study per slug
    tools.js                 # tool repertoire (not necessarily dependencies)
    ux-dossiers.js            # original design UX hypotheses and colors
    revamps.js               # redesign case choices and criteria
    redesign-ux.js           # concept-specific updates to UX records
    typography.js            # family/weight/size measurements and references
  js/
    app.js                   # primary DOM renderer and hash route lifecycle
    wireframes.js            # shared sketch renderer
    positioning.js           # interactive problem-solving diagram
    ux-dossiers.js            # project system renderer
    revamps.js               # independent redesign study presenter
    typography.js            # type measurement presenter
    site-motion.js           # historical experiment; not current base preview
    site-interactions.js     # historical experiment; not client back end
  concepts/                  # 4 independent landing-page prototypes; custom CSS/JS
  demos/                     # legacy experiment/alias redirect
  assets/                    # approved media, illustrations, logo and tool icon sources
  originals/                 # preserved source for review, private only
  docs/                      # approved résumé content locally
```

Use stable path conventions. Source code is reusable; business captures are evidence, not templates to redistribute indiscriminately. Avoid embedding large base64 images in your source data. Use relative paths and file names without special characters. Code and archive must never contain secrets.

## 4. Discovery, capture and asset workflow (no paid import)

1. For projects the owner can share, collect desktop and mobile captures from the actual site or user-provided exports. Native browser screenshots and saved complete HTML are useful; do not assume “save complete” copies all runtime resources.
2. Preserve untouched originals in a private archive. Assess role, permissions, quality, project context and whether a presented screenshot includes an agency or third-party credit. Exclude NDA work and confidential assets entirely.
3. When motion prevents a full capture, temporarily neutralize animations/parallax locally and scroll through to ensure lazy assets load; keep the original separate. Do not submit forms or reconnect proprietary services.
4. Use DevTools to inspect the rendered font family, actual loaded font resources and sizes. A declared family does not prove the actual font file is loaded:

```javascript
console.table([...document.fonts].map(f=>({
  family:f.family, weight:f.weight, style:f.style, status:f.status
})));
console.table([...document.querySelectorAll('nav a,h1,h2,button')]
 .slice(0,20).map(el=>({
   text:el.innerText.trim().slice(0,40),
   font:getComputedStyle(el).fontFamily,
   weight:getComputedStyle(el).fontWeight,
   size:getComputedStyle(el).fontSize
 })));
```

5. Fix offline discrepancies only where assets are supplied/licensed. Check relative paths, CSS URL references, missing font binaries, lazy-loaded image or background styles. Export actual Figma frames as PDF or high-resolution PNG without paid plugins. Include all approved sections rather than letting viewer chrome dominate.
6. Prepare optimized WebP/JPG cards and sectional images, ideally a wide cover and separate high-resolution long-page panels. Keep aspect ratios and original typography, do not upscale a blurry screenshot merely to increase pixel count. Crop permitted promotional footer or personal contact imagery only with appropriate permission and retain required attribution.
7. Build catalog: record title, slug, category, known project role, original vs redesign, challenge, decisions, review, outcome and improvement opportunity.
8. Install no paid conversion tool or required package. Serve the static document and verify requests and assets in the browser.

## 5. Semantic shell and dependency order

The v35 shell declares viewport, theme, title, favicon, critical initialization rules and ordered stylesheet links. Data files load first, then presentation modules, then `app.js`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/hero-responsive.css">
  <script src="data/profile.js" defer></script>
  <script src="data/projects.js" defer></script>
  <!-- remaining data and renderer modules use their actual order in index.html -->
  <script src="js/app.js" defer></script>
</head>
<body>
  <a class="skip" href="#content">Skip to content</a>
  <header class="header">…</header>
  <main id="content" tabindex="-1"></main>
  <footer class="site-footer">…</footer>
</body>
</html>
```

The live implementation has additional modules and the original logo intro. Keep the order intentional: using `defer` preserves execution order after parsing and avoids blocking the entire body on each external script. Keep initial CSS critical enough to avoid footer flashes.

## 6. Data-driven content and case renderer

The actual catalog is a JS module assigned to `window.PORTFOLIO_PROJECTS`. A condensed illustrative entry (not an invented live client) follows:

```js
window.PORTFOLIO_PROJECTS = [
  {
    slug: 'example-project',
    name: 'Example project',
    category: 'Services',
    tag: 'Client website',
    type: 'Service business',
    color: '#445566',
    headline: 'A clear problem statement.',
    roleNote: 'Describe the actual individual contribution and attribution.',
    featured: false,
    // Add the actual project's capture/designViews fields used by the renderer.
    caseStudy: {
      challenge: 'What business or user problem was observed?',
      approach: 'What design response was delivered?',
      validation: 'What was actually reviewed or tested?',
      outcome: 'What evidence is available?',
      next: 'What remains to improve?',
      tools: ['HTML', 'CSS']
    },
    decisions: ['Clarify the primary user action.'],
    technologies: [
      { name: 'CSS', description: 'Actual layout styling', accent: '#445566' }
    ]
  }
];
```

Use an existing full record as schema reference, rather than copying this illustrative minimum into production. Each case's preview type and companion UX/type/wireframe entry must match its slug. Escape catalog-derived HTML before insertion:

```js
const esc = v => String(v ?? '').replace(/[&<>"']/g, c =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])
);
const img = (p, file='cover.webp') =>
  'assets/projects/' + encodeURIComponent(p.slug) + '/' + file;
```

Prefer `textContent` for plain text and controlled asset paths. Never insert untrusted raw HTML from customer data. Case cards use links, not clickable divs; screen readers receive descriptive labels:

```html
<a href="#project/example-project" class="mock one"
   aria-label="View Example project case study">
  <img src="assets/projects/example-project/cover.webp"
       width="1800" height="1170" alt="Example project website">
</a>
```

## 7. Filtering and navigation

The initial default and category list are intentionally deterministic. Do not store “all featured” in localStorage or reintroduce an unspecified filter.

```js
let isHome = false, filter = 'Corporate';
const categories = [...new Set(projects.map(p => p.category))];
function filtered() {
  return projects.filter(p => !filter || p.category === filter);
}
```

`updateGrid()` renders only matching projects, updates `aria-pressed` for the category buttons, and announces the count. `route()` resolves `#project/<slug>`, handles older aliases, and routes home anchor targets. Hash navigation works on static hosting without rewrite rules.

The scroll regression fix in v29 explicitly starts a project at its heading while retaining accessible focus:

```js
window.scrollTo({top:0,left:0,behavior:'instant'});
const casePage = root.firstElementChild;
const heading = casePage?.querySelector('h1');
if (heading) {
  heading.tabIndex = -1;
  heading.focus({preventScroll:true});
}
requestAnimationFrame(() => {
  if (root.firstElementChild === casePage)
    window.scrollTo({top:0,left:0,behavior:'instant'});
});
```

For v30, refresh resets homepage scroll to the hero while preserving direct project links and the contact-sent compatibility anchor:

```js
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const isReload = performance.getEntriesByType('navigation')[0]?.type === 'reload';
if (isReload && !location.hash.startsWith('#project/') &&
    location.hash !== '#contact-sent') {
  history.replaceState(history.state,'',
    location.pathname + location.search + '#home');
}
window.addEventListener('hashchange',route);
route();
```

## 8. Responsive visual system

Use CSS tokens for the common brand and visual hierarchy. Do not replace project palettes with the portfolio lime. The current home uses an editorial headline, normal-flow hero grid and a single reusable card scene.

```css
:root {
  --bg:#141614; --panel:#20231f; --ink:#f3f3e9;
  --muted:#a7ada2; --line:#3b4038; --acid:#e3ff79;
  --max:1320px; --radius:20px; --ease:cubic-bezier(.22,1,.36,1);
}
.hero {
  --hero-pad:clamp(16px,3.4svh,40px);
  --hero-available:calc(100svh - var(--hero-header-height,80px) - 2 * var(--hero-pad));
  min-height:calc(100svh - var(--hero-header-height,80px));
  grid-template-columns:minmax(0,1.04fr) minmax(0,.96fr);
  padding-block:var(--hero-pad);
  gap:clamp(20px,3vw,44px);
  align-items:center;
}
.hero-copy { min-width:0; container-type:inline-size; }
.hero h1 {
  font-size:clamp(2.8rem,min(15.2cqi,11.5svh),6.15rem);
  letter-spacing:-.075em; line-height:.91;
}
.hero-art {
  width:min(100%,610px,max(260px,calc(var(--hero-available)*1.12)));
  aspect-ratio:1.1;
  overflow:hidden;
}
@media (max-width:760px) {
  .hero { grid-template-columns:minmax(0,1fr); }
  .hero-art { width:min(100%,540px); aspect-ratio:1.14; }
}
```

The measured header height updates `--hero-header-height` through `ResizeObserver`; no device sniffing. At short height and small screen, adjust margins/typography and let content scroll if physical space is insufficient. The mobile lockup swaps SVG assets using `picture` source at 520px. The thumbnail scene uses a size container for card-relative sizing. Text must remain legible at browser zoom; “fit the viewport” must not mean forcing every element into limited space at 200% zoom.

Suggested test matrix:

| Viewport | What to inspect |
|---|---|
| 320×568, 390×844 | Stacked order; logo mark and nav; wrapped actions; visual frame; no horizontal scroll |
| 768×1024, 820×1180 iPad/tablet portrait | Natural sizing of text/grid; no clipped headings or controls |
| 1024×768 / tablet landscape | Available hero height and art geometry |
| 1280×720, 1440×900, 1920×1080 | Desktop first-screen hierarchy, image sizing and hover |
| Short heights (500, 660px) | Denser spacing and normal scroll when necessary |
| Zoom 80%, 100%, 125%, 150%, 200% | Reflow and readability; no overlapping text or hidden CTA |
| Reduced motion, touch, keyboard | Paused or static motion, visible focus, predictable links |

These are recommended regression targets, not a claim that all devices/versions have been exhaustively certified.

## 9. Loading flash and logo animation

v33 root cause: the header and footer rendered while `main` was empty, so the footer appeared under the header until JS created the page.

```css
#content:empty {
  min-height:calc(100vh - 80px);
  min-height:calc(100svh - 80px);
}
#content:empty + .site-footer { display:none!important; }
```

The v34 intro uses a fixed, isolated curtain, SVG geometry matching the approved mark and sequential CSS keyframes. The vector mark consists of two shapes; their transforms assemble in the center, transition into the complete lockup, reveal each letter, then let the curtain fade. The controller signals readiness after routing, uses a minimal hold (~1.13s), clears after the fade (~0.48s), has a timeout (~3.5s before exit) and can be skipped with key/pointer or reduced motion. Do not make main content dependent on animation completion. No remote animation library or video is needed.

```css
html.intro-active .brand-intro {
  display:grid; place-items:center; position:fixed; inset:0;
  z-index:2147483647; background:#141614; isolation:isolate;
}
@media(prefers-reduced-motion:reduce) {
  html.intro-active .brand-intro { display:none!important; }
}
```

Read the full controller and SVG in the archived v34–35 `index.html`. Test normal and slow load, disabled JS, reduced motion and direct case navigation. The browser test observed the curtain, staggered wordmark and its eventual removal. This does not guarantee exact time on every browser or slow connection.

## 10. 3D hero scene and motion lifecycle

The cards are real links with individual translate/rotate base and hover behavior. v32 used identical transforms in the normal and hover selectors, overriding earlier movement. v35 separates ambient motion from responsive placement using separate CSS transform properties:

```css
.hero-stack {
  perspective:1000px;
  transform:rotateX(var(--showcase-tilt-x,0deg))
            rotateY(var(--showcase-tilt-y,0deg));
  transition:transform .45s var(--ease);
}
.hero-stack .mock {
  --drift-x:clamp(2px,.85cqw,5px);
  --drift-y:clamp(4px,2.25cqh,11px);
  animation:showcase-float var(--float-time,7s) ease-in-out
            var(--float-delay,0s) infinite;
}
@keyframes showcase-float {
  0%,100% { translate:0 0; rotate:0deg; }
  25% { translate:var(--drift-x) calc(-1 * var(--drift-y)); rotate:.7deg; }
  50% { translate:0 0; rotate:0deg; }
  75% { translate:calc(-1 * var(--drift-x)) calc(var(--drift-y) * .55); rotate:-.65deg; }
}
```

Pointer position is normalized relative to the containing art frame, not the full browser; the lean ranges roughly ±3.5 degrees. Transforms should not change layout dimensions.

```js
art.addEventListener('pointermove', e => {
  if (showcasePaused || motion.matches || e.pointerType !== 'mouse') return;
  const rect = art.getBoundingClientRect();
  const x = (e.clientX-rect.left)/rect.width-.5;
  const y = (e.clientY-rect.top)/rect.height-.5;
  art.style.setProperty('--showcase-tilt-x',(-y*7).toFixed(2)+'deg');
  art.style.setProperty('--showcase-tilt-y',(x*7).toFixed(2)+'deg');
});
```

Freeze idle drift during hover/focus to make targets easier to select; elevate a focused or hovered individual card, add an accessible pause control, avoid tilt on touch, pause offscreen via IntersectionObserver and disconnect it when leaving home. Keep all cards within the frame and preserve high-resolution previews. Browser QA checked actual computed animation changes, hover/tilt, pause/resume and an exposed card click. Overlapping cards' centers may be covered; exposed regions and keyboard links must remain interactable.

## 11. Case-study content, original fidelity and progressive disclosure

`casePreview`/ `wireCasePreview` control the initial cover, optional expanded local visual presentation, original/delivered/concept mode and labels. `caseStudy` builds concise challenge/approach/outcome and attribution, followed by native `details` summaries:

```html
<details class="case-disclosure">
  <summary>
    <span><strong>UX strategy &amp; audience</strong>
          <small>Personas and proposed user journeys</small></span>
  </summary>
  <div class="disclosure-body">…</div>
</details>
```

Keep original/delivered designs distinct from independently proposed redesigns. Use lower-fidelity wireframe data, project journey timelines, palette and measured font groups from the companion modules. Four concept landing pages are separate HTML/CSS/JS: SADINT, Maryland DTF, AAA Tree Service and Table 4 One. They have distinct visual directions, not a single interchangeable template. They are prototype concepts; actual production forms/commerce do not run.

Do not revive old replay code just because `site-motion.js` or `site-interactions.js` still exists in the archive. The owner chose static original presentation after a failed restoration experiment. “Original” refers to faithfully preserved visuals, not necessarily native live behavior.

## 12. Contact implementation and testing

The latest version provides an explicit Gmail compose link, an email-app fallback and copy address; it does **not** promise server delivery or a form submission. Use the confirmed preferred email in the authorized live environment, not the redacted archive placeholder:

```js
function composeEmail() {
  return 'https://mail.google.com/mail/?view=cm&fs=1&to=' +
    encodeURIComponent(profile.email) +
    '&su=' + encodeURIComponent('Portfolio inquiry');
}
```

The visitor must actually compose/send. Historical attempts used FormSubmit and a proposed free relay; the activation email was not received and a success indicator did not establish inbox delivery. A future direct-submit feature requires owner-approved endpoint, abuse prevention, input validation, email delivery test with confirmed receipt, clear failure states, privacy notice and no exposed secret. Do not test or submit historical client forms; a local prototype cannot claim delivery.

## 13. QA, maintainability and publication

- Confirm permission, source attribution and scope before adding any project.
- Verify all slugs unique and related module entries exist. Use the currently working catalog entry as schema template. Check local paths and asset formats; do not mistake a safe source-only archive's deliberately absent assets for a deployed bug.
- Verify syntax: `node --check dist/js/app.js`, and syntax-check the other authored scripts; inspect the browser console and run actual UI checks.
- Test routes, anchor navigation, next project and direct case link, click exposed hero previews, keyboard focus, filter default, zoom, small/short viewports, motion preference, loader teardown, contacts, source labels and disclosure panels.
- Record what was actually tested and what remains unknown. Distinguish data observations from real analytics. Test email by verifying delivery only if a true backend is intentionally enabled.
- Use a feature branch for future work, review diff, commit source, deploy the approved build and log the version, SHA, date, issues and acceptance. The hosted source used a static directory and a separately configured owner-private Site.
- To inspect a historical checkpoint: read the [version mapping](VERSIONS.md), fetch the archive branch, use `git switch --detach <archive-sha>` or create a study branch. For complete asset recovery use the private bundle and original SHA.
- To roll back production, create a new corrective commit based on the approved checkpoint and reapply only accepted changes (e.g. v28 retained v27 project-detail improvements; v12 retained contact). Never force-push over shared historical records. Confirm the audience and deployment status.
- Update this README and the feedback ledger at each meaningful revision; do not fabricate missing message timestamps or test results.

## 14. Recommended future refactor

The static architecture suits the current size, but as cases expand: introduce a JSON schema validation script, reusable view helpers and per-component CSS, use asset manifest/optimization checks and automated browser smoke tests, record visual breakpoints, add a private content review workflow and add genuine contact delivery only after end-to-end verification. Avoid a framework migration until it solves a concrete maintenance problem.
