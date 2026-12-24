# Carlos Mercado — Portfolio v2

A self-contained, static portfolio with an original editorial dark theme, animated perspective mockups, reusable case-study views, category filtering and scrollable project screenshots. No package installation or paid services are required.

## Run locally
Open `index.html` in a browser, or from this folder run:
```sh
python -m http.server 8000
```
Visit http://localhost:8000. Works on static hosting (GitHub Pages, Vercel, Netlify). Hash routing avoids server rewrite rules.

## Maintain content
- `data/profile.js`: contact information, optional portrait/résumé URL, personal description.
- `data/projects.js`: approved project records. Each entry includes unique slug, name, category, industry label, accent color, headline, context, design decisions, mobile flag, featured flag and truthful role note.
- `assets/projects/<slug>/cover.webp`: cropped project hero.
- `assets/projects/<slug>/page.webp`: full-page presentation excerpt.
- `assets/projects/<slug>/mobile.webp`: optional mobile capture; set mobile true only if it exists.
- `css/style.css`: design tokens, responsive layouts and motion.
- `js/app.js`: template, case routing, filter logic.

To add a case, copy an existing data record, change the slug and content, add corresponding images, and open the site. No duplicated pages or build pipeline needed. Set featured true for selected work. The private audit contains additional review-stage projects to add only after attribution and quality issues are resolved.

## Before publishing
Confirm individual contributions, project/asset permissions and résumé facts before sharing with recruiters. A public-facing résumé is provided under assets/; it omits the phone number and uses the confirmed personal email. Profile content, capabilities, experience, social links and portraits are maintained in data/profile.js. The supplied original RAR remains private. Do NOT upload the private organized project archive, original client exports, client forms, metadata or internal audit to a public repository. The public candidate contains only visual excerpts and case-study observations, not client source. No performance claims are made.

## Attribution
The original raw captures remain unchanged in the supplied RAR. Six ZING-affiliated project screenshot excerpts omit the bottom promotional strip; client and third-party attribution must be retained where legally required. Commercial work is presented in its professional/agency context, not as independently authored platform technology. Review-only projects excluded from this site: Ceramic Enthusiasts (credit/role confirmation), 3D Kingdom Services (template copy), AAA Tree Service (mismatched testimonial). These appear in the private archive.

## Test checklist
- Verify all category filters and project hash URLs.
- Open each case study and scroll the preview.
- Test WORKCORP desktop/mobile toggle.
- Keyboard navigation, reduced motion, phone widths, no missing images.
- Verify personal links before release.

## Revision 2
The professional profile emphasizes web design, software development, AI automation, user adoption, creative strategy and motion. The CSS 3D motion study includes a pause control and honors reduced-motion preferences. The résumé is a tailored public copy, not the original uploaded document.
Editable résumé text: `docs/resume.txt`; update the public PDF after editing.

## Creative work
For a visual identity or editorial design, set `category: "Creative"` and `kind: "creative"`. Add a cropped `cover.webp` and optional additional image files described in the `gallery` array (`file`, `alt`, `caption`). The gallery presents design excerpts without browser chrome. Verify client permission and redact personal contact information before committing.
