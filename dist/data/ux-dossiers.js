/* Retrospective UX analysis, derived from original visual references; not verified user research. */
(() => {
  const c=(hex,role)=>({hex,role});
  const step=(stage,action,friction,response)=>({stage,action,friction,response});
  const person=(role,context,goal,barrier,decision,journey)=>({role,context,goal,barrier,decision,journey});
  window.PORTFOLIO_UX_DOSSIERS={
    'workcorp-nicaragua':{
      rationale:'Graphite and deep navy give infrastructure a technical foundation. Electric blue identifies actions; white and steel-gray support a readable, enterprise-oriented hierarchy.',
      palette:[c('#090F17','Graphite navy'),c('#075ED0','Primary action'),c('#0057A0','Brand blue'),c('#F4F3EF','Light surface'),c('#6A7381','Steel neutral')],
      personas:[
        person('IT infrastructure manager','Responsible for keeping a business’s network and critical facilities reliable.','Find an engineering partner capable of supporting a specific infrastructure need.','Broad claims without clear technical scope.','Relevant capabilities, project evidence and a low-commitment diagnostic.',[
          step('Recognize','Land on the homepage and identify critical-infrastructure expertise.','Unclear positioning or jargon.','Lead with the critical-operations headline and engineering visual.'),
          step('Explore','Compare data center, fiber and grounding solutions.','A long undifferentiated list of services.','Organize capabilities into recognizable solution categories.'),
          step('Validate','Review projects, technical partners and certifications.','Uncertainty about delivery capability.','Bring relevant evidence into the solution journey.'),
          step('Inquire','Request an initial diagnostic with the relevant context.','Not ready to commit to an entire project.','Use the diagnostic CTA as a lower-commitment first step.')
        ]),
        person('Procurement decision-maker','Evaluates vendors on behalf of a business and needs evidence to present internally.','Shortlist a credible provider and initiate a scoped conversation.','Difficulty comparing vendor expertise and service coverage.','Clear company profile, experience, partners and contact route.',[
          step('Discover','Review the company positioning and introduction.','Unclear fit for a corporate supplier shortlist.','State the engineering focus and experience upfront.'),
          step('Assess','Browse company profile and service coverage.','Capabilities scattered across the site.','Maintain consistent navigation to company and solutions pages.'),
          step('Shortlist','Review project examples and technology ecosystem.','Marketing claims without supporting context.','Use project visuals and partner/certification sections as evidence.'),
          step('Reach out','Start a diagnostic or contact conversation.','Uncertainty about what to ask for.','Offer a direct contact path and a clear introductory offer.')
        ])
      ]
    },
    'loud-looks-studio':{
      rationale:'Black and white keep the typography and booking CTA clean while warm, natural portrait tones make the actual styling the visual focus.',
      palette:[c('#010101','Charcoal type'),c('#FFFFFF','White surface'),c('#35261D','Warm shadow'),c('#8A5C3E','Portrait brown'),c('#929395','Neutral gray')],
      personas:[
        person('First-time locs or braids client','Explores a new personal style and wants to feel comfortable with a stylist.','Choose a suitable service and make an initial appointment.','Unsure whether the salon understands the desired look.','Visible examples, service categories and a welcoming first-visit offer.',[
          step('Discover','See the full-bleed styling portrait.','Hard to assess the studio’s aesthetic from generic copy.','Let authentic-looking service imagery introduce the style.'),
          step('Choose','Compare locs and braids options.','Unfamiliar service terminology.','Separate the major services into visual categories.'),
          step('Build trust','Review studio information, pictures and first-visit promotion.','Hesitation about a new stylist.','Use visual examples and studio context together.'),
          step('Book','Follow the appointment call to action.','Not knowing the next step after browsing.','Keep booking prominent and connected to service details.')
        ]),
        person('Returning styling client','Already knows their preferred style and is seeking maintenance or a new appointment.','Locate the relevant service and rebook quickly.','Repeatedly navigating introductory content.','Fast booking access and easy-to-scan service information.',[
          step('Return','Open the homepage, often on mobile.','Large hero can delay access to action.','Keep a direct appointment CTA near the beginning.'),
          step('Find','Scan services for the desired style or maintenance.','Ambiguous categories.','Use clearly named locs and braids sections.'),
          step('Confirm','Check studio details before booking.','Uncertainty about availability or service specifics.','Provide an accessible contact route for questions.'),
          step('Rebook','Select the appointment path.','Extra navigation steps.','Repeat the booking action at relevant points.')
        ])
      ]
    },
    'barry-helm':{
      rationale:'Night black and midnight blue support the atmospheric imagery; muted rose and plum carry its editorial mood while pale text preserves contrast.',
      palette:[c('#000000','Black canvas'),c('#141A2F','Midnight blue'),c('#76495A','Dusty rose'),c('#473A51','Muted plum'),c('#F3E7EB','Light text')],
      personas:[
        person('Curious first-time visitor','Explores spiritual and bodywork offerings and wants to understand the practitioner’s approach.','Learn what is offered and decide whether to contact the practitioner.','Unfamiliar terminology and uncertainty about what a session involves.','Clear descriptions, personal background and a pressure-free inquiry path.',[
          step('Orient','Read the introduction and recognize the service focus.','Atmospheric imagery may leave the offer abstract.','Pair the visual mood with a descriptive headline.'),
          step('Understand','Read Barry’s background and approach.','Uncertainty about the person behind the service.','Use the personal-brand biography and narrative sections.'),
          step('Compare','Explore individual offerings and descriptions.','Difficulty distinguishing unfamiliar options.','Give offerings separate sections and descriptive labels.'),
          step('Ask','Choose an inquiry or contact route.','Not ready to make a commitment.','Offer contact as a clear next step without promising outcomes.')
        ]),
        person('Intentional repeat visitor','Has previously read about an offering and returns to find details or make contact.','Locate the intended offering and contact information efficiently.','Long immersive page and competing service choices.','Recognizable service labels and a persistent way to contact.',[
          step('Return','Navigate from the homepage or saved link.','Long scrolling experience.','Use navigation that identifies offerings and contact.'),
          step('Locate','Find the relevant bodywork or spiritual offering.','Similar-looking editorial sections.','Use distinct service titles and visual separation.'),
          step('Review','Revisit the offering details and practitioner context.','Unclear practical next step.','Connect each description with a focused action.'),
          step('Contact','Use contact details to ask about a session.','Questions about scheduling or fit.','Make inquiry information straightforward to locate.')
        ])
      ]
    },
    'territory-fence':{
      rationale:'High-contrast black and white organize practical service information. Warm timber shades communicate the tangible material and craftsmanship seen in the original hero.',
      palette:[c('#FFFFFF','White surface'),c('#0A0905','Dark type / CTA'),c('#AD8449','Timber brown'),c('#F4DAA2','Natural wood'),c('#50361E','Deep timber')],
      personas:[
        person('Residential property owner','Researches a new fence for privacy, boundaries or appearance.','Find a suitable material and request a residential estimate.','Unsure about materials, installation and cost.','Clear material photographs, service details and a quote route.',[
          step('Discover','Recognize fencing as the core service.','Generic contractor messaging.','Show real fencing imagery alongside a clear headline.'),
          step('Compare','Explore wooden, vinyl, chain-link and other materials.','Hard to picture how a material will look.','Use visual examples and distinct service descriptions.'),
          step('Clarify','Read FAQs and determine how to request an estimate.','Questions about installation and scope.','Keep practical service answers and contact details accessible.'),
          step('Request','Submit or initiate a free quote request.','Uncertainty about what information to provide.','Make the quote action clear and invite project context.')
        ]),
        person('Commercial property manager','Needs boundary or security fencing for a managed property.','Assess whether the business can handle a commercial request.','Residential and commercial services may appear interchangeable.','Clear service scope and direct access to a conversation.',[
          step('Identify','Recognize the company as a fencing provider.','Uncertain commercial fit.','Use the residential/commercial service distinction.'),
          step('Assess','Review available materials and project types.','Hard to relate generic material lists to property needs.','Organize options by service and use case.'),
          step('Confirm','Check company information and frequently asked questions.','Concern about project scope and logistics.','Make company and contact information easy to find.'),
          step('Inquire','Ask for a commercial estimate with constraints.','Complex project cannot be priced from a basic page.','Provide a direct quote/contact path rather than inventing prices.')
        ])
      ]
    },
    'table4one':{
      rationale:'White and soft off-white communicate calm and clarity. Blue links the restrained service identity to booking actions, and botanical and stone tones echo the wellness photography.',
      palette:[c('#125C8E','Booking blue'),c('#FFFFFF','White surface'),c('#E7E9E6','Soft neutral'),c('#9AA592','Botanical sage'),c('#303031','Stone charcoal')],
      personas:[
        person('New massage client','Explores massage services and has not yet selected a treatment.','Understand the available options and request an appointment.','Service names may be unfamiliar; suitability requires a conversation.','Readable service descriptions, practitioner context and booking access.',[
          step('Arrive','Recognize the wellness focus from the headline and photography.','Uncertainty about what the practice offers.','Make the massage positioning visible on entry.'),
          step('Explore','Compare the distinct massage services.','Difficulty understanding differences between techniques.','Pair each service name with descriptive text and imagery.'),
          step('Clarify','Review practitioner information or ask about fit.','Questions about personal preferences or suitability.','Offer a contact path without making clinical promises.'),
          step('Book','Follow the appointment action.','Confusion about where to schedule.','Repeat a consistent booking CTA across relevant sections.')
        ]),
        person('Returning wellness client','Knows their preferred service and is looking for another appointment.','Get to the appropriate booking path with minimal effort.','Having to reread the full service catalog.','Quick appointment access and recognizable treatment names.',[
          step('Return','Open the homepage from a saved link.','Introductory content may slow a repeat visitor.','Keep the appointment CTA in the hero.'),
          step('Locate','Find the preferred massage service.','Similar visual treatment cards.','Use explicit service names.'),
          step('Confirm','Review service details or contact the practice.','Uncertainty about scheduling.','Ensure contact information is accessible.'),
          step('Schedule','Initiate the appointment.','Multiple competing actions.','Maintain a consistent primary booking action.')
        ])
      ]
    },
    'ceramic-enthusiasts':{
      rationale:'Near-black surfaces use negative space to showcase automotive photography. Electric cobalt draws attention to inquiry actions; metallic gray and pale text support the precision-oriented presentation.',
      palette:[c('#090809','Near-black canvas'),c('#003ACA','Cobalt action'),c('#262426','Graphite surface'),c('#C9C6CB','Metallic light'),c('#7F7A80','Muted gray')],
      personas:[
        person('Vehicle protection researcher','Owns a vehicle and wants to understand specialist paint-protection services.','Compare protection options and request a tailored quote.','Technical differences between coatings, film and correction are hard to interpret.','Specific service explanations, visual examples and a direct inquiry route.',[
          step('Discover','Identify automotive paint protection from the hero.','Generic detailing claims.','Use automotive-focused visuals and protection-specific messaging.'),
          step('Compare','Explore liquid PPF, ceramic coating and related services.','Similar technical terminology.','Make each specialist offering independently scannable.'),
          step('Validate','Review examples and credibility cues.','Skepticism about finish quality and service fit.','Pair service detail with relevant automotive imagery and trust signals.'),
          step('Request','Ask for a quote based on the vehicle and desired protection.','Needs a tailored recommendation.','Offer the quote or appointment path without claiming a universal price.')
        ]),
        person('Detailing enthusiast','Maintains a vehicle’s finish and compares premium specialist services.','Identify a targeted service such as paint correction, wheel or glass protection.','Difficulty distinguishing specialist services from general detailing.','Specific service labels, workmanship imagery and appointment access.',[
          step('Arrive','Recognize the premium positioning.','Visual presentation alone does not establish technical fit.','Pair dramatic imagery with specific service language.'),
          step('Locate','Find a paint, glass or wheel protection option.','Broad navigation can make a niche service difficult to locate.','Group specialist treatments in a dedicated service catalog.'),
          step('Evaluate','Review what the selected service addresses.','Questions about preparation or scope.','Provide service descriptions and a relevant inquiry action.'),
          step('Contact','Start a specialist consultation.','Unclear next step for a vehicle-specific need.','Use an appointment/quote path that enables a conversation.')
        ])
      ]
    },
    '3d-kingdom-services':{
      rationale:'Deep automotive shadows frame the dramatic hero; orange creates a distinct conversion accent. Warm neutral and white surfaces let detailing packages remain readable.',
      palette:[c('#10181C','Automotive charcoal'),c('#E24E20','Orange action'),c('#272320','Warm dark'),c('#847F76','Road neutral'),c('#FFFFFF','White type / surface')],
      personas:[
        person('Everyday vehicle owner','Wants their car cleaned and detailed without spending time comparing jargon.','Find a relevant cleaning package and contact the service.','Unsure which package matches their needs and budget.','Visible package descriptions, pricing context and an easy call to action.',[
          step('Discover','Recognize auto washing and detailing from the hero.','Ambiguous service category.','State the service directly next to automotive photography.'),
          step('Compare','Scan package options and service descriptions.','Packages may be difficult to distinguish.','Separate options into visual service groups.'),
          step('Decide','Check details, pricing context and testimonials.','Concern about what is included.','Show package distinctions and credibility information.'),
          step('Book','Choose the booking or call action.','Not knowing which contact route to use.','Make the contrasting orange CTA clearly identifiable.')
        ]),
        person('Car enthusiast','Wants a more thorough service or particular finish treatment.','Find the suitable higher-detail offering and discuss their vehicle.','A generic wash description may not address specialist needs.','Detailed package scope, automotive visual evidence and direct contact.',[
          step('Explore','Enter via automotive imagery and service headline.','Uncertainty about specialist capability.','Make the detailing focus explicit on the homepage.'),
          step('Investigate','Compare comprehensive and targeted service options.','Inconsistent descriptions hinder comparison.','Give each package an individual visual and description.'),
          step('Evaluate','Review business background and reviews.','Not enough information to determine vehicle fit.','Allow the visitor to check trust information and ask questions.'),
          step('Inquire','Contact the business about the specific vehicle.','Complex needs cannot be resolved from a package alone.','Provide a direct inquiry route from service details.')
        ])
      ]
    },
    'aaa-tree-service':{
      rationale:'Landscape greens make outdoor work immediately apparent. Bright leaf-green and yellow-green draw the eye to actions or highlighted text; dark forest and white balance the natural imagery.',
      palette:[c('#081712','Forest shadow'),c('#80B918','Leaf-green action'),c('#D4D700','Headline highlight'),c('#516D30','Landscape green'),c('#FFFFFF','White surface')],
      personas:[
        person('Homeowner maintaining a yard','Needs help with trimming, removal or landscape maintenance around their home.','Identify the service and request an estimate.','Uncertainty about which work category matches the problem.','Recognizable service descriptions and a free-quote path.',[
          step('Discover','Recognize outdoor and tree services from the hero.','Generic landscaping language.','Use outdoor imagery and service-specific navigation.'),
          step('Identify','Browse tree removal, trimming, pruning and related work.','Similar service names.','Give each offering its own visual and description.'),
          step('Confirm','Review service context and testimonials.','Concern about reliability and scope.','Surface credibility cues and contact information.'),
          step('Request','Request an estimate with the property details.','Needs a site-specific price.','Make the free-estimate action clear and accessible.')
        ]),
        person('Property maintenance coordinator','Manages outdoor areas and needs to arrange recurring or project-specific work.','Check service coverage and establish a contact for maintenance needs.','Unclear breadth of services or ability to support multiple tasks.','A scannable catalog, company information and direct contact.',[
          step('Find','Visit the home page and identify the company focus.','Hard to distinguish tree specialists from general maintenance.','Present recognizable tree and landscaping language.'),
          step('Scope','Review stump, tree and landscape service categories.','Multiple requirements spread across sections.','Use a structured visual catalog.'),
          step('Shortlist','Check company information and customer feedback.','Uncertainty about reliability for ongoing work.','Make trust and contact details available alongside services.'),
          step('Connect','Start an estimate conversation with job requirements.','Needs a customized scope rather than a fixed package.','Direct the visitor to the contact/estimate path.')
        ])
      ]
    },
    'maryland-dtf':{
      rationale:'The cyan-magenta-yellow print identity stays recognizable. White navigation and near-black hero imagery create enough visual separation for two distinct ordering actions.',
      palette:[c('#2AACE2','Cyan create action'),c('#EC078D','Magenta upload action'),c('#F5D825','Print yellow'),c('#FFFFFF','White surface'),c('#0D0C0F','Hero shadow')],
      personas:[
        person('Small apparel business owner','Needs custom transfers for products and may not have a prepared printable layout.','Understand DTF printing and create a gang sheet.','Unsure how to arrange artwork and start an order.','A clearly differentiated create path, product examples and FAQs.',[
          step('Discover','Recognize custom DTF printing and the offer.','Unfamiliar production terminology.','Pair clear copy with printing imagery.'),
          step('Choose','Select the create-gang-sheet route.','Confusing create and upload options.','Use distinct cyan and magenta buttons with explicit labels.'),
          step('Prepare','Review examples, instructions and FAQs.','Unsure what artwork is needed.','Surface preparation guidance near order routes.'),
          step('Proceed','Continue into the proposed creation flow.','Uncertainty about next steps or cost.','Give the path a dedicated CTA; validate order mechanics before implementation.')
        ]),
        person('Experienced print buyer','Already has a prepared gang sheet and wants to submit it efficiently.','Find the upload route and confirm that the service fits the file.','Extra steps and unclear file requirements.','A direct upload option, preparation information and a contact route.',[
          step('Arrive','Identify the upload path immediately.','A generic shop CTA adds unnecessary choices.','Place upload alongside create in the hero.'),
          step('Verify','Read relevant print/service information.','Questions about file compatibility and requirements.','Provide focused FAQs and product context.'),
          step('Upload intent','Choose the proposed upload action.','Concern about submitting the wrong file.','Plan a dedicated upload path with clear instructions.'),
          step('Confirm intent','Review order or ask the business a question.','No verified checkout implementation in the design concept.','Keep the proposed action and contact path distinct; test checkout in a future build.')
        ])
      ]
    },
    'sedra-landing':{
      rationale:'Blue-gray and graphite create a technical backdrop for Yara’s illustrated character. Pale text and muted lavender highlights support a readable, personalized developer brand.',
      palette:[c('#161B25','Dark navy canvas'),c('#272C3A','Panel navy'),c('#EDEEEF','Light text'),c('#AFB1B8','Muted text'),c('#434858','Slate accent')],
      personas:[
        person('Technical recruiter','Screens developer candidates and needs to understand Yara’s skills quickly.','Identify relevant technical capabilities and open a hiring conversation.','Visual storytelling may obscure practical qualifications.','Clear headline, skills overview and hiring action.',[
          step('Discover','Read the developer positioning in the hero.','Unsure about the candidate’s specialization.','Make the stack and role prominent in introductory copy.'),
          step('Scan','Review skill icons and structured skill sections.','Hard to interpret icons without context.','Pair recognizable technology marks with readable labels.'),
          step('Evaluate','Explore project and GitHub routes.','Skill claims without evidence.','Make evidence-oriented links discoverable in the portfolio concept.'),
          step('Contact','Choose Hire Me or the contact route.','Hiring action buried beneath the narrative.','Keep a clear primary hiring action.')
        ]),
        person('Technical collaborator','Explores potential collaboration with another developer and wants examples of work.','Learn Yara’s approach, find relevant projects and connect.','Too much emphasis on aesthetics without project context.','Personal introduction, technical skill evidence and repository access.',[
          step('Connect','Recognize the developer’s identity and personality.','Portfolio visuals may distract from the main proposition.','Combine the illustrated avatar with an explicit developer headline.'),
          step('Explore','Read the about and project sections.','Unclear project structure or role.','Use distinct sections for personal context and work.'),
          step('Inspect','Follow the GitHub-oriented call to action.','Uncertainty about which evidence to review.','Give the repository route a clear, recognizable label.'),
          step('Discuss','Use the proposed contact path to explore collaboration.','No live interaction verified in a design concept.','Provide a deliberate contact route in the intended flow.')
        ])
      ]
    },
    'sadint':{
      rationale:'Shipping-blue visual tones reinforce the logistics context. White navigation and light surfaces clarify information; gold highlights moments of emphasis without overwhelming the corporate palette.',
      palette:[c('#1F6590','Maritime blue'),c('#3182CD','Action blue'),c('#FCBF22','Gold emphasis'),c('#184660','Deep ocean'),c('#FFFFFF','White surface')],
      personas:[
        person('First-time importer','Needs help navigating customs and international trade services.','Understand the service options and know what documents are needed before asking for help.','Unfamiliar processes, documents and terminology.','Clear service descriptions, dedicated document guidance and a quotation route.',[
          step('Orient','Identify the customs and trade offering on entry.','Uncertainty about what the business does.','Use a descriptive headline and shipping imagery.'),
          step('Explore','Choose a relevant service from the proposed catalog.','Industry terminology can be intimidating.','Separate services into clearly named modules.'),
          step('Prepare','Review the dedicated documents screen.','Missing requirements may delay a conversation.','Make document guidance independently accessible.'),
          step('Request','Open the proposed quotation/contact screen.','Unclear information required for a quote.','Design a dedicated quotation path rather than relying on a general contact page.')
        ]),
        person('Business logistics coordinator','Arranges freight or customs support and compares potential service providers.','Assess company fit and request a scoped quote efficiently.','Service scope and requirements may be difficult to compare.','Structured offerings, credibility information and a dedicated quote route.',[
          step('Discover','Recognize the international-trade positioning.','Unclear fit for recurring business logistics.','Use the trade-focused proposition and services navigation.'),
          step('Assess','Review service and company screens.','Capabilities hidden within general marketing copy.','Separate service and company information.'),
          step('Validate','Check documents and testimonials.','Uncertainty about process and required inputs.','Make documentary requirements and trust information discoverable.'),
          step('Inquire','Choose the proposed quotation screen.','Complex service request needs scoping.','Give quotation and contact their own routes in the redesign concept.')
        ])
      ]
    },
    'creative-portfolio':{
      rationale:'The original editorial identity mixes saturated violet and orange with monochrome portraits, creating a recognizable creative voice across María’s portfolio spreads.',
      palette:[c('#32024B','Deep violet'),c('#620191','Signature purple'),c('#FE8439','Orange highlight'),c('#D5D4D5','Portrait neutral'),c('#0B030F','Deep shadow')],
      personas:[
        person('Creative client','Reviews María’s portfolio to decide whether her visual approach fits a freelance brief.','Understand her style, capabilities and range of creative work.','A visually expressive portfolio can be hard to scan for a specific discipline.','Strong introduction, organized capability spreads and a clear contact intent.',[
          step('Discover','Read the introduction and recognize María’s personal identity.','Unclear creative specialization.','Pair the portrait with a prominent designer title.'),
          step('Explore','Move through the capability and creative work spreads.','Difficulty locating a suitable discipline.','Use distinct full-width spreads with clear headings.'),
          step('Evaluate','Review relevant visual examples.','Not enough context to interpret the designer’s range.','Give examples their own space within the editorial sequence.'),
          step('Connect','Identify the intended contact stage.','Private contact details are not part of this public case study.','Show the contact layout without disclosing personal information.')
        ]),
        person('Creative hiring reviewer','Scans the editorial portfolio to evaluate design versatility and presentation skills.','Identify relevant capability areas and decide whether to request a conversation.','Long portfolio may take time to review.','Distinct sections, recognizable visual hierarchy and a coherent narrative.',[
          step('Orient','Read María’s introduction and profile.','Limited time for an initial review.','Lead with concise personal positioning.'),
          step('Scan','Find relevant creative and software capability spreads.','Dense information can hide relevant skills.','Maintain clear, visually differentiated editorial sections.'),
          step('Review','Inspect selected work and visual treatments.','Unclear relationship between tools and output.','Pair capability information with related visual examples where available.'),
          step('Decide','Determine whether to initiate a conversation.','Contact information is intentionally redacted in this showcase.','Preserve the designed contact stage while respecting privacy.')
        ])
      ]
    }
  };
})();
