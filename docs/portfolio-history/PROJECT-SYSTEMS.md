# Project design systems & UX reference

[Back to README](../../README.md) · [Portfolio UX](PORTFOLIO-UX.md) · [Implementation](IMPLEMENTATION.md)

This companion indexes all 12 case records at v35. It reproduces portfolio-authored UX dossiers and measured typography from the archived source modules; proposed personas, journeys, and retrospective palettes are working design hypotheses rather than original research or verified performance. Distinguish platform-generated HTML/CSS from Carlos’s design contributions. For the four later concepts, the earlier palette and journey are retained separately for comparison. WORKCORP’s `original` typography key refers to Carlos’s delivered redesign, not the pre-redesign reference.

The web type sizes are computed pixel observations at the specified viewport width, not guarantees for every browser or every responsive state. Font-family strings are CSS stacks, not proof that a particular font resource successfully loaded. A PDF’s observed text sizes are in PDF points and do not become CSS pixels automatically; an unnamed embedded typeface cannot be reliably identified by appearance. Figma style sizes below are supplied file data. No original source images, private Figma links or client contact fields are reproduced here.

**v37 update:** the case-study UI now leads with role-based specimens and actual responsive usage evidence, not the earlier font-inventory cards. The reference below remains a historical inventory. See [Typography usage and evidence](TYPE-USAGE.md) for the new method and limitations.

## Index

- WORKCORP Nicaragua — Corporate · Corporate & infrastructure
- Loud Looks Studio — Lifestyle · Beauty & personal care
- Barry Helm — Lifestyle · Wellness & personal brand
- Territory Fence — Services · Home improvement & trades
- Table 4 One — Lifestyle · Massage & wellness
- Ceramic Enthusiasts — Services · Automotive protection & detailing
- 3D Kingdom Services — Services · Auto detailing & vehicle care
- AAA Tree Service — Services · Outdoor services & landscaping
- María — Portfolio redesign — Creative · Personal branding & editorial design
- Maryland DTF — Creative · E-commerce & print services
- Sedra — Developer portfolio — Creative · Personal branding & digital design
- SADINT — Redesign concept — Creative · Corporate & logistics
---

## WORKCORP Nicaragua

**Corporate & infrastructure · Corporate · 2026**

Redesigning an existing engineering website around credibility and clearer inquiries.

A commissioned redesign of WORKCORP Nicaragua’s existing corporate website, with a clearer focus on engineering services, credibility and lead inquiries.

**Contribution:** I redesigned WORKCORP’s existing corporate website and implemented the front-end within the agreed client scope. The original website is presented solely as the pre-redesign reference; I do not claim authorship of it. The project documentation, including the personas, user journey, palette and typography, refers to my redesign.

**Design decisions:**

- A restrained blue and graphite palette connects the visual identity to enterprise technology.
- Real project imagery, technology partners and sector-specific layouts establish a credible evidence-led hierarchy.
- A prominent diagnostic CTA gives visitors a clear route from exploration to inquiry.

**Technology in the original/delivered project:**

- **HTML5 — Structure:** Semantic page structure, services, project information and navigation.
- **CSS3 — Visual system:** Responsive layouts, typography, styling and motion.
- **JavaScript — Interaction:** Front-end behavior and interactive interface elements.

### Before / after comparison

| Topic | Earlier reference | Delivered redesign |
|---|---|---|
| Brand & positioning | A rotating hero and broad intelligent-technology message introduce the company. | A brand-first hero with specific engineering positioning gives visitors a clearer idea of what WORKCORP does. |
| Inquiry journey | The hero sends visitors to a general services page. The contact prompt is farther down the homepage. | A prominent free diagnostic call to action gives prospective clients a direct next step while they explore the services. |
| Trust & service discovery | Partner logos, company statements, service cards and the blog provide useful information across several sections. | A consistent blue-and-graphite system organizes the services, project imagery, technology ecosystem and credentials around the customer’s evaluation process. |

#### Delivered redesign palette & audience

Graphite and deep navy give infrastructure a technical foundation. Electric blue identifies actions; white and steel-gray support a readable, enterprise-oriented hierarchy.

| HEX | Role |
|---|---|
| `#090F17` | Graphite navy |
| `#075ED0` | Primary action |
| `#0057A0` | Brand blue |
| `#F4F3EF` | Light surface |
| `#6A7381` | Steel neutral |

**IT infrastructure manager**

- Context: Responsible for keeping a business’s network and critical facilities reliable.
- Goal: Find an engineering partner capable of supporting a specific infrastructure need.
- Barrier: Broad claims without clear technical scope.
- Decision trigger: Relevant capabilities, project evidence and a low-commitment diagnostic.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Recognize | Land on the homepage and identify critical-infrastructure expertise. | Unclear positioning or jargon. | Lead with the critical-operations headline and engineering visual. |
| Explore | Compare data center, fiber and grounding solutions. | A long undifferentiated list of services. | Organize capabilities into recognizable solution categories. |
| Validate | Review projects, technical partners and certifications. | Uncertainty about delivery capability. | Bring relevant evidence into the solution journey. |
| Inquire | Request an initial diagnostic with the relevant context. | Not ready to commit to an entire project. | Use the diagnostic CTA as a lower-commitment first step. |

**Procurement decision-maker**

- Context: Evaluates vendors on behalf of a business and needs evidence to present internally.
- Goal: Shortlist a credible provider and initiate a scoped conversation.
- Barrier: Difficulty comparing vendor expertise and service coverage.
- Decision trigger: Clear company profile, experience, partners and contact route.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Discover | Review the company positioning and introduction. | Unclear fit for a corporate supplier shortlist. | State the engineering focus and experience upfront. |
| Assess | Browse company profile and service coverage. | Capabilities scattered across the site. | Maintain consistent navigation to company and solutions pages. |
| Shortlist | Review project examples and technology ecosystem. | Marketing claims without supporting context. | Use project visuals and partner/certification sections as evidence. |
| Reach out | Start a diagnostic or contact conversation. | Uncertainty about what to ask for. | Offer a direct contact path and a clear introductory offer. |

#### Typography — Delivered redesign

**Desktop · 1348 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Inter, Arial, Helvetica, sans-serif` | 400, 600, 650, 700 | normal | 12, 12.8, 13, 13.92, 14, 15, 15.2, 16, 16.36, 17.04, 18 |
| `"WC Engineering Sans", Inter, Arial, sans-serif` | 700 | normal | 16, 20.45, 23.85, 25.71, 25.9, 32.71, 42.25, 55.88, 61.34 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Navigation | Inter, Arial, Helvetica, sans-serif / 600 / normal | 15 |
| Navigation | Inter, Arial, Helvetica, sans-serif / 650 / normal | 16.36 |
| Other visible text | Inter, Arial, Helvetica, sans-serif / 700 / normal | 15, 18 |
| Other visible text | Inter, Arial, Helvetica, sans-serif / 650 / normal | 12.8, 13.92, 15 |
| Other visible text | Inter, Arial, Helvetica, sans-serif / 400 / normal | 13, 14 |
| Other visible text | "WC Engineering Sans", Inter, Arial, sans-serif / 700 / normal | 25.71, 55.88 |
| Hero / H1 | "WC Engineering Sans", Inter, Arial, sans-serif / 700 / normal | 61.34 |
| Body / list | Inter, Arial, Helvetica, sans-serif / 400 / normal | 15.2, 16, 16.36, 17.04 |
| Body / list | Inter, Arial, Helvetica, sans-serif / 700 / normal | 12 |
| Section / H2 | "WC Engineering Sans", Inter, Arial, sans-serif / 700 / normal | 23.85, 42.25 |
| Subheadings | "WC Engineering Sans", Inter, Arial, sans-serif / 700 / normal | 16, 20.45, 25.9, 32.71 |
| Footer | Inter, Arial, Helvetica, sans-serif / 400 / normal | 13, 14 |

**Compact · 375 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `"WC Engineering Sans", Inter, Arial, sans-serif` | 700 | normal | 13.46, 18, 19.5, 27.3, 29.25 |
| `Inter, Arial, Helvetica, sans-serif` | 400, 650, 700 | normal | 12, 13, 14, 14.72, 16 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Section / H2 | "WC Engineering Sans", Inter, Arial, sans-serif / 700 / normal | 27.3 |
| Other visible text | Inter, Arial, Helvetica, sans-serif / 650 / normal | 14 |
| Other visible text | Inter, Arial, Helvetica, sans-serif / 400 / normal | 12, 13 |
| Other visible text | "WC Engineering Sans", Inter, Arial, sans-serif / 700 / normal | 13.46, 29.25 |
| Other visible text | Inter, Arial, Helvetica, sans-serif / 700 / normal | 14 |
| Subheadings | "WC Engineering Sans", Inter, Arial, sans-serif / 700 / normal | 18, 19.5 |
| Body / list | Inter, Arial, Helvetica, sans-serif / 400 / normal | 16 |
| Navigation | Inter, Arial, Helvetica, sans-serif / 650 / normal | 14.72 |
| Footer | Inter, Arial, Helvetica, sans-serif / 400 / normal | 12 |

---

## Loud Looks Studio

**Beauty & personal care · Lifestyle · 2026**

Putting personal style and craft at the center of the experience.

A hair studio offering locs and braids uses expressive photography and a service-driven layout to introduce its expertise.

**Contribution:** I designed and implemented the website within the agency’s Duda-based delivery workflow. My contribution is the website experience and its implementation, rather than ownership of the underlying platform, third-party components or all agency work.

**Design decisions:**

- Full-bleed portraits create an immediate emotional connection.
- Alternating image-and-text layouts give the page an editorial rhythm.
- Service categories and a first-appointment promotion create clear next steps.

**Technology in the original/delivered project:**

- **Duda — Website platform:** Visual editor for the salon identity, responsive service content and inquiry journey.
- **HTML / CSS — Platform output:** Responsive structure and styling generated by the Duda platform.
- **Duda native components — Platform features:** Native contact form, scrolling and gallery motion retained in the original capture.

#### Showcased work palette & audience

Black and white keep the typography and booking CTA clean while warm, natural portrait tones make the actual styling the visual focus.

| HEX | Role |
|---|---|
| `#010101` | Charcoal type |
| `#FFFFFF` | White surface |
| `#35261D` | Warm shadow |
| `#8A5C3E` | Portrait brown |
| `#929395` | Neutral gray |

**First-time locs or braids client**

- Context: Explores a new personal style and wants to feel comfortable with a stylist.
- Goal: Choose a suitable service and make an initial appointment.
- Barrier: Unsure whether the salon understands the desired look.
- Decision trigger: Visible examples, service categories and a welcoming first-visit offer.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Discover | See the full-bleed styling portrait. | Hard to assess the studio’s aesthetic from generic copy. | Let authentic-looking service imagery introduce the style. |
| Choose | Compare locs and braids options. | Unfamiliar service terminology. | Separate the major services into visual categories. |
| Build trust | Review studio information, pictures and first-visit promotion. | Hesitation about a new stylist. | Use visual examples and studio context together. |
| Book | Follow the appointment call to action. | Not knowing the next step after browsing. | Keep booking prominent and connected to service details. |

**Returning styling client**

- Context: Already knows their preferred style and is seeking maintenance or a new appointment.
- Goal: Locate the relevant service and rebook quickly.
- Barrier: Repeatedly navigating introductory content.
- Decision trigger: Fast booking access and easy-to-scan service information.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Return | Open the homepage, often on mobile. | Large hero can delay access to action. | Keep a direct appointment CTA near the beginning. |
| Find | Scan services for the desired style or maintenance. | Ambiguous categories. | Use clearly named locs and braids sections. |
| Confirm | Check studio details before booking. | Uncertainty about availability or service specifics. | Provide an accessible contact route for questions. |
| Rebook | Select the appointment path. | Extra navigation steps. | Repeat the booking action at relevant points. |

#### Typography — Showcased source

**Desktop · 1348 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Fahkwang` | 300, 400, 500, 700 | normal | 13, 14, 15, 16, 18, 19, 22, 25, 26, 40, 45, 50 |
| `"Architects Daughter"` | 500 | normal | 40 |
| `"Work Sans"` | 700 | normal | 13 |
| `Helvetica, Arial` | 700 | normal | 19 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Body / list | Fahkwang / 400 / normal | 13, 26, 40 |
| Body / list | Fahkwang / 300 / normal | 14, 16, 18, 19, 25, 26, 40 |
| Body / list | "Work Sans" / 700 / normal | 13 |
| Navigation | Fahkwang / 400 / normal | 13, 15 |
| Hero / H1 | Fahkwang / 500 / normal | 45, 50 |
| Other visible text | Fahkwang / 400 / normal | 13, 18 |
| Other visible text | Helvetica, Arial / 700 / normal | 19 |
| Section / H2 | Fahkwang / 500 / normal | 50 |
| Subheadings | Fahkwang / 500 / normal | 22, 25, 40 |
| Subheadings | "Architects Daughter" / 500 / normal | 40 |
| Subheadings | Fahkwang / 700 / normal | 15 |
| Subheadings | Fahkwang / 400 / normal | 14 |
| Labels / form / FAQ | Fahkwang / 300 / normal | 18 |

**Compact · 375 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Fahkwang` | 300, 400, 500, 700 | normal | 13, 14, 15, 16, 18, 19, 22, 25, 26, 40, 45, 50 |
| `"Architects Daughter"` | 500 | normal | 40 |
| `"Work Sans"` | 700 | normal | 13 |
| `Helvetica, Arial` | 700 | normal | 19 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Body / list | Fahkwang / 400 / normal | 13, 26, 40 |
| Body / list | Fahkwang / 300 / normal | 14, 16, 18, 19, 25, 26, 40 |
| Body / list | "Work Sans" / 700 / normal | 13 |
| Navigation | Fahkwang / 400 / normal | 15 |
| Hero / H1 | Fahkwang / 500 / normal | 45, 50 |
| Other visible text | Fahkwang / 400 / normal | 13, 18 |
| Other visible text | Helvetica, Arial / 700 / normal | 19 |
| Section / H2 | Fahkwang / 500 / normal | 50 |
| Subheadings | Fahkwang / 500 / normal | 22, 25, 40 |
| Subheadings | "Architects Daughter" / 500 / normal | 40 |
| Subheadings | Fahkwang / 700 / normal | 15 |
| Subheadings | Fahkwang / 400 / normal | 14 |
| Labels / form / FAQ | Fahkwang / 300 / normal | 18 |

---

## Barry Helm

**Wellness & personal brand · Lifestyle · 2026**

An immersive narrative built around a practitioner’s personal brand.

A wellness practitioner presents a personal introduction, service offerings and ways to contact or book through a long-form experience.

**Contribution:** I designed and implemented the website within the agency’s Duda-based delivery workflow. My contribution is the website experience and its implementation, rather than ownership of the underlying platform, third-party components or all agency work.

**Design decisions:**

- Dark backgrounds and atmospheric imagery establish a distinct visual mood.
- Alternating editorial sections encourage a continuous scrolling narrative.
- Service-specific CTAs connect each offering to the overall journey.

**Technology in the original/delivered project:**

- **Duda — Website platform:** Personal-brand editorial layout, content sections and conversion paths.
- **HTML / CSS — Platform output:** Responsive structure and styling generated by the Duda platform.
- **Duda native components — Platform features:** Duda Flex entrance animations and responsive content components.

#### Showcased work palette & audience

Night black and midnight blue support the atmospheric imagery; muted rose and plum carry its editorial mood while pale text preserves contrast.

| HEX | Role |
|---|---|
| `#000000` | Black canvas |
| `#141A2F` | Midnight blue |
| `#76495A` | Dusty rose |
| `#473A51` | Muted plum |
| `#F3E7EB` | Light text |

**Curious first-time visitor**

- Context: Explores spiritual and bodywork offerings and wants to understand the practitioner’s approach.
- Goal: Learn what is offered and decide whether to contact the practitioner.
- Barrier: Unfamiliar terminology and uncertainty about what a session involves.
- Decision trigger: Clear descriptions, personal background and a pressure-free inquiry path.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Orient | Read the introduction and recognize the service focus. | Atmospheric imagery may leave the offer abstract. | Pair the visual mood with a descriptive headline. |
| Understand | Read Barry’s background and approach. | Uncertainty about the person behind the service. | Use the personal-brand biography and narrative sections. |
| Compare | Explore individual offerings and descriptions. | Difficulty distinguishing unfamiliar options. | Give offerings separate sections and descriptive labels. |
| Ask | Choose an inquiry or contact route. | Not ready to make a commitment. | Offer contact as a clear next step without promising outcomes. |

**Intentional repeat visitor**

- Context: Has previously read about an offering and returns to find details or make contact.
- Goal: Locate the intended offering and contact information efficiently.
- Barrier: Long immersive page and competing service choices.
- Decision trigger: Recognizable service labels and a persistent way to contact.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Return | Navigate from the homepage or saved link. | Long scrolling experience. | Use navigation that identifies offerings and contact. |
| Locate | Find the relevant bodywork or spiritual offering. | Similar-looking editorial sections. | Use distinct service titles and visual separation. |
| Review | Revisit the offering details and practitioner context. | Unclear practical next step. | Connect each description with a focused action. |
| Contact | Use contact details to ask about a session. | Questions about scheduling or fit. | Make inquiry information straightforward to locate. |

#### Typography — Showcased source

**Desktop · 1348 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Spartan` | 300, 400, 500, 600, 700 | normal | 13, 15, 16, 18, 19, 20, 25, 30, 40, 70, 100 |
| `Exo, "Exo Fallback"` | 400, 700 | normal | 40, 45, 48, 50, 60, 70, 80, 100 |
| `Helvetica, Arial` | 700 | normal | 19 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Body / list | Spartan / 700 / normal | 13, 20, 30, 40, 70, 100 |
| Body / list | Spartan / 400 / normal | 16, 20, 25, 30 |
| Body / list | Spartan / 300 / normal | 13, 18, 20 |
| Body / list | Spartan / 500 / normal | 20 |
| Body / list | Spartan / 600 / normal | 20 |
| Body / list | Exo, "Exo Fallback" / 700 / normal | 70 |
| Navigation | Spartan / 400 / normal | 20 |
| Other visible text | Spartan / 700 / normal | 15, 16, 18 |
| Other visible text | Spartan / 300 / normal | 13 |
| Other visible text | Helvetica, Arial / 700 / normal | 19 |
| Hero / H1 | Exo, "Exo Fallback" / 700 / normal | 40, 45, 50, 70, 80, 100 |
| Hero / H1 | Exo, "Exo Fallback" / 400 / normal | 70, 100 |
| Section / H2 | Exo, "Exo Fallback" / 700 / normal | 48, 60 |
| Subheadings | Spartan / 400 / normal | 16, 18, 19 |
| Subheadings | Spartan / 600 / normal | 25 |
| Subheadings | Spartan / 700 / normal | 18, 25, 40 |

**Compact · 375 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Exo, "Exo Fallback"` | 400, 700 | normal | 40, 45, 48, 50, 60, 70, 80, 100 |
| `Spartan` | 300, 400, 500, 600, 700 | normal | 13, 15, 16, 18, 19, 20, 25, 30, 70, 100 |
| `Helvetica, Arial` | 700 | normal | 19 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Hero / H1 | Exo, "Exo Fallback" / 700 / normal | 40, 45, 50, 70, 80, 100 |
| Hero / H1 | Exo, "Exo Fallback" / 400 / normal | 70, 100 |
| Body / list | Spartan / 400 / normal | 16, 20, 25, 30 |
| Body / list | Spartan / 300 / normal | 13, 15, 18, 20 |
| Body / list | Spartan / 700 / normal | 13, 20, 30, 70, 100 |
| Body / list | Spartan / 500 / normal | 20 |
| Body / list | Spartan / 600 / normal | 20 |
| Body / list | Exo, "Exo Fallback" / 700 / normal | 70 |
| Other visible text | Spartan / 700 / normal | 15, 18 |
| Other visible text | Spartan / 300 / normal | 13 |
| Other visible text | Helvetica, Arial / 700 / normal | 19 |
| Section / H2 | Exo, "Exo Fallback" / 700 / normal | 48, 60 |
| Subheadings | Spartan / 400 / normal | 16, 18, 19 |
| Subheadings | Spartan / 600 / normal | 25 |
| Subheadings | Spartan / 700 / normal | 18, 25 |

---

## Territory Fence

**Home improvement & trades · Services · 2026**

A straightforward path from fence options to a quote request.

A fencing business introduces residential and commercial services, material choices, warranties, FAQs and a quote request path.

**Contribution:** I designed and implemented the website within the agency’s Duda-based delivery workflow. My contribution is the website experience and its implementation, rather than ownership of the underlying platform, third-party components or all agency work.

**Design decisions:**

- Product photographs communicate material options directly.
- Strong monochrome typography and generous white space create a practical visual language.
- Contact information and FAQs support visitors evaluating installation services.

**Technology in the original/delivered project:**

- **Duda — Website platform:** Service organization, responsive layouts and quotation-focused landing page.
- **HTML / CSS — Platform output:** Responsive structure and styling generated by the Duda platform.
- **Duda native components — Platform features:** Native inquiry form, parallax metadata and gallery animation.

#### Showcased work palette & audience

High-contrast black and white organize practical service information. Warm timber shades communicate the tangible material and craftsmanship seen in the original hero.

| HEX | Role |
|---|---|
| `#FFFFFF` | White surface |
| `#0A0905` | Dark type / CTA |
| `#AD8449` | Timber brown |
| `#F4DAA2` | Natural wood |
| `#50361E` | Deep timber |

**Residential property owner**

- Context: Researches a new fence for privacy, boundaries or appearance.
- Goal: Find a suitable material and request a residential estimate.
- Barrier: Unsure about materials, installation and cost.
- Decision trigger: Clear material photographs, service details and a quote route.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Discover | Recognize fencing as the core service. | Generic contractor messaging. | Show real fencing imagery alongside a clear headline. |
| Compare | Explore wooden, vinyl, chain-link and other materials. | Hard to picture how a material will look. | Use visual examples and distinct service descriptions. |
| Clarify | Read FAQs and determine how to request an estimate. | Questions about installation and scope. | Keep practical service answers and contact details accessible. |
| Request | Submit or initiate a free quote request. | Uncertainty about what information to provide. | Make the quote action clear and invite project context. |

**Commercial property manager**

- Context: Needs boundary or security fencing for a managed property.
- Goal: Assess whether the business can handle a commercial request.
- Barrier: Residential and commercial services may appear interchangeable.
- Decision trigger: Clear service scope and direct access to a conversation.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Identify | Recognize the company as a fencing provider. | Uncertain commercial fit. | Use the residential/commercial service distinction. |
| Assess | Review available materials and project types. | Hard to relate generic material lists to property needs. | Organize options by service and use case. |
| Confirm | Check company information and frequently asked questions. | Concern about project scope and logistics. | Make company and contact information easy to find. |
| Inquire | Ask for a commercial estimate with constraints. | Complex project cannot be priced from a basic page. | Provide a direct quote/contact path rather than inventing prices. |

#### Typography — Showcased source

**Desktop · 1348 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Syne` | 400, 600, 700 | normal | 14, 16, 18, 24, 34, 35, 50, 60 |
| `Poppins` | 300, 400, 700 | normal | 13, 15, 16 |
| `"Helvetica Neue", Arial, Helvetica, sans-serif` | 400, 700 | normal | 12 |
| `Helvetica, Arial` | 700 | normal | 19 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Navigation | Syne / 700 / normal | 14 |
| Other visible text | Syne / 700 / normal | 16 |
| Other visible text | "Helvetica Neue", Arial, Helvetica, sans-serif / 400 / normal | 12 |
| Other visible text | "Helvetica Neue", Arial, Helvetica, sans-serif / 700 / normal | 12 |
| Other visible text | Poppins / 300 / normal | 13 |
| Other visible text | Helvetica, Arial / 700 / normal | 19 |
| Hero / H1 | Syne / 700 / normal | 50, 60 |
| Body / list | Poppins / 300 / normal | 13, 16 |
| Body / list | Poppins / 400 / normal | 15 |
| Body / list | Syne / 700 / normal | 16, 18 |
| Body / list | Poppins / 700 / normal | 13 |
| Subheadings | Syne / 700 / normal | 18, 24, 35 |
| Subheadings | Syne / 600 / normal | 18 |
| Section / H2 | Syne / 400 / normal | 34 |
| Section / H2 | Syne / 700 / normal | 18, 35 |
| Labels / form / FAQ | Poppins / 300 / normal | 16 |

**Compact · 375 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Syne` | 400, 600, 700 | normal | 16, 18, 24, 34, 35, 50, 60 |
| `Poppins` | 300, 400, 700 | normal | 13, 15, 16 |
| `"Helvetica Neue", Arial, Helvetica, sans-serif` | 400, 700 | normal | 12 |
| `Helvetica, Arial` | 700 | normal | 19 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Hero / H1 | Syne / 700 / normal | 50, 60 |
| Body / list | Poppins / 300 / normal | 13, 16 |
| Body / list | Poppins / 400 / normal | 15 |
| Body / list | Syne / 700 / normal | 16, 18 |
| Body / list | Poppins / 700 / normal | 13 |
| Other visible text | Syne / 700 / normal | 16 |
| Other visible text | "Helvetica Neue", Arial, Helvetica, sans-serif / 400 / normal | 12 |
| Other visible text | "Helvetica Neue", Arial, Helvetica, sans-serif / 700 / normal | 12 |
| Other visible text | Poppins / 300 / normal | 13 |
| Other visible text | Helvetica, Arial / 700 / normal | 19 |
| Subheadings | Syne / 700 / normal | 18, 24, 35 |
| Subheadings | Syne / 600 / normal | 18 |
| Section / H2 | Syne / 400 / normal | 34 |
| Section / H2 | Syne / 700 / normal | 18, 35 |
| Labels / form / FAQ | Poppins / 300 / normal | 16 |

---

## Table 4 One

**Massage & wellness · Lifestyle · 2026**

A calming service catalog with a direct appointment path.

A massage practice presents its treatment options, contact information and booking calls to action.

**Contribution:** I designed and implemented the website within the agency’s Duda-based delivery workflow. My contribution is the website experience and its implementation, rather than ownership of the underlying platform, third-party components or all agency work.

**Design decisions:**

- Soft blue accents and neutral photography reinforce a calm treatment-oriented mood.
- Service cards connect each massage description with an image and booking action.
- The contact section provides a practical final step.

**Technology in the original/delivered project:**

- **Duda — Website platform:** Responsive treatment catalog and appointment-focused website.
- **HTML / CSS — Platform output:** Responsive structure and styling generated by the Duda platform.
- **Duda native components — Platform features:** Native inquiry form and scroll-based parallax settings.

### Later redesign concept (not a client release)

Redesigning treatment discovery into a calmer appointment path.

The original service website presented several massage treatments and recurring appointment links. This independent redesign keeps that calm character while separating first-time exploration from returning-client scheduling intent and making the session preference visible before any booking.

| Priority | Problem | Design response |
|---|---|---|
| High | A long list of treatments may be hard to compare for a new visitor. | Five distinct treatment cards use recognizable labels, concise descriptions, reference photography and a Choose treatment action. |
| High | Repeated appointment buttons do not distinguish a first-time visitor from a returning client. | The hero offers Explore treatments and Returning client; selecting the returning path jumps directly to the appointment planner. |
| Medium | The earlier service list and booking action leave the selected session context unclear. | Treatment selection carries into the planner; available duration preferences change by treatment according to the reference, with a discussion option when unsure. |
| Medium | A visitor may have questions about suitability or scheduling before committing. | An Ask a question first choice and FAQs sit alongside the appointment preference review; no health information is collected. |

**Trend rationale (as captured in project dossier):** Salon and spa research reports growing interest in mobile scheduling and digital reminders. A simple booking experience can accommodate that preference alongside phone and inquiry options.

**Proposed measures — not measured results:**

- Treatment selection → appointment-path review
- Returning-client task time and correct service/duration selection
- Future booking conversion and abandonment only after scheduler integration

**Validate before production:** Confirm treatment descriptions, durations, pricing, practitioner qualifications, policies and actual availability. Test the new and returning paths on mobile. Do not collect health information in this public-facing prototype; real contact or scheduling must be business-approved.

#### Proposed updated concept palette & audience

Warm ivory and soft sage create spacious, tactile editorial surfaces. Deep teal anchors booking actions and headings, and muted teal supports navigation and focus. The Georgia serif headings and curved imagery reinforce a quiet wellness identity. The swatches are exact colors from the implemented redesign CSS.

| HEX | Role |
|---|---|
| `#254B51` | Deep teal CTA |
| `#304B4C` | Editorial ink |
| `#356C74` | Teal accent and focus |
| `#DCE6D8` | Soft sage surface |
| `#F6F5EF` | Warm ivory background |
| `#FFFDF8` | Treatment card surface |

**New massage client**

- Context: Exploring massage services for the first time without a preferred treatment.
- Goal: Compare options and decide whether to request a session or ask a question.
- Barrier: Unfamiliar service names and uncertainty about suitability.
- Decision trigger: Short factual descriptions, treatment selection, flexible next step and accessible questions.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Discover | Read the calm hero and choose Explore treatments. | May not know where to begin. | An explicit exploration action separates browsing from booking. |
| Compare | Review Swedish, Prenatal, Elder, Hot stone and SweThai treatment cards. | Treatment names alone may not communicate the differences. | Distinct cards pair descriptions with imagery; no clinical outcome is promised. |
| Choose | Select a treatment or Ask about treatments first; review the appointment planner. | May not be ready to select a session length. | Selection prepopulates the treatment; duration options change, and an unsure option leads to discussion. |
| Review | Choose Request an appointment or Ask a question first and review the path. | Does not want to commit before understanding the service. | The preview summarizes intent without creating a booking or collecting sensitive information. |

**Returning wellness client**

- Context: Already knows a preferred massage and wants to arrange the next visit.
- Goal: Go straight to session preferences and review the intended appointment.
- Barrier: Re-reading the entire service catalog adds friction.
- Decision trigger: Direct returning-client shortcut and familiar treatment-specific durations.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Return | Click Returning client in the hero. | A general booking link may restart the discovery experience. | The shortcut scrolls directly to the planner and selects Returning client. |
| Select | Pick the familiar treatment. | Similar options could lead to the wrong session. | The treatment selector shows explicit names. |
| Adjust | Choose a listed preferred session length and next step. | Duration choices may differ by treatment. | The duration options update to match the selected treatment from the supplied reference. |
| Review | Click Review appointment path. | The visitor needs real availability to confirm a session. | The local preference summary is explicitly not a booking; real scheduling remains future work. |

#### Typography — Later implemented concept

**Desktop · 1348 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Georgia, "Times New Roman", serif` | 400 | normal, italic | 36, 70, 84, 95 |
| `Arial, sans-serif` | 700 | normal | 9 |
| `Arial, Helvetica, sans-serif` | 400, 600, 700, 750 | normal | 11, 12, 13, 14, 15, 16, 17 |
| `Georgia, serif` | 400 | normal | 18, 20, 23, 25, 26, 28, 49 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Other visible text | Georgia, "Times New Roman", serif / 400 / normal | 36 |
| Other visible text | Georgia, "Times New Roman", serif / 400 / italic | 36 |
| Other visible text | Arial, sans-serif / 700 / normal | 9 |
| Other visible text | Arial, Helvetica, sans-serif / 700 / normal | 11, 12 |
| Other visible text | Georgia, serif / 400 / normal | 18, 20, 23 |
| Other visible text | Arial, Helvetica, sans-serif / 400 / normal | 11 |
| Other visible text | Arial, Helvetica, sans-serif / 750 / normal | 11, 16 |
| Navigation | Arial, Helvetica, sans-serif / 600 / normal | 14 |
| Buttons / actions | Arial, Helvetica, sans-serif / 700 / normal | 13, 14, 15 |
| Hero / H1 | Georgia, "Times New Roman", serif / 400 / normal | 95 |
| Hero / H1 | Georgia, "Times New Roman", serif / 400 / italic | 95 |
| Body / list | Arial, Helvetica, sans-serif / 400 / normal | 12, 13, 14, 15, 16, 17 |
| Section / H2 | Georgia, "Times New Roman", serif / 400 / normal | 70, 84 |
| Section / H2 | Georgia, "Times New Roman", serif / 400 / italic | 70, 84 |
| Subheadings | Georgia, serif / 400 / normal | 25, 26, 28, 49 |
| Labels / form / FAQ | Arial, Helvetica, sans-serif / 700 / normal | 14, 16 |
| Footer | Georgia, "Times New Roman", serif / 400 / normal | 36 |
| Footer | Georgia, "Times New Roman", serif / 400 / italic | 36 |
| Footer | Arial, sans-serif / 700 / normal | 9 |
| Footer | Arial, Helvetica, sans-serif / 400 / normal | 12, 14 |

**Compact · 375 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Georgia, "Times New Roman", serif` | 400 | normal, italic | 27, 37, 51, 56 |
| `Arial, sans-serif` | 700 | normal | 9 |
| `Arial, Helvetica, sans-serif` | 400, 700, 750 | normal | 11, 12, 13, 14, 15, 16, 17 |
| `Georgia, serif` | 400 | normal | 16, 20, 23, 25, 26, 28, 31 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Other visible text | Georgia, "Times New Roman", serif / 400 / normal | 27 |
| Other visible text | Georgia, "Times New Roman", serif / 400 / italic | 27 |
| Other visible text | Arial, sans-serif / 700 / normal | 9 |
| Other visible text | Arial, Helvetica, sans-serif / 700 / normal | 11, 12 |
| Other visible text | Georgia, serif / 400 / normal | 16, 20, 23 |
| Other visible text | Arial, Helvetica, sans-serif / 400 / normal | 11 |
| Other visible text | Arial, Helvetica, sans-serif / 750 / normal | 11, 16 |
| Buttons / actions | Arial, Helvetica, sans-serif / 400 / normal | 14 |
| Buttons / actions | Arial, Helvetica, sans-serif / 700 / normal | 13, 14, 15 |
| Hero / H1 | Georgia, "Times New Roman", serif / 400 / normal | 56 |
| Hero / H1 | Georgia, "Times New Roman", serif / 400 / italic | 56 |
| Body / list | Arial, Helvetica, sans-serif / 400 / normal | 12, 13, 14, 15, 16, 17 |
| Section / H2 | Georgia, "Times New Roman", serif / 400 / normal | 37, 51 |
| Section / H2 | Georgia, "Times New Roman", serif / 400 / italic | 37, 51 |
| Subheadings | Georgia, serif / 400 / normal | 25, 26, 28, 31 |
| Labels / form / FAQ | Arial, Helvetica, sans-serif / 700 / normal | 14, 16 |
| Footer | Georgia, "Times New Roman", serif / 400 / normal | 27 |
| Footer | Georgia, "Times New Roman", serif / 400 / italic | 27 |
| Footer | Arial, sans-serif / 700 / normal | 9 |
| Footer | Arial, Helvetica, sans-serif / 400 / normal | 12, 14 |

Declared concept stylesheet sizes (including responsive functions): `9px`, `11px`, `12px`, `13px`, `14px`, `15px`, `16px`, `17px`, `18px`, `20px`, `21px`, `23px`, `25px`, `26px`, `28px`, `56px`, `clamp(27px,3.2vw,36px)`, `clamp(31px,4vw,49px)`, `clamp(37px,5.3vw,70px)`, `clamp(51px,7.2vw,84px)`, `clamp(51px,7vw,95px)`.

### Earlier project evidence

#### Earlier palette & audience

White and soft off-white communicate calm and clarity. Blue links the restrained service identity to booking actions, and botanical and stone tones echo the wellness photography.

| HEX | Role |
|---|---|
| `#125C8E` | Booking blue |
| `#FFFFFF` | White surface |
| `#E7E9E6` | Soft neutral |
| `#9AA592` | Botanical sage |
| `#303031` | Stone charcoal |

**New massage client**

- Context: Explores massage services and has not yet selected a treatment.
- Goal: Understand the available options and request an appointment.
- Barrier: Service names may be unfamiliar; suitability requires a conversation.
- Decision trigger: Readable service descriptions, practitioner context and booking access.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Arrive | Recognize the wellness focus from the headline and photography. | Uncertainty about what the practice offers. | Make the massage positioning visible on entry. |
| Explore | Compare the distinct massage services. | Difficulty understanding differences between techniques. | Pair each service name with descriptive text and imagery. |
| Clarify | Review practitioner information or ask about fit. | Questions about personal preferences or suitability. | Offer a contact path without making clinical promises. |
| Book | Follow the appointment action. | Confusion about where to schedule. | Repeat a consistent booking CTA across relevant sections. |

**Returning wellness client**

- Context: Knows their preferred service and is looking for another appointment.
- Goal: Get to the appropriate booking path with minimal effort.
- Barrier: Having to reread the full service catalog.
- Decision trigger: Quick appointment access and recognizable treatment names.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Return | Open the homepage from a saved link. | Introductory content may slow a repeat visitor. | Keep the appointment CTA in the hero. |
| Locate | Find the preferred massage service. | Similar visual treatment cards. | Use explicit service names. |
| Confirm | Review service details or contact the practice. | Uncertainty about scheduling. | Ensure contact information is accessible. |
| Schedule | Initiate the appointment. | Multiple competing actions. | Maintain a consistent primary booking action. |

#### Typography — Earlier project reference

**Desktop · 1348 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Montserrat` | 200, 300, 400, 600, 700 | normal | 13, 14, 15, 16, 18, 20, 25, 30, 45, 70, 80 |
| `Helvetica, Arial` | 700 | normal | 19 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Navigation | Montserrat / 700 / normal | 20 |
| Navigation | Montserrat / 400 / normal | 15, 20 |
| Body / list | Montserrat / 400 / normal | 15, 16, 18, 30 |
| Body / list | Montserrat / 300 / normal | 16, 18, 25 |
| Body / list | Montserrat / 700 / normal | 13 |
| Hero / H1 | Montserrat / 600 / normal | 80 |
| Hero / H1 | Montserrat / 400 / normal | 80 |
| Hero / H1 | Montserrat / 700 / normal | 45, 70 |
| Other visible text | Montserrat / 400 / normal | 18 |
| Other visible text | Montserrat / 700 / normal | 13, 14 |
| Other visible text | Helvetica, Arial / 700 / normal | 19 |
| Section / H2 | Montserrat / 700 / normal | 45 |
| Subheadings | Montserrat / 700 / normal | 14, 30 |
| Subheadings | Montserrat / 200 / normal | 30 |
| Subheadings | Montserrat / 400 / normal | 15, 18 |

**Compact · 375 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Montserrat` | 200, 300, 400, 600, 700 | normal | 13, 14, 15, 16, 18, 25, 30, 45, 70, 80 |
| `Helvetica, Arial` | 700 | normal | 19 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Body / list | Montserrat / 400 / normal | 15, 16, 18, 30 |
| Body / list | Montserrat / 300 / normal | 16, 18, 25 |
| Body / list | Montserrat / 700 / normal | 13 |
| Hero / H1 | Montserrat / 600 / normal | 80 |
| Hero / H1 | Montserrat / 400 / normal | 80 |
| Hero / H1 | Montserrat / 700 / normal | 45, 70 |
| Other visible text | Montserrat / 400 / normal | 18 |
| Other visible text | Montserrat / 700 / normal | 13, 14 |
| Other visible text | Helvetica, Arial / 700 / normal | 19 |
| Section / H2 | Montserrat / 700 / normal | 45 |
| Subheadings | Montserrat / 700 / normal | 14, 30 |
| Subheadings | Montserrat / 200 / normal | 30 |
| Subheadings | Montserrat / 400 / normal | 15, 18 |

---

## Ceramic Enthusiasts

**Automotive protection & detailing · Services · 2026**

A premium digital presence for precision automotive protection.

The original website communicates specialist automotive paint protection and ceramic coating through a dark editorial visual system and detailed service content.

**Contribution:** Collaborative web design contribution. Design On My Mind receives the original website credit; showcased with permission.

**Design decisions:**

- Strong photographic contrast and an automotive-focused visual direction build recognition.
- Organized service sections make specialist offerings easier to explore.
- Clear inquiry calls to action support the customer journey.

**Technology in the original/delivered project:**

- **WordPress — Existing CMS:** Platform identified from the preserved site source; collaborative design contribution.
- **Elementor — Page builder:** Existing responsive visual layout and Elementor scroll-motion settings.
- **CSS — Existing styling:** The preserved website includes CSS; no custom coding contribution is claimed.

#### Showcased work palette & audience

Near-black surfaces use negative space to showcase automotive photography. Electric cobalt draws attention to inquiry actions; metallic gray and pale text support the precision-oriented presentation.

| HEX | Role |
|---|---|
| `#090809` | Near-black canvas |
| `#003ACA` | Cobalt action |
| `#262426` | Graphite surface |
| `#C9C6CB` | Metallic light |
| `#7F7A80` | Muted gray |

**Vehicle protection researcher**

- Context: Owns a vehicle and wants to understand specialist paint-protection services.
- Goal: Compare protection options and request a tailored quote.
- Barrier: Technical differences between coatings, film and correction are hard to interpret.
- Decision trigger: Specific service explanations, visual examples and a direct inquiry route.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Discover | Identify automotive paint protection from the hero. | Generic detailing claims. | Use automotive-focused visuals and protection-specific messaging. |
| Compare | Explore liquid PPF, ceramic coating and related services. | Similar technical terminology. | Make each specialist offering independently scannable. |
| Validate | Review examples and credibility cues. | Skepticism about finish quality and service fit. | Pair service detail with relevant automotive imagery and trust signals. |
| Request | Ask for a quote based on the vehicle and desired protection. | Needs a tailored recommendation. | Offer the quote or appointment path without claiming a universal price. |

**Detailing enthusiast**

- Context: Maintains a vehicle’s finish and compares premium specialist services.
- Goal: Identify a targeted service such as paint correction, wheel or glass protection.
- Barrier: Difficulty distinguishing specialist services from general detailing.
- Decision trigger: Specific service labels, workmanship imagery and appointment access.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Arrive | Recognize the premium positioning. | Visual presentation alone does not establish technical fit. | Pair dramatic imagery with specific service language. |
| Locate | Find a paint, glass or wheel protection option. | Broad navigation can make a niche service difficult to locate. | Group specialist treatments in a dedicated service catalog. |
| Evaluate | Review what the selected service addresses. | Questions about preparation or scope. | Provide service descriptions and a relevant inquiry action. |
| Contact | Start a specialist consultation. | Unclear next step for a vehicle-specific need. | Use an appointment/quote path that enables a conversation. |

#### Typography — Showcased source

**Desktop · 1348 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"` | 400 | normal | 16, 28 |
| `Montserrat, sans-serif` | 400, 500, 600, 700, 800 | normal | 13, 14, 16, 20, 21, 23, 24, 30, 34, 50, 51, 112 |
| `Helvetica, sans-serif` | 400, 500, 600 | normal | 14, 16, 17, 18, 20 |
| `Poppins, sans-serif` | 800 | normal | 20 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Other visible text | -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" / 400 / normal | 16 |
| Other visible text | Montserrat, sans-serif / 800 / normal | 14 |
| Other visible text | Montserrat, sans-serif / 600 / normal | 24 |
| Other visible text | Helvetica, sans-serif / 500 / normal | 16, 17 |
| Other visible text | Montserrat, sans-serif / 500 / normal | 16 |
| Other visible text | Montserrat, sans-serif / 400 / normal | 14 |
| Navigation | Montserrat, sans-serif / 800 / normal | 13 |
| Hero / H1 | Montserrat, sans-serif / 800 / normal | 51 |
| Body / list | Helvetica, sans-serif / 400 / normal | 14, 16 |
| Body / list | Montserrat, sans-serif / 800 / normal | 14 |
| Body / list | Montserrat, sans-serif / 400 / normal | 14, 16 |
| Body / list | Montserrat, sans-serif / 700 / normal | 14 |
| Section / H2 | Montserrat, sans-serif / 600 / normal | 21, 30, 50 |
| Section / H2 | Helvetica, sans-serif / 600 / normal | 18 |
| Section / H2 | Montserrat, sans-serif / 800 / normal | 20, 112 |
| Section / H2 | Poppins, sans-serif / 800 / normal | 20 |
| Subheadings | Montserrat, sans-serif / 600 / normal | 23, 34 |
| Subheadings | Montserrat, sans-serif / 800 / normal | 14 |
| Subheadings | Helvetica, sans-serif / 500 / normal | 20 |
| Footer | -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" / 400 / normal | 28 |
| Footer | Montserrat, sans-serif / 400 / normal | 14 |
| Footer | Montserrat, sans-serif / 700 / normal | 14 |
| Footer | Montserrat, sans-serif / 800 / normal | 16 |

**Compact · 375 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"` | 400 | normal | 16, 28 |
| `Montserrat, sans-serif` | 400, 500, 600, 700, 800 | normal | 12, 14, 16, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 30 |
| `Helvetica, sans-serif` | 400, 500, 600 | normal | 14, 16, 17, 18, 20 |
| `Poppins, sans-serif` | 800 | normal | 20 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Other visible text | -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" / 400 / normal | 16 |
| Other visible text | Montserrat, sans-serif / 800 / normal | 14 |
| Other visible text | Montserrat, sans-serif / 600 / normal | 24 |
| Other visible text | Helvetica, sans-serif / 500 / normal | 16, 17 |
| Other visible text | Montserrat, sans-serif / 500 / normal | 16 |
| Other visible text | Montserrat, sans-serif / 400 / normal | 14 |
| Hero / H1 | Montserrat, sans-serif / 800 / normal | 30 |
| Body / list | Helvetica, sans-serif / 400 / normal | 14, 16 |
| Body / list | Montserrat, sans-serif / 800 / normal | 12, 14 |
| Body / list | Montserrat, sans-serif / 400 / normal | 14, 16 |
| Body / list | Montserrat, sans-serif / 700 / normal | 14 |
| Section / H2 | Montserrat, sans-serif / 600 / normal | 19, 20, 21, 22, 24, 25, 26, 27, 28 |
| Section / H2 | Helvetica, sans-serif / 600 / normal | 18 |
| Section / H2 | Montserrat, sans-serif / 800 / normal | 20, 23 |
| Section / H2 | Poppins, sans-serif / 800 / normal | 20 |
| Subheadings | Montserrat, sans-serif / 600 / normal | 23, 24 |
| Subheadings | Montserrat, sans-serif / 800 / normal | 12, 14 |
| Subheadings | Helvetica, sans-serif / 500 / normal | 20 |
| Footer | -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" / 400 / normal | 28 |
| Footer | Montserrat, sans-serif / 400 / normal | 14 |
| Footer | Montserrat, sans-serif / 700 / normal | 14 |
| Footer | Montserrat, sans-serif / 800 / normal | 12 |

---

## 3D Kingdom Services

**Auto detailing & vehicle care · Services · 2026**

An automotive service experience with a bold visual identity.

A local detailing business needed an affordable and distinctive website to introduce services and enable customer inquiries.

**Contribution:** I designed and implemented the website within the agency’s Duda-based delivery workflow. My contribution is the website experience and its implementation, rather than ownership of the underlying platform, third-party components or all agency work.

**Design decisions:**

- Use energetic automotive photography to establish the service category.
- Display services and pricing in distinct visual groupings.
- Use high-contrast calls to action to encourage inquiries.

**Technology in the original/delivered project:**

- **Duda — Website platform:** Automotive visual design, service pricing, inquiry sections and responsive delivery.
- **HTML / CSS — Platform output:** Responsive structure and styling generated by the Duda platform.
- **Duda native components — Platform features:** Native inquiry form and scroll-based background motion.

#### Showcased work palette & audience

Deep automotive shadows frame the dramatic hero; orange creates a distinct conversion accent. Warm neutral and white surfaces let detailing packages remain readable.

| HEX | Role |
|---|---|
| `#10181C` | Automotive charcoal |
| `#E24E20` | Orange action |
| `#272320` | Warm dark |
| `#847F76` | Road neutral |
| `#FFFFFF` | White type / surface |

**Everyday vehicle owner**

- Context: Wants their car cleaned and detailed without spending time comparing jargon.
- Goal: Find a relevant cleaning package and contact the service.
- Barrier: Unsure which package matches their needs and budget.
- Decision trigger: Visible package descriptions, pricing context and an easy call to action.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Discover | Recognize auto washing and detailing from the hero. | Ambiguous service category. | State the service directly next to automotive photography. |
| Compare | Scan package options and service descriptions. | Packages may be difficult to distinguish. | Separate options into visual service groups. |
| Decide | Check details, pricing context and testimonials. | Concern about what is included. | Show package distinctions and credibility information. |
| Book | Choose the booking or call action. | Not knowing which contact route to use. | Make the contrasting orange CTA clearly identifiable. |

**Car enthusiast**

- Context: Wants a more thorough service or particular finish treatment.
- Goal: Find the suitable higher-detail offering and discuss their vehicle.
- Barrier: A generic wash description may not address specialist needs.
- Decision trigger: Detailed package scope, automotive visual evidence and direct contact.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Explore | Enter via automotive imagery and service headline. | Uncertainty about specialist capability. | Make the detailing focus explicit on the homepage. |
| Investigate | Compare comprehensive and targeted service options. | Inconsistent descriptions hinder comparison. | Give each package an individual visual and description. |
| Evaluate | Review business background and reviews. | Not enough information to determine vehicle fit. | Allow the visitor to check trust information and ask questions. |
| Inquire | Contact the business about the specific vehicle. | Complex needs cannot be resolved from a package alone. | Provide a direct inquiry route from service details. |

#### Typography — Showcased source

**Desktop · 1348 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `"Open Sans"` | 400, 600, 700 | normal, italic | 13, 14, 15, 16, 18, 20, 24, 30, 40, 50, 60 |
| `"Tenor Sans"` | 300, 400, 700 | normal | 13, 16, 18, 30, 45, 50, 60, 80 |
| `Helvetica, Arial` | 700 | normal | 19 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Body / list | "Open Sans" / 400 / normal | 14, 15, 16, 18, 20, 24, 30, 40, 60 |
| Body / list | "Open Sans" / 700 / normal | 13, 24, 50 |
| Body / list | "Open Sans" / 400 / italic | 18 |
| Body / list | "Open Sans" / 600 / normal | 18 |
| Body / list | "Tenor Sans" / 300 / normal | 13 |
| Navigation | "Tenor Sans" / 400 / normal | 18 |
| Hero / H1 | "Tenor Sans" / 700 / normal | 60, 80 |
| Hero / H1 | "Tenor Sans" / 400 / normal | 45, 60 |
| Other visible text | "Tenor Sans" / 400 / normal | 16 |
| Other visible text | "Tenor Sans" / 300 / normal | 13 |
| Other visible text | Helvetica, Arial / 700 / normal | 19 |
| Section / H2 | "Tenor Sans" / 400 / normal | 50 |
| Subheadings | "Tenor Sans" / 400 / normal | 18, 30 |

**Compact · 375 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `"Tenor Sans"` | 300, 400, 700 | normal | 13, 16, 18, 30, 45, 50, 60, 80 |
| `"Open Sans"` | 400, 600, 700 | normal, italic | 13, 14, 15, 16, 18, 20, 24, 40, 50, 60 |
| `Helvetica, Arial` | 700 | normal | 19 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Hero / H1 | "Tenor Sans" / 700 / normal | 60, 80 |
| Hero / H1 | "Tenor Sans" / 400 / normal | 45, 60 |
| Body / list | "Open Sans" / 400 / normal | 14, 15, 16, 18, 20, 24, 40, 60 |
| Body / list | "Open Sans" / 700 / normal | 13, 24, 50 |
| Body / list | "Open Sans" / 400 / italic | 18 |
| Body / list | "Open Sans" / 600 / normal | 18 |
| Body / list | "Tenor Sans" / 300 / normal | 13 |
| Other visible text | "Tenor Sans" / 400 / normal | 16 |
| Other visible text | "Tenor Sans" / 300 / normal | 13 |
| Other visible text | Helvetica, Arial / 700 / normal | 19 |
| Section / H2 | "Tenor Sans" / 400 / normal | 50 |
| Subheadings | "Tenor Sans" / 400 / normal | 18, 30 |

---

## AAA Tree Service

**Outdoor services & landscaping · Services · 2026**

Presenting an outdoor services business through a visual service catalog.

A local tree-care business needed a clear web presence that presented its broad service catalog and gave customers a way to inquire.

**Contribution:** I designed and implemented the website as part of ZING Web Design Company’s Duda-based delivery workflow. The website experience and implementation are my contribution; the underlying platform and third-party components are not my ownership. Original agency credit retained in this case study.

**Design decisions:**

- Outdoor imagery connects the design directly to the services.
- A visual catalog makes the breadth of work discoverable.
- Service and contact calls to action guide users toward the next step.

**Technology in the original/delivered project:**

- **Duda — Website platform:** Outdoor service catalog and responsive lead-generation layout.
- **HTML / CSS — Platform output:** Responsive structure and styling generated by the Duda platform.
- **Duda native components — Platform features:** Native gallery and parallax motion settings.

### Later redesign concept (not a client release)

Redesigning service discovery into an estimate-ready journey.

The original agency website introduced a wide range of outdoor services. This independent concept focuses on a local customer’s property problem, then makes it easier to distinguish tree care from landscaping and describe the job before a quote conversation.

| Priority | Problem | Design response |
|---|---|---|
| High | The original aerial landscape hero is atmospheric but does not immediately clarify the tree-service offering. | Tree-care photography, an explicit tree-care positioning line and the estimate CTA establish the service focus in the hero. |
| High | An extensive service list mixes tree work and landscaping. | Tree care and Landscaping category controls filter the service cards, and the default view prioritizes tree care. |
| High | Generic booking and quote actions do not help the customer describe the work. | A service-card estimate action preselects the service and jumps to an estimate planner with property type and scope. |
| Medium | Unverified testimonials, insurance, coverage and job photos should not become unsupported trust claims. | The new approach and process sections explain scope and the estimate steps without inventing reviews or credentials. |

**Trend rationale (as captured in project dossier):** Local discovery depends on accurate business information, relevance and reputation. Pair service-focused pages with a verified Business Profile, genuine reviews and clear location coverage.

**Proposed measures — not measured results:**

- Service category selection → estimate-path review
- Correct service and property-type selection on mobile
- Future qualified inquiry rate and service-area fit after production integration

**Validate before production:** Confirm service offerings, service radius, insurance and licensing claims, accurate job photography, response expectations and a real contact route. Test a homeowner and a managed-property decision-maker with realistic tasks. The prototype never sends an estimate.

#### Proposed updated concept palette & audience

Forest green and dark woodland ink frame the tree-care imagery. Lime green makes the primary CTA visible over the hero and accent sections; a warm off-white background and white cards keep the service catalog easy to scan. These colors come directly from the redesign CSS.

| HEX | Role |
|---|---|
| `#173C24` | Forest green |
| `#152B1C` | Woodland ink |
| `#3C6529` | Service action green |
| `#C5E76A` | Lime CTA and highlight |
| `#F4F4EC` | Warm page background |
| `#FFFFFF` | Service card surface |

**Homeowner maintaining a yard**

- Context: Has a specific tree or outdoor maintenance concern at home and wants to know whether the service is offered.
- Goal: Identify the work and prepare an estimate request.
- Barrier: Not sure which category or scope describes the job.
- Decision trigger: Specific service pictures, plain descriptions, property and scope selections.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Discover | Arrive at the tree-care hero and explore services. | Unclear whether the company specializes in tree work. | Tree-care photography and descriptive positioning are visible before the first scroll. |
| Identify | Use Tree care; pick removal, trimming, pruning or stump work. | Similar services may be hard to distinguish. | Category filters and separate cards simplify the choice. |
| Specify | Select the service’s Request estimate action, then Residential property and scope. | The customer may not know the exact work required. | The selected service carries into the planner; Need guidance on scope is available. |
| Review | Click Review estimate request. | A site-specific valuation is needed before work can be agreed. | The local summary shows selected details and clearly states that no request was sent. |

**Property maintenance coordinator**

- Context: Manages a commercial or shared property and may need ongoing outdoor maintenance.
- Goal: Determine service fit and prepare a recurring-work inquiry.
- Barrier: Broad catalogs can obscure landscape maintenance or managed-property options.
- Decision trigger: Service grouping, managed-property scope, a clear estimate process.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Find | Use the Services navigation link and choose Landscaping if relevant. | Tree care and landscaping may be mixed together. | The two-category navigation separates the work types. |
| Compare | Review landscape design, sod installation or outdoor maintenance. | The exact scope may vary across properties. | Distinct cards and the approach section communicate a tailored process. |
| Scope | Start an estimate, select Commercial / managed property and Ongoing maintenance. | Generic contact forms may not distinguish a recurring engagement. | Property type and scope controls capture that distinction. |
| Review | Review the estimate request before contacting the company. | A real estimate requires coverage, site visit and other business details. | The prototype produces a context summary, not a submitted quote or confirmed service. |

#### Typography — Later implemented concept

**Desktop · 1348 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Arial, Helvetica, sans-serif` | 400, 600, 700, 750, 800, 850, 900 | normal | 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 22, 24, 32, 36, 67, 112 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Other visible text | Arial, Helvetica, sans-serif / 900 / normal | 36 |
| Other visible text | Arial, Helvetica, sans-serif / 800 / normal | 10, 12, 16 |
| Other visible text | Arial, Helvetica, sans-serif / 700 / normal | 11, 14 |
| Other visible text | Arial, Helvetica, sans-serif / 750 / normal | 16, 20 |
| Navigation | Arial, Helvetica, sans-serif / 600 / normal | 14 |
| Buttons / actions | Arial, Helvetica, sans-serif / 800 / normal | 13, 14 |
| Buttons / actions | Arial, Helvetica, sans-serif / 750 / normal | 14 |
| Hero / H1 | Arial, Helvetica, sans-serif / 900 / normal | 112 |
| Body / list | Arial, Helvetica, sans-serif / 400 / normal | 12, 14, 15, 17, 18 |
| Body / list | Arial, Helvetica, sans-serif / 900 / normal | 13, 32 |
| Section / H2 | Arial, Helvetica, sans-serif / 850 / normal | 67 |
| Subheadings | Arial, Helvetica, sans-serif / 700 / normal | 20, 22, 24 |
| Labels / form / FAQ | Arial, Helvetica, sans-serif / 700 / normal | 14, 16 |
| Footer | Arial, Helvetica, sans-serif / 900 / normal | 36 |
| Footer | Arial, Helvetica, sans-serif / 800 / normal | 10 |
| Footer | Arial, Helvetica, sans-serif / 700 / normal | 14 |
| Footer | Arial, Helvetica, sans-serif / 400 / normal | 12 |

**Compact · 375 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Arial, Helvetica, sans-serif` | 400, 700, 750, 800, 850, 900 | normal | 10, 11, 12, 13, 14, 15, 16, 17, 20, 22, 24, 30, 32, 36, 57 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Other visible text | Arial, Helvetica, sans-serif / 900 / normal | 30 |
| Other visible text | Arial, Helvetica, sans-serif / 800 / normal | 10, 12, 16 |
| Other visible text | Arial, Helvetica, sans-serif / 700 / normal | 11, 14 |
| Other visible text | Arial, Helvetica, sans-serif / 750 / normal | 16, 20 |
| Buttons / actions | Arial, Helvetica, sans-serif / 400 / normal | 14 |
| Buttons / actions | Arial, Helvetica, sans-serif / 800 / normal | 13, 14 |
| Buttons / actions | Arial, Helvetica, sans-serif / 750 / normal | 14 |
| Hero / H1 | Arial, Helvetica, sans-serif / 900 / normal | 57 |
| Body / list | Arial, Helvetica, sans-serif / 400 / normal | 12, 14, 15, 16, 17 |
| Body / list | Arial, Helvetica, sans-serif / 900 / normal | 13, 32 |
| Section / H2 | Arial, Helvetica, sans-serif / 850 / normal | 36 |
| Subheadings | Arial, Helvetica, sans-serif / 700 / normal | 20, 22, 24 |
| Labels / form / FAQ | Arial, Helvetica, sans-serif / 700 / normal | 14, 16 |
| Footer | Arial, Helvetica, sans-serif / 900 / normal | 30 |
| Footer | Arial, Helvetica, sans-serif / 800 / normal | 10 |
| Footer | Arial, Helvetica, sans-serif / 700 / normal | 14 |
| Footer | Arial, Helvetica, sans-serif / 400 / normal | 12 |

Declared concept stylesheet sizes (including responsive functions): `10px`, `11px`, `12px`, `13px`, `14px`, `15px`, `16px`, `17px`, `18px`, `20px`, `21px`, `22px`, `24px`, `30px`, `32px`, `36px`, `57px`, `clamp(36px,5vw,67px)`, `clamp(54px,8.5vw,112px)`.

### Earlier project evidence

#### Earlier palette & audience

Landscape greens make outdoor work immediately apparent. Bright leaf-green and yellow-green draw the eye to actions or highlighted text; dark forest and white balance the natural imagery.

| HEX | Role |
|---|---|
| `#081712` | Forest shadow |
| `#80B918` | Leaf-green action |
| `#D4D700` | Headline highlight |
| `#516D30` | Landscape green |
| `#FFFFFF` | White surface |

**Homeowner maintaining a yard**

- Context: Needs help with trimming, removal or landscape maintenance around their home.
- Goal: Identify the service and request an estimate.
- Barrier: Uncertainty about which work category matches the problem.
- Decision trigger: Recognizable service descriptions and a free-quote path.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Discover | Recognize outdoor and tree services from the hero. | Generic landscaping language. | Use outdoor imagery and service-specific navigation. |
| Identify | Browse tree removal, trimming, pruning and related work. | Similar service names. | Give each offering its own visual and description. |
| Confirm | Review service context and testimonials. | Concern about reliability and scope. | Surface credibility cues and contact information. |
| Request | Request an estimate with the property details. | Needs a site-specific price. | Make the free-estimate action clear and accessible. |

**Property maintenance coordinator**

- Context: Manages outdoor areas and needs to arrange recurring or project-specific work.
- Goal: Check service coverage and establish a contact for maintenance needs.
- Barrier: Unclear breadth of services or ability to support multiple tasks.
- Decision trigger: A scannable catalog, company information and direct contact.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Find | Visit the home page and identify the company focus. | Hard to distinguish tree specialists from general maintenance. | Present recognizable tree and landscaping language. |
| Scope | Review stump, tree and landscape service categories. | Multiple requirements spread across sections. | Use a structured visual catalog. |
| Shortlist | Check company information and customer feedback. | Uncertainty about reliability for ongoing work. | Make trust and contact details available alongside services. |
| Connect | Start an estimate conversation with job requirements. | Needs a customized scope rather than a fixed package. | Direct the visitor to the contact/estimate path. |

#### Typography — Earlier project reference

**Desktop · 1348 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Poppins` | 300, 400, 600, 700 | normal | 13, 14, 16, 17, 18, 20, 30, 38, 42, 60, 80 |
| `Merriweather` | 400, 900 | italic | 22, 24 |
| `Helvetica, Arial` | 700 | normal | 19 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Body / list | Poppins / 700 / normal | 30, 38 |
| Body / list | Poppins / 300 / normal | 13, 16, 17, 20 |
| Body / list | Poppins / 400 / normal | 14 |
| Navigation | Poppins / 400 / normal | 16, 18 |
| Other visible text | Poppins / 400 / normal | 16 |
| Other visible text | Poppins / 300 / normal | 13 |
| Other visible text | Helvetica, Arial / 700 / normal | 19 |
| Subheadings | Merriweather / 900 / italic | 24 |
| Subheadings | Poppins / 700 / normal | 20, 42 |
| Subheadings | Poppins / 400 / normal | 16, 20 |
| Subheadings | Merriweather / 400 / italic | 22 |
| Subheadings | Poppins / 600 / normal | 16 |
| Subheadings | Poppins / 300 / normal | 16 |
| Hero / H1 | Poppins / 700 / normal | 60, 80 |

**Compact · 375 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Merriweather` | 400, 900 | italic | 22, 24 |
| `Poppins` | 300, 400, 600, 700 | normal | 13, 14, 16, 17, 20, 42, 60, 80 |
| `Helvetica, Arial` | 700 | normal | 19 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Subheadings | Merriweather / 900 / italic | 24 |
| Subheadings | Poppins / 700 / normal | 20, 42 |
| Subheadings | Poppins / 400 / normal | 16, 20 |
| Subheadings | Merriweather / 400 / italic | 22 |
| Subheadings | Poppins / 600 / normal | 16 |
| Subheadings | Poppins / 300 / normal | 16 |
| Hero / H1 | Poppins / 700 / normal | 60, 80 |
| Body / list | Poppins / 300 / normal | 13, 16, 17, 20 |
| Body / list | Poppins / 400 / normal | 14 |
| Other visible text | Poppins / 400 / normal | 16 |
| Other visible text | Poppins / 300 / normal | 13 |
| Other visible text | Helvetica, Arial / 700 / normal | 19 |

---

## María — Portfolio redesign

**Personal branding & editorial design · Creative · 2024**

A personal-brand portfolio redesigned for an independent graphic designer.

A freelance personal-portfolio redesign that reframes María’s creative identity through an expressive editorial composition.

**Contribution:** Freelance personal portfolio redesign and Figma collaboration. The portfolio presentation is my design contribution; María’s artwork, experience and credentials are her own. Private contact details have been withheld.

**Design decisions:**

- Pair a monochrome portrait with saturated purple and orange so the identity reads immediately without competing with skin tones.
- Use oversized typography, illustrated accents and expressive compositions to make the portfolio feel personal rather than like a corporate résumé.
- Organize the introduction and creative story into distinct full-width spreads that can be presented as a continuous visual narrative.

**Technology in the original/delivered project:**

- **Figma — Design tool:** Personal portfolio redesign, editorial layout, visual identity and typography. Design contribution only.

#### Showcased work palette & audience

The original editorial identity mixes saturated violet and orange with monochrome portraits, creating a recognizable creative voice across María’s portfolio spreads.

| HEX | Role |
|---|---|
| `#32024B` | Deep violet |
| `#620191` | Signature purple |
| `#FE8439` | Orange highlight |
| `#D5D4D5` | Portrait neutral |
| `#0B030F` | Deep shadow |

**Creative client**

- Context: Reviews María’s portfolio to decide whether her visual approach fits a freelance brief.
- Goal: Understand her style, capabilities and range of creative work.
- Barrier: A visually expressive portfolio can be hard to scan for a specific discipline.
- Decision trigger: Strong introduction, organized capability spreads and a clear contact intent.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Discover | Read the introduction and recognize María’s personal identity. | Unclear creative specialization. | Pair the portrait with a prominent designer title. |
| Explore | Move through the capability and creative work spreads. | Difficulty locating a suitable discipline. | Use distinct full-width spreads with clear headings. |
| Evaluate | Review relevant visual examples. | Not enough context to interpret the designer’s range. | Give examples their own space within the editorial sequence. |
| Connect | Identify the intended contact stage. | Private contact details are not part of this public case study. | Show the contact layout without disclosing personal information. |

**Creative hiring reviewer**

- Context: Scans the editorial portfolio to evaluate design versatility and presentation skills.
- Goal: Identify relevant capability areas and decide whether to request a conversation.
- Barrier: Long portfolio may take time to review.
- Decision trigger: Distinct sections, recognizable visual hierarchy and a coherent narrative.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Orient | Read María’s introduction and profile. | Limited time for an initial review. | Lead with concise personal positioning. |
| Scan | Find relevant creative and software capability spreads. | Dense information can hide relevant skills. | Maintain clear, visually differentiated editorial sections. |
| Review | Inspect selected work and visual treatments. | Unclear relationship between tools and output. | Pair capability information with related visual examples where available. |
| Decide | Determine whether to initiate a conversation. | Contact information is intentionally redacted in this showcase. | Preserve the designed contact stage while respecting privacy. |

#### Typography — Showcased source

Evidence: 2 PDF page(s); embedded font labels: Unnamed-T3.

Observed PDF point sizes: 19, 20, 22, 23, 24, 25, 25.69, 28, 32, 35, 38, 40, 41, 45, 47, 48, 56, 57, 79, 87, 94, 103, 108, 119, 146.

Figma text styles (312 text nodes in supplied page data):

| Family/style | Figma sizes |
|---|---|
| Urbanist Medium | 24, 25, 25.69, 28, 32 |
| Sarabun Thin Italic | 47 |
| Urbanist Bold | 40, 41, 87, 94, 119 |
| Urbanist SemiBold | 40, 48, 56, 79, 94, 95.57, 103, 108, 146 |
| Urbanist Regular | 28, 38, 47, 48, 57, 103, 108 |
| Urbanist ExtraBold | 22 |
| Open Sans Regular | 19 |
| Staatliches Regular | 31, 35, 45 |
| Sarabun ExtraLight | 41 |
| Sarabun Bold | 41 |
| Inter Regular | 20 |
| Urbanist Light | 23, 25.69 |
| Urbanist Thin | 20 |

---

## Maryland DTF

**E-commerce & print services · Creative · Date not recorded**

Making custom printing easier to understand, explore and order.

A print-service storefront concept focused on the choice between building and uploading custom artwork.

**Contribution:** Freelance redesign contribution in Figma. The compact storefront is included as a design reference, not a claim of original authorship. No production checkout, integrations or business outcomes are claimed.

**Design decisions:**

- Put the two main ordering paths side by side in the hero: create a gang sheet or upload a prepared design.
- Retain the print brand’s cyan, magenta and yellow accents while giving photography and typography more breathing room.
- Group services, product examples, print advantages and FAQs into distinct sections so visitors can find the next step.

**Technology in the original/delivered project:**

- **Figma — Design & prototyping:** Storefront layout exploration, visual hierarchy and user-flow design.

### Later redesign concept (not a client release)

Redesigning the storefront around the way people order.

The earlier Figma layouts experimented with a compact and an expanded storefront. This independent redesign uses bold retail typography and a product-led order planner. The priority is to distinguish the three paths before a customer gets lost in promotional content.

| Priority | Problem | Design response |
|---|---|---|
| High | Long promotional sections and print terminology can obscure the next step. | The high-contrast hero immediately offers Build a gang sheet and Upload finished art, with individual transfers available in the product catalog. |
| High | The earlier create and upload buttons did not make their next steps tangible. | A single order planner changes the mode, artwork-readiness selection, explanation and visual order preview. |
| Medium | New buyers need context; repeat buyers may not need a full product explanation. | Product examples, How it works, print gallery and FAQs support discovery while direct hero actions jump to the planner. |
| High | Actual artwork uploads, preflight, prices and checkout were not established in the supplied concepts. | The prototype offers quantity and a reviewable order-path summary, with no file submissions, payment or invented price. |

**Trend rationale (as captured in project dossier):** Contemporary DTF storefronts increasingly offer online gang-sheet builders and upload-ready paths, often with preview or optional file checks. Checkout research emphasizes visible costs and reduced friction.

**Proposed measures — not measured results:**

- Build, upload and transfer selection → completed order-path review
- Correct path chosen on first attempt; quantity and readiness correction rate
- Future preflight recovery and checkout completion only after integration

**Validate before production:** Validate accepted file types, dimensions, resolution, quantity rules, pricing, turnaround and delivery with the print team. Test novices and repeat buyers. A production gang-sheet editor, uploader, file validation and checkout would be separate implementation work.

#### Proposed updated concept palette & audience

The redesign pairs charcoal retail typography with the signature cyan, magenta and yellow print palette. Cyan identifies the build action, magenta distinguishes upload, and yellow highlights key editorial moments. Warm paper-white supports product photography and reduces visual fatigue. Values are the actual implemented CSS colors, not approximate samples.

| HEX | Role |
|---|---|
| `#171620` | Hero and headline ink |
| `#2AACE2` | Cyan build action |
| `#EC078D` | Magenta upload action |
| `#F5D825` | Yellow emphasis |
| `#FFFDFA` | Paper background |
| `#FFFFFF` | Card surface |

**Small apparel brand owner**

- Context: Needs custom transfers for a growing clothing business, but starts with individual artwork rather than a print-ready sheet.
- Goal: Understand the options and prepare the right order path.
- Barrier: Unsure how a gang sheet differs from an individual transfer or what files are needed.
- Decision trigger: Clear action labels, help text, print examples, artwork-readiness guidance and a visible review.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Discover | Read Make your art stick and inspect print imagery. | DTF terminology may be unfamiliar. | The headline, physical print photography and product cards communicate the offering. |
| Choose | Click Build a gang sheet or explore Custom transfers. | May not know which option fits the order. | Build, Upload and Transfer each have distinct labels and an explanation. |
| Prepare | Select Individual artwork files or Need file guidance and adjust quantity. | Not yet sure the artwork is ready. | The planner allows intent and quantity changes, with a visual preview; it does not claim to edit actual artwork. |
| Review | Click Review my order path. | Concern about committing to payment or a finished file. | The local summary states mode, artwork readiness and quantity; no data or payment is sent. |

**Experienced print buyer**

- Context: Already has a finished gang sheet for a scheduled print run.
- Goal: Skip introductory content and review an upload-ready order intent.
- Barrier: Repeated educational steps waste time; unclear file checks can cause rework.
- Decision trigger: A direct upload route and quick quantity review, with future file rules visible.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Arrive | Choose Upload finished art directly from the hero. | Landing pages can bury repeat-order actions. | The magenta hero action jumps straight to the order planner. |
| Verify | Confirm the Upload mode and Ready-to-print layout selection. | File compatibility may still be unknown. | Mode-specific guidance and artwork FAQ provide the context; actual preflight is not implemented. |
| Adjust | Set the intended quantity. | Uncertainty about whether the right count was selected. | The quantity counter and preview update immediately. |
| Review | Review the resulting order path. | A buyer needs verified price, delivery and payment before placing a real order. | The summary demonstrates intent only; checkout remains a future production requirement. |

#### Typography — Later implemented concept

**Desktop · 1348 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Arial, Helvetica, sans-serif` | 400, 600, 650, 700, 750, 800, 900, 950 | normal, italic | 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 22, 23, 24, 29, 31, 34, 40, 68, 77, 96, 122.67 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Other visible text | Arial, Helvetica, sans-serif / 800 / normal | 11, 14 |
| Other visible text | Arial, Helvetica, sans-serif / 750 / normal | 12, 14, 40 |
| Other visible text | Arial, Helvetica, sans-serif / 900 / normal | 10, 11 |
| Other visible text | Arial, Helvetica, sans-serif / 950 / normal | 9, 17, 29, 31, 34 |
| Other visible text | Arial, Helvetica, sans-serif / 600 / normal | 12 |
| Other visible text | Arial, Helvetica, sans-serif / 700 / normal | 14 |
| Navigation | Arial, Helvetica, sans-serif / 600 / normal | 14 |
| Buttons / actions | Arial, Helvetica, sans-serif / 800 / normal | 14, 16, 20 |
| Buttons / actions | Arial, Helvetica, sans-serif / 750 / normal | 13 |
| Buttons / actions | Arial, Helvetica, sans-serif / 700 / normal | 22 |
| Hero / H1 | Arial, Helvetica, sans-serif / 950 / normal | 122.67 |
| Hero / H1 | Arial, Helvetica, sans-serif / 950 / italic | 122.67 |
| Body / list | Arial, Helvetica, sans-serif / 400 / normal | 12, 14, 15, 16, 17, 18 |
| Section / H2 | Arial, Helvetica, sans-serif / 950 / normal | 68, 77, 96 |
| Section / H2 | Arial, Helvetica, sans-serif / 950 / italic | 96 |
| Subheadings | Arial, Helvetica, sans-serif / 700 / normal | 23, 24 |
| Labels / form / FAQ | Arial, Helvetica, sans-serif / 700 / normal | 14, 16 |
| Footer | Arial, Helvetica, sans-serif / 750 / normal | 40 |
| Footer | Arial, Helvetica, sans-serif / 900 / normal | 10 |
| Footer | Arial, Helvetica, sans-serif / 650 / normal | 14 |
| Footer | Arial, Helvetica, sans-serif / 400 / normal | 12 |

**Compact · 375 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Arial, Helvetica, sans-serif` | 400, 600, 650, 700, 750, 800, 900, 950 | normal, italic | 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 22, 23, 24, 29, 31, 32, 36, 42, 66 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Other visible text | Arial, Helvetica, sans-serif / 800 / normal | 11, 14 |
| Other visible text | Arial, Helvetica, sans-serif / 750 / normal | 12, 14, 32 |
| Other visible text | Arial, Helvetica, sans-serif / 900 / normal | 10, 11 |
| Other visible text | Arial, Helvetica, sans-serif / 950 / normal | 9, 14, 20, 29, 31 |
| Other visible text | Arial, Helvetica, sans-serif / 600 / normal | 12 |
| Other visible text | Arial, Helvetica, sans-serif / 700 / normal | 14 |
| Buttons / actions | Arial, Helvetica, sans-serif / 400 / normal | 14 |
| Buttons / actions | Arial, Helvetica, sans-serif / 800 / normal | 14, 16, 20 |
| Buttons / actions | Arial, Helvetica, sans-serif / 750 / normal | 13 |
| Buttons / actions | Arial, Helvetica, sans-serif / 700 / normal | 22 |
| Hero / H1 | Arial, Helvetica, sans-serif / 950 / normal | 66 |
| Hero / H1 | Arial, Helvetica, sans-serif / 950 / italic | 66 |
| Body / list | Arial, Helvetica, sans-serif / 400 / normal | 12, 14, 15, 16, 17, 18 |
| Section / H2 | Arial, Helvetica, sans-serif / 950 / normal | 36, 42 |
| Section / H2 | Arial, Helvetica, sans-serif / 950 / italic | 42 |
| Subheadings | Arial, Helvetica, sans-serif / 700 / normal | 23, 24 |
| Labels / form / FAQ | Arial, Helvetica, sans-serif / 700 / normal | 14, 16 |
| Footer | Arial, Helvetica, sans-serif / 750 / normal | 32 |
| Footer | Arial, Helvetica, sans-serif / 900 / normal | 10 |
| Footer | Arial, Helvetica, sans-serif / 650 / normal | 14 |
| Footer | Arial, Helvetica, sans-serif / 400 / normal | 12 |

Declared concept stylesheet sizes (including responsive functions): `9px`, `10px`, `11px`, `12px`, `13px`, `14px`, `15px`, `16px`, `17px`, `18px`, `20px`, `21px`, `22px`, `23px`, `24px`, `29px`, `31px`, `32px`, `66px`, `clamp(15px,3.2vw,34px)`, `clamp(27px,3.6vw,40px)`, `clamp(36px,5.3vw,68px)`, `clamp(36px,5.8vw,77px)`, `clamp(42px,8vw,96px)`, `clamp(62px,9vw,130px)`.

### Earlier project evidence

#### Earlier palette & audience

The cyan-magenta-yellow print identity stays recognizable. White navigation and near-black hero imagery create enough visual separation for two distinct ordering actions.

| HEX | Role |
|---|---|
| `#2AACE2` | Cyan create action |
| `#EC078D` | Magenta upload action |
| `#F5D825` | Print yellow |
| `#FFFFFF` | White surface |
| `#0D0C0F` | Hero shadow |

**Small apparel business owner**

- Context: Needs custom transfers for products and may not have a prepared printable layout.
- Goal: Understand DTF printing and create a gang sheet.
- Barrier: Unsure how to arrange artwork and start an order.
- Decision trigger: A clearly differentiated create path, product examples and FAQs.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Discover | Recognize custom DTF printing and the offer. | Unfamiliar production terminology. | Pair clear copy with printing imagery. |
| Choose | Select the create-gang-sheet route. | Confusing create and upload options. | Use distinct cyan and magenta buttons with explicit labels. |
| Prepare | Review examples, instructions and FAQs. | Unsure what artwork is needed. | Surface preparation guidance near order routes. |
| Proceed | Continue into the proposed creation flow. | Uncertainty about next steps or cost. | Give the path a dedicated CTA; validate order mechanics before implementation. |

**Experienced print buyer**

- Context: Already has a prepared gang sheet and wants to submit it efficiently.
- Goal: Find the upload route and confirm that the service fits the file.
- Barrier: Extra steps and unclear file requirements.
- Decision trigger: A direct upload option, preparation information and a contact route.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Arrive | Identify the upload path immediately. | A generic shop CTA adds unnecessary choices. | Place upload alongside create in the hero. |
| Verify | Read relevant print/service information. | Questions about file compatibility and requirements. | Provide focused FAQs and product context. |
| Upload intent | Choose the proposed upload action. | Concern about submitting the wrong file. | Plan a dedicated upload path with clear instructions. |
| Confirm intent | Review order or ask the business a question. | No verified checkout implementation in the design concept. | Keep the proposed action and contact path distinct; test checkout in a future build. |

#### Typography — Earlier project reference

Evidence: 2 PDF page(s); embedded font labels: Unnamed-T3.

Observed PDF point sizes: 10, 11, 12, 14, 15, 16, 18, 19, 24, 25, 27, 30, 32, 33, 34, 35, 36, 37, 38, 40, 41, 42, 43, 44, 45, 54, 57, 60, 65, 71, 74, 75, 80, 100, 110, 150, 154.

The PDF export retained glyphs and sizes but not usable original family names. The family is therefore unverified.

---

## Sedra — Developer portfolio

**Personal branding & digital design · Creative · Date not recorded**

A developer’s portfolio with a personality of its own.

A personal portfolio concept for Yara Alharbi that blends a technical identity with illustrated character-driven direction.

**Contribution:** Freelance design contribution. The portfolio identity, qualifications and experience shown belong to Yara Alharbi. Illustrations are shown as part of the supplied design; their original authorship is not claimed.

**Design decisions:**

- Use a dark technical palette, illustrated avatars and a connected storyline to make a developer portfolio visually memorable.
- Make the primary hiring action clear in the introduction, then bring readers through personality, skills and a GitHub call to action.
- Create component variants for buttons, social links, labels and skill cards so the visual system can be extended.

**Technology in the original/delivered project:**

- **Figma — Design & prototyping:** Personal-brand design, landing-page composition and UI component exploration.

#### Showcased work palette & audience

Blue-gray and graphite create a technical backdrop for Yara’s illustrated character. Pale text and muted lavender highlights support a readable, personalized developer brand.

| HEX | Role |
|---|---|
| `#161B25` | Dark navy canvas |
| `#272C3A` | Panel navy |
| `#EDEEEF` | Light text |
| `#AFB1B8` | Muted text |
| `#434858` | Slate accent |

**Technical recruiter**

- Context: Screens developer candidates and needs to understand Yara’s skills quickly.
- Goal: Identify relevant technical capabilities and open a hiring conversation.
- Barrier: Visual storytelling may obscure practical qualifications.
- Decision trigger: Clear headline, skills overview and hiring action.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Discover | Read the developer positioning in the hero. | Unsure about the candidate’s specialization. | Make the stack and role prominent in introductory copy. |
| Scan | Review skill icons and structured skill sections. | Hard to interpret icons without context. | Pair recognizable technology marks with readable labels. |
| Evaluate | Explore project and GitHub routes. | Skill claims without evidence. | Make evidence-oriented links discoverable in the portfolio concept. |
| Contact | Choose Hire Me or the contact route. | Hiring action buried beneath the narrative. | Keep a clear primary hiring action. |

**Technical collaborator**

- Context: Explores potential collaboration with another developer and wants examples of work.
- Goal: Learn Yara’s approach, find relevant projects and connect.
- Barrier: Too much emphasis on aesthetics without project context.
- Decision trigger: Personal introduction, technical skill evidence and repository access.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Connect | Recognize the developer’s identity and personality. | Portfolio visuals may distract from the main proposition. | Combine the illustrated avatar with an explicit developer headline. |
| Explore | Read the about and project sections. | Unclear project structure or role. | Use distinct sections for personal context and work. |
| Inspect | Follow the GitHub-oriented call to action. | Uncertainty about which evidence to review. | Give the repository route a clear, recognizable label. |
| Discuss | Use the proposed contact path to explore collaboration. | No live interaction verified in a design concept. | Provide a deliberate contact route in the intended flow. |

#### Typography — Showcased source

Evidence: 25 PDF page(s); embedded font labels: Unnamed-T3.

Observed PDF point sizes: 12, 15, 20, 24, 25, 28, 30, 31, 36, 45, 46, 47, 50, 54, 55, 65.

The PDF export retained glyphs and sizes but not usable original family names. The family is therefore unverified.

---

## SADINT — Redesign concept

**Corporate & logistics · Creative · Date not recorded**

Making a complicated customs-service journey easier to navigate.

A collaborative corporate redesign concept for a customs and international trade service business, with distinct service, document and quotation journeys.

**Contribution:** My contribution was to a collaborative redesign concept only. The original footer credits Daniel Francisco Mercado as developer; that attribution has been preserved. I do not claim to have programmed the underlying site.

**Design decisions:**

- Separate the service catalog from document requirements so customers can understand the process and prepare information.
- Use logistics photography, blue accents and consistent cards to give the corporate experience a coherent visual language.
- Create dedicated quotation and contact screens, along with reusable button and navigation states, to support a clearer inquiry journey.

**Technology in the original/delivered project:**

- **Figma — Design & prototyping:** Multi-screen corporate UX/UI concept with navigation and component-state studies.

### Later redesign concept (not a client release)

Redesigning the path from a shipment question to a scoped inquiry.

The earlier seven-screen Figma proposal separated company information, documentation and quotation. This independent iteration brings the key actions into a single corporate landing page so a buyer can recognize the service, understand the preparation process and prepare a structured inquiry without navigating several pages.

| Priority | Problem | Design response |
|---|---|---|
| High | The original hero divides attention between company information, metrics and navigation. | The cinematic maritime hero prioritizes a Spanish value proposition and direct quotation and service links. |
| High | Customs services and documentation may be confusing to a first-time importer. | Three service cards lead to the inquiry with a preselected operation; the four-item preparation checklist visibly tracks progress. |
| High | A generic quotation request may not communicate the operation or the customer’s level of preparation. | The inquiry prototype captures operation, preparation stage and customer type, then displays a local review summary. |
| Medium | Sample testimonials, metrics and watermarked imagery could undermine credibility if treated as verified. | The redesign avoids unverified numerical claims and uses a clearly identified illustrative generated hero alongside reference assets. |

**Trend rationale (as captured in project dossier):** Trade facilitation continues moving toward single-entry digital information and documentation. A guided intake borrows that principle without pretending to be a customs authority or a live Single Window.

**Proposed measures — not measured results:**

- Quotation path starts → review-summary completion
- Checklist completion and service-card selection
- Time and errors when preparing an inquiry; later, qualified request rate if connected

**Validate before production:** Confirm actual service scope, countries, service language, document requirements and licensed imagery. Test the checklist and inquiry in Spanish with first-time importers and logistics coordinators. Production must use a secure, business-approved submission path; this prototype sends nothing.

#### Proposed updated concept palette & audience

A cinematic ocean-blue hero and deep navy process section convey a corporate maritime identity. Maritime blue supports navigation and informational emphasis; gold marks the main action and visual focus. The neutral page background and white cards balance the dense hero. These HEX values are taken directly from the implemented redesign stylesheet.

| HEX | Role |
|---|---|
| `#102E3E` | Deep maritime ink |
| `#156D94` | Maritime accent |
| `#123B50` | Dark action |
| `#F3C648` | Gold primary action |
| `#F5F7F8` | Page background |
| `#FFFFFF` | Card and navigation surface |

**First-time importer**

- Context: Has an upcoming shipment and is unfamiliar with customs terminology or the initial preparation process.
- Goal: Understand the service and prepare an informed inquiry.
- Barrier: Uncertain about which service to choose or what information is needed.
- Decision trigger: Plain-language Spanish, low-commitment guidance, checklist and a clear review step.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Recognize | Read the maritime hero and explore Soluciones. | An unfamiliar industry can feel intimidating. | A clear corporate value proposition and three named service cards establish context. |
| Choose | Select a relevant service or Asesoría aduanera. | May be unsure whether the operation is an import or needs general guidance. | The service action jumps to Cotización with the relevant operation preselected; the selector offers general guidance. |
| Prepare | Review Cómo trabajamos and tick the information already available in Documentación. | May be missing some of the information. | A four-item progress checklist makes gaps visible without requiring uploads or claiming official requirements. |
| Review | Choose Explorando opciones and Primera operación; click Revisar mi consulta. | Concern about committing to a quote prematurely. | The local summary confirms selections without sending the inquiry or promising a price. |

**Business logistics coordinator**

- Context: Manages recurring shipments and needs a focused supplier conversation.
- Goal: Reach a relevant inquiry efficiently with operational context.
- Barrier: Generic forms may create a lengthy clarification cycle.
- Decision trigger: Clear service scope, a short intake and a reviewable summary.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Arrive | Use the Cotización entry in the header or hero. | A returning business user may not need introductory content. | A prominent direct quotation link bypasses the service explanation. |
| Scope | Pick Importación or Exportación and Empresa con operaciones recurrentes. | A general message would omit important context. | Structured operation and customer-type selectors communicate the task. |
| Prepare | Choose the current preparation stage; consult Documentación if needed. | Some shipment details may not yet be ready. | Stage choices distinguish exploration, shipment information and documents to review. |
| Review | Review the inquiry summary. | Unclear what will happen to commercially sensitive information. | The prototype explicitly stays local; a secure inquiry submission would require approval. |

#### Typography — Later implemented concept

**Desktop · 1348 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Arial, Helvetica, sans-serif` | 400, 600, 700, 750, 800, 900 | normal | 9, 11, 12, 13, 14, 15, 16, 17, 18, 20, 21, 22, 25, 37, 61.34, 89.96 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Other visible text | Arial, Helvetica, sans-serif / 900 / normal | 37 |
| Other visible text | Arial, Helvetica, sans-serif / 750 / normal | 9, 11, 12, 15, 16 |
| Other visible text | Arial, Helvetica, sans-serif / 400 / normal | 11 |
| Other visible text | Arial, Helvetica, sans-serif / 700 / normal | 11, 12, 13, 14 |
| Navigation | Arial, Helvetica, sans-serif / 600 / normal | 14 |
| Buttons / actions | Arial, Helvetica, sans-serif / 750 / normal | 14 |
| Buttons / actions | Arial, Helvetica, sans-serif / 800 / normal | 14 |
| Buttons / actions | Arial, Helvetica, sans-serif / 700 / normal | 14, 20 |
| Hero / H1 | Arial, Helvetica, sans-serif / 800 / normal | 89.96 |
| Body / list | Arial, Helvetica, sans-serif / 400 / normal | 12, 13, 14, 15, 16, 17, 18 |
| Body / list | Arial, Helvetica, sans-serif / 800 / normal | 21 |
| Section / H2 | Arial, Helvetica, sans-serif / 700 / normal | 61.34 |
| Subheadings | Arial, Helvetica, sans-serif / 700 / normal | 20, 22, 25 |
| Labels / form / FAQ | Arial, Helvetica, sans-serif / 400 / normal | 15 |
| Labels / form / FAQ | Arial, Helvetica, sans-serif / 700 / normal | 14, 16 |
| Footer | Arial, Helvetica, sans-serif / 900 / normal | 37 |
| Footer | Arial, Helvetica, sans-serif / 750 / normal | 9 |
| Footer | Arial, Helvetica, sans-serif / 400 / normal | 12, 14 |

**Compact · 375 CSS px viewport**

| Font stack | Weight(s) | Style(s) | Observed sizes (CSS px) |
|---|---|---|---|
| `Arial, Helvetica, sans-serif` | 400, 700, 750, 800, 900 | normal | 9, 11, 12, 13, 14, 15, 16, 17, 20, 21, 22, 25, 31, 34, 48 |

| Visible semantic role | Font family / weight / style | Sizes (CSS px) |
|---|---|---|
| Other visible text | Arial, Helvetica, sans-serif / 900 / normal | 31 |
| Other visible text | Arial, Helvetica, sans-serif / 750 / normal | 9, 11, 12, 15, 16 |
| Other visible text | Arial, Helvetica, sans-serif / 400 / normal | 11 |
| Other visible text | Arial, Helvetica, sans-serif / 700 / normal | 11, 12, 13 |
| Buttons / actions | Arial, Helvetica, sans-serif / 400 / normal | 14 |
| Buttons / actions | Arial, Helvetica, sans-serif / 800 / normal | 14 |
| Buttons / actions | Arial, Helvetica, sans-serif / 750 / normal | 14 |
| Buttons / actions | Arial, Helvetica, sans-serif / 700 / normal | 14, 20 |
| Hero / H1 | Arial, Helvetica, sans-serif / 800 / normal | 48 |
| Body / list | Arial, Helvetica, sans-serif / 400 / normal | 12, 13, 14, 15, 16, 17 |
| Body / list | Arial, Helvetica, sans-serif / 800 / normal | 21 |
| Section / H2 | Arial, Helvetica, sans-serif / 700 / normal | 34 |
| Subheadings | Arial, Helvetica, sans-serif / 700 / normal | 20, 22, 25 |
| Labels / form / FAQ | Arial, Helvetica, sans-serif / 400 / normal | 15 |
| Labels / form / FAQ | Arial, Helvetica, sans-serif / 700 / normal | 14, 16 |
| Footer | Arial, Helvetica, sans-serif / 900 / normal | 31 |
| Footer | Arial, Helvetica, sans-serif / 750 / normal | 9 |
| Footer | Arial, Helvetica, sans-serif / 400 / normal | 12, 14 |

Declared concept stylesheet sizes (including responsive functions): `9px`, `11px`, `12px`, `13px`, `14px`, `15px`, `16px`, `17px`, `18px`, `20px`, `21px`, `22px`, `25px`, `31px`, `37px`, `48px`, `clamp(34px,4.5vw,65px)`, `clamp(47px,6.6vw,92px)`.

### Earlier project evidence

#### Earlier palette & audience

Shipping-blue visual tones reinforce the logistics context. White navigation and light surfaces clarify information; gold highlights moments of emphasis without overwhelming the corporate palette.

| HEX | Role |
|---|---|
| `#1F6590` | Maritime blue |
| `#3182CD` | Action blue |
| `#FCBF22` | Gold emphasis |
| `#184660` | Deep ocean |
| `#FFFFFF` | White surface |

**First-time importer**

- Context: Needs help navigating customs and international trade services.
- Goal: Understand the service options and know what documents are needed before asking for help.
- Barrier: Unfamiliar processes, documents and terminology.
- Decision trigger: Clear service descriptions, dedicated document guidance and a quotation route.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Orient | Identify the customs and trade offering on entry. | Uncertainty about what the business does. | Use a descriptive headline and shipping imagery. |
| Explore | Choose a relevant service from the proposed catalog. | Industry terminology can be intimidating. | Separate services into clearly named modules. |
| Prepare | Review the dedicated documents screen. | Missing requirements may delay a conversation. | Make document guidance independently accessible. |
| Request | Open the proposed quotation/contact screen. | Unclear information required for a quote. | Design a dedicated quotation path rather than relying on a general contact page. |

**Business logistics coordinator**

- Context: Arranges freight or customs support and compares potential service providers.
- Goal: Assess company fit and request a scoped quote efficiently.
- Barrier: Service scope and requirements may be difficult to compare.
- Decision trigger: Structured offerings, credibility information and a dedicated quote route.

| Stage | Action | Friction | Design response |
|---|---|---|---|
| Discover | Recognize the international-trade positioning. | Unclear fit for recurring business logistics. | Use the trade-focused proposition and services navigation. |
| Assess | Review service and company screens. | Capabilities hidden within general marketing copy. | Separate service and company information. |
| Validate | Check documents and testimonials. | Uncertainty about process and required inputs. | Make documentary requirements and trust information discoverable. |
| Inquire | Choose the proposed quotation screen. | Complex service request needs scoping. | Give quotation and contact their own routes in the redesign concept. |

#### Typography — Earlier project reference

Evidence: 21 PDF page(s); embedded font labels: Unnamed-T3.

Observed PDF point sizes: 12, 12.8, 13.3, 14.4, 15.8, 16, 17.6, 19.2, 20.8, 24, 28.8, 31.7, 32, 40, 48, 56.

The PDF export retained glyphs and sizes but not usable original family names. The family is therefore unverified.

---

## Maintain the design reference

When adding a case, record the role and permission first, then update the project catalog, UX dossier and type evidence independently. If the visual is a new concept, retain the older source under its own version and mark proposed outcomes accordingly. Compare freshly captured screenshots at desktop, tablet and mobile widths before claiming fidelity. Do not assign a typeface based only on a raster or anonymous PDF font. See the implementation handbook and feedback ledger for evolution and QA.
