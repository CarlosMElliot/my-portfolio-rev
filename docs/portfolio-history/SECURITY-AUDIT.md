# Security, privacy and deployment hardening
     
[Back to README](../../README.md) · [Security reporting policy](../../SECURITY.md) · [Implementation handbook](IMPLEMENTATION.md)

**Review date:** December 25, 2026 (Managua / UTC−06:00)  
**Application reviewed:** Nexotrazo v35, original source checkpoint `2a34d163c495d543066907cef90e5a59854c9edf` (private recovery bundle).  
**Public repository baseline:** `main` at `01b0e20bbc68b3a3c05112ff4358e09c7d743897`; source archive at `26c87901287390d1c6f86ebb56bfe3c6edf37f43`.  
**Scope:** read-only static source, selected public GitHub files and tree metadata, markup inspection, targeted credential-pattern checks and JavaScript syntax validation. This is **not** a penetration test, proof of absence of vulnerabilities, production TLS/header audit, or complete credential/asset history scan. No production configuration or website code was changed.

## 1. Executive assessment

The current portfolio is a static HTML/CSS/JavaScript application. It avoids many risks associated with accounts, authentication, databases, payment, server-side uploads, and server-side contact delivery because it has none of those application features at v35. The portfolio still has a real attack surface: browser rendering, interactive previews, dependencies and content provenance, the hosting boundary, and a public Git repository with earlier versions and files.

The strongest immediate priority is **privacy and publication control**. A public repository and a private hosted site are different access boundaries. A file being absent from the latest archive snapshot does not erase a copy from earlier Git commits, other branches or clones. The second priority is **browser defense in depth**: a tested content policy, isolated prototype previews, and safe rendering practices. Neither priority requires adding a paid service.

### Threat model

| Asset or boundary | Potential consequence | Existing design / next control |
|---|---|---|
| Portfolio owner identity and résumé | Unwanted disclosure or spam | Review the exact public résumé and email; avoid publishing unrelated personal fields |
| Client designs, screenshots, exports, images and fonts | Accidental release of third-party or confidential material | Explicit permission and attribution; approved previews only; keep raw captures and complete history private |
| Browser rendering of portfolio JS and data | Script injection if content is later sourced from untrusted inputs | Escaping and catalog routing already present; schema validation, safe DOM APIs, CSP |
| Redesign and archive previews | Unintended scripts or navigation, interaction with parent, client submissions | Static original captures, local prototypes; remove unnecessary standalone archives and sandbox concepts |
| Hosting / deployment | Header or access-policy misconfiguration | Verify provider-side TLS, content headers and visibility; preserve legitimate preview embedding |
| GitHub account and source history | Unauthorized commits or disclosure; compromised build inputs | MFA/passkeys, least privilege, protected branch where supported, secret scanning, review before push |
| Contact links | Recipient identity visible; third-party compose flow; spam | Direct Gmail/mailto route, no portfolio storage or false delivery confirmation; professional contact alias if needed |

## 2. Controls already present

| Control | Source evidence and scope |
|---|---|
| Minimal architecture | No application package manifest, database, server-side runtime, API handler or account system was found in the v35 static deployment. No credentials belong in browser scripts. |
| Routing by known project | `js/app.js` looks up the requested project against the fixed project catalog; nonexistent slugs fall back to the home route. `demos/demo.js` limits original previews to a fixed set of known slugs. |
| Escaping | Portfolio templates use an `esc()` helper for many displayed values and `encodeURIComponent()` for route segments and Gmail parameters. This is a good start, not a complete URL, CSS, or DOM sanitizer. |
| No portfolio contact collection | Current contact options open Gmail compose, copy the address, or invoke the visitor’s email application. No portfolio submission endpoint, message database, or guarantee of email delivery. Links to Gmail and social profiles use `rel="noopener noreferrer"` when opening a new tab. |
| Original design presentation | The normal project viewer presents raster captures; the eight separately retained local HTML captures have no script elements, inline event handlers or embedded iframes. All eight contain a restrictive meta CSP prohibiting script execution, network connections and form submission. The four captures retaining form markup have disabled inputs/textareas. The captures are still files in the hosted build, so a hidden navigation control is not an access restriction. |
| Concept forms | All four concept pages have `form[data-local]`; `concepts/common.js` prevents default submission and uses `textContent` for results. There are no file upload fields. This is source evidence only; runtime behavior still needs a browser test. |
| Self-hosted UI scripts, styles and icons | The primary app references local script/style resources, not a JavaScript CDN; targeted screening found no absolute remote CSS `url()` in the 10 app styles, five concept styles, or 264 saved-original CSS files. This does not prove every resource is local. |
| Motion-related resilience | Reduced-motion fallback and timed intro cleanup; useful availability/usability measures, not security controls against an attacker. |
| Source history | Full original Git history stored privately; sanitized archive commits separately published. The public repository still has earlier public content, as noted below. |

## 3. Findings and release priorities

The severity labels below are implementation priorities based on exposure/impact; they are not CVSS scores or confirmed exploits.

| ID | Priority | Finding | Recommended handling |
|---|---|---|---|
| SEC-01 | High / before wider distribution | GitHub `main` is public and its existing early project tree includes a PDF résumé, portrait, and project images. A contact address is present in the early profile data. The archive tip has no raster/PDF client assets; it nevertheless shares earlier public ancestry. | Owner reviews every existing public file and its history for permission and personal data. Keep only intended public information. If anything was exposed unintentionally, assess rotation/revocation immediately for credentials; coordinate removal of current files and history if appropriate. Do not rewrite public history without owner approval. |
| SEC-02 | High / before wider distribution | The owner-private hosted v35 build still includes eight HTML original captures and a text résumé source in addition to curated visual assets. Static paths are not made private simply by omitting them from navigation. | Build an allowlisted publication folder containing only runtime files and approved imagery/PDF. Exclude unused captures, unused source text and all raw material. Retain separately in the private recovery bundle. Review screenshot text, PDF metadata, HTML comments and image metadata. |
| SEC-03 | Medium | The four portfolio-authored concept iframes have no `sandbox` attribute in v35. They are same-origin local prototypes and not currently supplied by arbitrary visitors, so this is an isolation gap rather than evidence of malicious execution. | Sandbox prototype iframes with only capabilities actually needed (start with `allow-scripts`), no `allow-same-origin`, popup, top-navigation or form-submission permission unless a demonstrated requirement needs a separately isolated design. Test all four workflows. Review standalone routes as well; if necessary serve active untrusted previews from a separate origin. |
| SEC-04 | Medium | Main document and concept markup have inline scripts/styles or dynamic inline styles; no main CSP meta policy or header configuration was found in the checked-in static hosting configuration. Actual deployed response headers have not been verified. | Move inline JS into local files, use CSS classes or validated style values, start with a report-only CSP response header, then enforce after regression testing. Restrict framing, connections and form actions according to the actual hosting requirements. |
| SEC-05 | Medium | Several `innerHTML` rendering sites rely on a trusted local catalog. Some values enter URL, numeric or style contexts; HTML escaping alone is not valid for every context. | Validate catalog schemas and use appropriate DOM APIs (`textContent`, controlled attributes, numeric bounds, strict URL/path allowlists). Do not automatically insert remote CMS, Figma or user-generated markup. No unsafe browser/hash-to-HTML execution was demonstrated by this static review. |
| SEC-06 | Medium | The prototype's local-submit prevention relies on JavaScript. If scripts fail, native form handling is a separate browser behavior; standing forms and a lack of CSP can erode assurance. | Add `form-action 'none'` for prototype routes, use explicit non-submitting controls where possible, and test with JavaScript blocked as well as enabled. Keep prototypes clearly labeled as local simulations. |
| SEC-07 | Medium | Account settings, secret-scanning alert status, push protection, branch protection and deployment access permissions are not verified. No repository workflow files were found at the examined branch tips. | Enable MFA/passkeys for GitHub and hosting, restrict collaborator permissions, require review where supported, enable/check secret scanning and push protection, and add CI checks for asset allowlists and basic static validation. |
| SEC-08 | Low / ongoing | The user's contact address is deliberately visible; direct compose opens an external email service and may require Gmail login. | Keep behavior transparent; prefer a professional dedicated address/alias. Do not create a false success banner or collect unnecessary phone numbers. If later building a real form, apply the server-side safeguards below. |

## 4. Hardening implementation design (proposed; not deployed)

Start by producing a clean publishable build, then isolate concept content, then add headers and test.

### Validate external links and project data

HTML-escaping a string is not sufficient to verify an allowed URL. Use explicit protocols and allowlisted destinations for the portfolio’s known external profiles. For example:

```js
const permittedProfileHosts = new Set([
  'www.linkedin.com', 'linkedin.com', 'github.com', 'mail.google.com'
]);

function safeProfileUrl(url) {
  try {
    const value = new URL(url);
    if (value.protocol !== 'https:' ||
        !permittedProfileHosts.has(value.hostname) ||
        value.username || value.password) return null;
    return value.href;
  } catch {
    return null;
  }
}

function appendProfileLink(container, label, candidate) {
  const href = safeProfileUrl(candidate);
  if (!href) return;
  const link = document.createElement('a');
  link.textContent = label;
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  container.append(link);
}
```

Use equivalents for path fields, known project slugs, size ranges, and constrained HEX color values. The host allowlist is narrowly specific to the current portfolio and should be updated deliberately when adding a legitimate service. Never embed private API keys in `data/profile.js`, client-side scripts or a public Git commit.

### Isolate a concept preview

Example markup for a trusted, local interactive concept:

```html
<iframe
  title="Independent redesign concept"
  src="concepts/example.html?embed=1"
  sandbox="allow-scripts"
  referrerpolicy="no-referrer"
  loading="lazy">
</iframe>
```

The actual source path must come from a known project record. Test keyboard interaction, dropdowns, local results and responsive scrolling; because the sandbox restricts origin access and native form submission, rework any prototype behavior that depends on those permissions. Do not add `allow-same-origin` together with `allow-scripts` to a same-origin untrusted embed. A standalone page requires its own policy too.

### Candidate HTTP headers

A hosting provider must send security response headers. The following is an example **starting target**, not a claim these headers are enabled and not a copy-paste deploy-ready policy. Start with CSP Report-Only and inspect browser console reports before enforcement; existing inline logo scripts and CSS variables/styles require refactoring or a carefully constrained policy. Do not weaken script rules merely to hide warnings. If the owner uses a hosting preview embedded in ChatGPT or a deployment dashboard, evaluate the actual legitimate parent origins rather than breaking that workflow.

```http
Content-Security-Policy-Report-Only: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'none'; frame-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

Use `frame-ancestors` as an HTTP response header; a meta policy cannot enforce it. This example uses temporary inline style compatibility and blocks all framing of the main page; adapt it for hosting requirements and same-origin concept routes, and enforce only after testing. Ensure that production serves HTTPS and consider HSTS once HTTPS behavior and domain ownership are verified; do not enable subdomain/preload directives blindly. Review asset content types, caching, cross-origin policies, and the provider’s access controls.

### Contact architecture if we add a server-side form later

```
Browser → HTTPS form endpoint → validate/bound fields → anti-abuse/rate limit
        → server-side mail provider with credentials held outside Git
        → verified recipient → truthful accepted/failed status
```

- Collect only the name, reply address and message needed. Phone is optional, not mandatory unless justified.
- Enforce length and format server-side; prevent email-header injection; don't place untrusted text in executable HTML, recipient, or sender headers.
- Protect against bots and abuse with throttling, sensible limits, and provider-supported verification. If using authenticated state, evaluate CSRF protections and cookies; CORS alone is not an authentication mechanism.
- Use a fixed verified recipient and sender domain; separate visitor reply address from sender identity. Protect provider credentials with environment or managed secrets. Do not ship credentials to the browser.
- Avoid long-term storage of personal messages unless needed. Define retention, redaction and error handling; do not log secrets or contact form bodies.
- Test acceptance and actual receipt separately. A transport acceptance message is not proof a message has reached the inbox.
- Prefer the present direct email route for now if a reliable free server-side setup is unavailable.

## 5. Verification record

| Check | Result |
|---|---|
| v35 Git commit and clean local source | Verified original commit and no worktree changes |
| JavaScript syntax | `node --check` completed for the local application, data, demo and concept JS files with no reported errors |
| Targeted common credential-pattern screening | 28 current portfolio-owned HTML/JS text files plus 272 saved-original HTML/CSS files: no matches for the six selected patterns (private-key markers, GitHub tokens, AWS access key IDs, OpenAI-style secrets, Google API keys and JWT-like strings) |
| SVG screening | 76 files; no pattern matches for script tags, inline event attributes, foreignObject tags or absolute external href/src references |
| Original capture markup | 8/8 restrictive CSPs; 0 script elements / inline event handlers / iframe elements; disabled form inputs in the four captures containing forms |
| Prototype form source | 4/4 `data-local`; shared submit-prevention source present; no file upload controls |
| Public repository metadata | Both branches inspected; public repository; archive head contains source/approved vectors but no raster/PDF files; existing main does contain historical personal/project assets |
| Live transport, TLS, response headers, host permissions | Not verified; hosting-specific checks are still required |
| Runtime security regression checks | Attempted local browser launch unsuccessful because Chromium executable unavailable in the current environment. No dynamic security test passed or failed in this review; run on a working local browser before release |
| Full history / media / binary / secret review | Not completed. Pattern checks are limited false-negative-prone screening, not replacement for GitHub alerts, full history scanning and permission review |

### Release checklist

- [ ] Confirm owner-approved public résumé, contact address, portrait and every visible client screenshot.
- [ ] Build from the approved asset list; preserve raw files privately; check public branch and history exposure before publishing.
- [ ] Confirm GitHub and hosting MFA/passkeys, least privilege, private-preview rules, secret alerts and push protection.
- [ ] Inspect HTTPS and response headers of the actual deployed URLs; validate main, concept and any archive routes separately.
- [ ] Run browser tests for arbitrary and malformed routes, safely escaped project metadata, rejected disallowed URLs, concept iframe isolation, and submit/network behavior with JavaScript enabled/disabled.
- [ ] Review browser Network and Console during home, project navigation, previews and motion; assert local-only prototype resources and no client-contact submissions.
- [ ] Verify CSP in Report-Only, then enforce and re-test desktop, tablet and mobile breakpoints, reduced motion, intro, links and email compose.
- [ ] Re-check public asset/secret changes at each release; monitor alerts and revoke/rotate any confirmed exposed secret rather than relying on history deletion.
- [ ] Record the results with the future release commit and scope. Never claim the site is penetration-tested without performing that work.

## 6. Sources and further reading

- [OWASP Content Security Policy Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html) — CSP as defense in depth, deployment strategy and browser restrictions.
- [MDN iframe sandbox](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe) — permission boundaries and separate-origin considerations.
- [MDN frame-ancestors](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors) — HTTP header framing restriction.
- [GitHub secret scanning detection scope](https://docs.github.com/en/code-security/reference/secret-security/secret-scanning-scope) — repository coverage and pattern limitations.

The security posture should be revisited as the portfolio gains new integrations. A static site becomes a different security problem if it starts ingesting remote content, accepting messages, authenticating users or storing personal data.
