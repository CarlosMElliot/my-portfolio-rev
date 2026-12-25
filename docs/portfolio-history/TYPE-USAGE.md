# Semantic typography usage — v37

[Back to README](../../README.md) · [Project systems](PROJECT-SYSTEMS.md) · [Versions](VERSIONS.md)

## Problem
The original typography section grouped each declared family and listed all sizes as a comma-separated inventory. A reviewer could not quickly connect a 50 px font to an actual heading, 18 px to body copy or CTA, or 15 px to navigation. This obscured design hierarchy and responsive decisions.

## Design response
The new board presents a semantic role, documentation token, real sample, placement, declared family, weight and style, and desktop/compact size plus line height. Major roles are display/H1, section heading, subheading, body, navigation, action, label, and supporting/footer text. They are organized in reading order, with alternative styles grouped. A Desktop or Compact selector changes the specimen, without hiding either viewport's numeric measurements. The full role/placement table and earlier family inventory remain in disclosures for advanced review. Token labels document the measured roles; they are not claimed as original project CSS variables.

## Measurement method
- Measure preserved preview DOM text nodes, using computed CSS values in 1348 px desktop and 375 px compact iframe widths, tracking the visible text, declared stack, weight, style, size, line height and role/location.
- Do not treat the CSS stack as proof the font loaded. Render locally preserved font files under project-specific aliases, using font fallbacks when resources are missing. Use existing assets only.
- Report unobserved styles, not invented mobile values. Preview width, scrollbar, capture state, and saved responsive CSS may affect exact values.
- For PDF exports, use measured text-space points, verified page number, source excerpt and interpreted role. An unnamed font is not inferred from appearance. The PDF examples use illustrative typography; Figma style sizes are retained independently where available.
- Privately measured 12 web variants and 385 combinations; 30 PDF text specimens across SADINT, Maryland DTF, Sedra and María. All 12 case records use the revised design.

## Example: Loud Looks Studio
The opening display example uses Fahkwang, weight 500, 50 px with 50 px line height at the measured widths. An H2 uses the same family and 50 px font size but 75 px line height. The opening CTA uses 18 px, normal weight, navigation uses 15 px, and body copy uses 18 px with weight 300 and 27 px line height. This establishes actual placement rather than asserting a universal ratio or retroactively changing client design styles.

## Implementation
- `dist/data/type-usage.js`: structured usage observations keyed by project/version, with desktop and compact measurements, curated specimen rows and measured detail rows.
- `dist/js/typography.js`: HTML-escaped semantic board, selectable viewport, redesign switch, exact numeric metadata, PDF-specific display and preserved older inventories.
- `dist/css/typography.css`: responsive specimen board, type hierarchy, container-query two-column and single-column layouts, focus states.
- `dist/css/type-fonts.css`: namespaced local font-face declarations, no external font services.
- `dist/index.html`: load source data and font stylesheet before typography renderer.

## QA and scope
Browser preview verified Loud Looks Studio and compact selector, and SADINT's redesign and original PDF selector. All 12 project renderers produced a specimen board, and JavaScript syntax checks and diff checks passed. Full visual testing on physical mobile/tablet devices remains pending; original preserved websites, homepage, navigation, project screenshots, contact behavior, and access settings were not changed.

The owner-private source preserves detailed evidence. The public-safe source branch archives the renderer, styling, and reduced dataset retaining curated specimens and measurements; detailed source excerpts and exact section labels are withheld, as are original client website assets and font binaries. The public archive is intentionally not a standalone deployment mirror.
