/* UX rationale for the four independent, implemented landing-page redesign concepts.
   Original project records and their retrospective wireframes remain unchanged.
   Personas and outcomes are hypotheses; no client research or results are asserted. */
(() => {
 const c=(hex,role)=>({hex,role});
 const s=(stage,action,friction,response)=>({stage,action,friction,response});
 const person=(role,context,goal,barrier,decision,journey)=>({role,context,goal,barrier,decision,journey});
 const fix=(priority,issue,proposal,impact)=>({priority,issue,proposal,impact});
 const records={
  'sadint':{
   title:'Redesigning the path from a shipment question to a scoped inquiry.',
   strategy:'The earlier seven-screen Figma proposal separated company information, documentation and quotation. This independent iteration brings the key actions into a single corporate landing page so a buyer can recognize the service, understand the preparation process and prepare a structured inquiry without navigating several pages.',
   audit:[
    fix('High','The original hero divides attention between company information, metrics and navigation.','The cinematic maritime hero prioritizes a Spanish value proposition and direct quotation and service links.','Help a visitor quickly identify the offer and start the relevant task.'),
    fix('High','Customs services and documentation may be confusing to a first-time importer.','Three service cards lead to the inquiry with a preselected operation; the four-item preparation checklist visibly tracks progress.','Reduce uncertainty and help the visitor assemble useful context without making definitive customs claims.'),
    fix('High','A generic quotation request may not communicate the operation or the customer’s level of preparation.','The inquiry prototype captures operation, preparation stage and customer type, then displays a local review summary.','Support more focused conversations and fewer avoidable clarification questions.'),
    fix('Medium','Sample testimonials, metrics and watermarked imagery could undermine credibility if treated as verified.','The redesign avoids unverified numerical claims and uses a clearly identified illustrative generated hero alongside reference assets.','Build a more credible visual direction while leaving formal approval of evidence and service details to the business.')
   ],
   measures:['Quotation path starts → review-summary completion','Checklist completion and service-card selection','Time and errors when preparing an inquiry; later, qualified request rate if connected'],
   validate:'Confirm actual service scope, countries, service language, document requirements and licensed imagery. Test the checklist and inquiry in Spanish with first-time importers and logistics coordinators. Production must use a secure, business-approved submission path; this prototype sends nothing.',
   rationale:'A cinematic ocean-blue hero and deep navy process section convey a corporate maritime identity. Maritime blue supports navigation and informational emphasis; gold marks the main action and visual focus. The neutral page background and white cards balance the dense hero. These HEX values are taken directly from the implemented redesign stylesheet.',
   palette:[c('#102E3E','Deep maritime ink'),c('#156D94','Maritime accent'),c('#123B50','Dark action'),c('#F3C648','Gold primary action'),c('#F5F7F8','Page background'),c('#FFFFFF','Card and navigation surface')],
   personas:[
    person('First-time importer','Has an upcoming shipment and is unfamiliar with customs terminology or the initial preparation process.','Understand the service and prepare an informed inquiry.','Uncertain about which service to choose or what information is needed.','Plain-language Spanish, low-commitment guidance, checklist and a clear review step.',[
     s('Recognize','Read the maritime hero and explore Soluciones.','An unfamiliar industry can feel intimidating.','A clear corporate value proposition and three named service cards establish context.'),
     s('Choose','Select a relevant service or Asesoría aduanera.','May be unsure whether the operation is an import or needs general guidance.','The service action jumps to Cotización with the relevant operation preselected; the selector offers general guidance.'),
     s('Prepare','Review Cómo trabajamos and tick the information already available in Documentación.','May be missing some of the information.','A four-item progress checklist makes gaps visible without requiring uploads or claiming official requirements.'),
     s('Review','Choose Explorando opciones and Primera operación; click Revisar mi consulta.','Concern about committing to a quote prematurely.','The local summary confirms selections without sending the inquiry or promising a price.')
    ]),
    person('Business logistics coordinator','Manages recurring shipments and needs a focused supplier conversation.','Reach a relevant inquiry efficiently with operational context.','Generic forms may create a lengthy clarification cycle.','Clear service scope, a short intake and a reviewable summary.',[
     s('Arrive','Use the Cotización entry in the header or hero.','A returning business user may not need introductory content.','A prominent direct quotation link bypasses the service explanation.'),
     s('Scope','Pick Importación or Exportación and Empresa con operaciones recurrentes.','A general message would omit important context.','Structured operation and customer-type selectors communicate the task.'),
     s('Prepare','Choose the current preparation stage; consult Documentación if needed.','Some shipment details may not yet be ready.','Stage choices distinguish exploration, shipment information and documents to review.'),
     s('Review','Review the inquiry summary.','Unclear what will happen to commercially sensitive information.','The prototype explicitly stays local; a secure inquiry submission would require approval.')
    ])
   ]
  },
  'maryland-dtf':{
   title:'Redesigning the storefront around the way people order.',
   strategy:'The earlier Figma layouts experimented with a compact and an expanded storefront. This independent redesign uses bold retail typography and a product-led order planner. The priority is to distinguish the three paths before a customer gets lost in promotional content.',
   audit:[
    fix('High','Long promotional sections and print terminology can obscure the next step.','The high-contrast hero immediately offers Build a gang sheet and Upload finished art, with individual transfers available in the product catalog.','Make the right entry path easier to recognize.'),
    fix('High','The earlier create and upload buttons did not make their next steps tangible.','A single order planner changes the mode, artwork-readiness selection, explanation and visual order preview.','Make each choice meaningful and reduce uncertainty about preparing artwork.'),
    fix('Medium','New buyers need context; repeat buyers may not need a full product explanation.','Product examples, How it works, print gallery and FAQs support discovery while direct hero actions jump to the planner.','Let visitors learn or move quickly depending on their familiarity.'),
    fix('High','Actual artwork uploads, preflight, prices and checkout were not established in the supplied concepts.','The prototype offers quantity and a reviewable order-path summary, with no file submissions, payment or invented price.','Validate order intent before committing to a real store build.')
   ],
   measures:['Build, upload and transfer selection → completed order-path review','Correct path chosen on first attempt; quantity and readiness correction rate','Future preflight recovery and checkout completion only after integration'],
   validate:'Validate accepted file types, dimensions, resolution, quantity rules, pricing, turnaround and delivery with the print team. Test novices and repeat buyers. A production gang-sheet editor, uploader, file validation and checkout would be separate implementation work.',
   rationale:'The redesign pairs charcoal retail typography with the signature cyan, magenta and yellow print palette. Cyan identifies the build action, magenta distinguishes upload, and yellow highlights key editorial moments. Warm paper-white supports product photography and reduces visual fatigue. Values are the actual implemented CSS colors, not approximate samples.',
   palette:[c('#171620','Hero and headline ink'),c('#2AACE2','Cyan build action'),c('#EC078D','Magenta upload action'),c('#F5D825','Yellow emphasis'),c('#FFFDFA','Paper background'),c('#FFFFFF','Card surface')],
   personas:[
    person('Small apparel brand owner','Needs custom transfers for a growing clothing business, but starts with individual artwork rather than a print-ready sheet.','Understand the options and prepare the right order path.','Unsure how a gang sheet differs from an individual transfer or what files are needed.','Clear action labels, help text, print examples, artwork-readiness guidance and a visible review.',[
     s('Discover','Read Make your art stick and inspect print imagery.','DTF terminology may be unfamiliar.','The headline, physical print photography and product cards communicate the offering.'),
     s('Choose','Click Build a gang sheet or explore Custom transfers.','May not know which option fits the order.','Build, Upload and Transfer each have distinct labels and an explanation.'),
     s('Prepare','Select Individual artwork files or Need file guidance and adjust quantity.','Not yet sure the artwork is ready.','The planner allows intent and quantity changes, with a visual preview; it does not claim to edit actual artwork.'),
     s('Review','Click Review my order path.','Concern about committing to payment or a finished file.','The local summary states mode, artwork readiness and quantity; no data or payment is sent.')
    ]),
    person('Experienced print buyer','Already has a finished gang sheet for a scheduled print run.','Skip introductory content and review an upload-ready order intent.','Repeated educational steps waste time; unclear file checks can cause rework.','A direct upload route and quick quantity review, with future file rules visible.',[
     s('Arrive','Choose Upload finished art directly from the hero.','Landing pages can bury repeat-order actions.','The magenta hero action jumps straight to the order planner.'),
     s('Verify','Confirm the Upload mode and Ready-to-print layout selection.','File compatibility may still be unknown.','Mode-specific guidance and artwork FAQ provide the context; actual preflight is not implemented.'),
     s('Adjust','Set the intended quantity.','Uncertainty about whether the right count was selected.','The quantity counter and preview update immediately.'),
     s('Review','Review the resulting order path.','A buyer needs verified price, delivery and payment before placing a real order.','The summary demonstrates intent only; checkout remains a future production requirement.')
    ])
   ]
  },
  'aaa-tree-service':{
   title:'Redesigning service discovery into an estimate-ready journey.',
   strategy:'The original agency website introduced a wide range of outdoor services. This independent concept focuses on a local customer’s property problem, then makes it easier to distinguish tree care from landscaping and describe the job before a quote conversation.',
   audit:[
    fix('High','The original aerial landscape hero is atmospheric but does not immediately clarify the tree-service offering.','Tree-care photography, an explicit tree-care positioning line and the estimate CTA establish the service focus in the hero.','Help local visitors quickly determine whether this business fits the job.'),
    fix('High','An extensive service list mixes tree work and landscaping.','Tree care and Landscaping category controls filter the service cards, and the default view prioritizes tree care.','Reduce scanning effort and improve service recognition.'),
    fix('High','Generic booking and quote actions do not help the customer describe the work.','A service-card estimate action preselects the service and jumps to an estimate planner with property type and scope.','Prepare more useful job context without suggesting an inaccurate fixed price.'),
    fix('Medium','Unverified testimonials, insurance, coverage and job photos should not become unsupported trust claims.','The new approach and process sections explain scope and the estimate steps without inventing reviews or credentials.','Build confidence through transparency; verify local coverage and credentials before a real launch.')
   ],
   measures:['Service category selection → estimate-path review','Correct service and property-type selection on mobile','Future qualified inquiry rate and service-area fit after production integration'],
   validate:'Confirm service offerings, service radius, insurance and licensing claims, accurate job photography, response expectations and a real contact route. Test a homeowner and a managed-property decision-maker with realistic tasks. The prototype never sends an estimate.',
   rationale:'Forest green and dark woodland ink frame the tree-care imagery. Lime green makes the primary CTA visible over the hero and accent sections; a warm off-white background and white cards keep the service catalog easy to scan. These colors come directly from the redesign CSS.',
   palette:[c('#173C24','Forest green'),c('#152B1C','Woodland ink'),c('#3C6529','Service action green'),c('#C5E76A','Lime CTA and highlight'),c('#F4F4EC','Warm page background'),c('#FFFFFF','Service card surface')],
   personas:[
    person('Homeowner maintaining a yard','Has a specific tree or outdoor maintenance concern at home and wants to know whether the service is offered.','Identify the work and prepare an estimate request.','Not sure which category or scope describes the job.','Specific service pictures, plain descriptions, property and scope selections.',[
     s('Discover','Arrive at the tree-care hero and explore services.','Unclear whether the company specializes in tree work.','Tree-care photography and descriptive positioning are visible before the first scroll.'),
     s('Identify','Use Tree care; pick removal, trimming, pruning or stump work.','Similar services may be hard to distinguish.','Category filters and separate cards simplify the choice.'),
     s('Specify','Select the service’s Request estimate action, then Residential property and scope.','The customer may not know the exact work required.','The selected service carries into the planner; Need guidance on scope is available.'),
     s('Review','Click Review estimate request.','A site-specific valuation is needed before work can be agreed.','The local summary shows selected details and clearly states that no request was sent.')
    ]),
    person('Property maintenance coordinator','Manages a commercial or shared property and may need ongoing outdoor maintenance.','Determine service fit and prepare a recurring-work inquiry.','Broad catalogs can obscure landscape maintenance or managed-property options.','Service grouping, managed-property scope, a clear estimate process.',[
     s('Find','Use the Services navigation link and choose Landscaping if relevant.','Tree care and landscaping may be mixed together.','The two-category navigation separates the work types.'),
     s('Compare','Review landscape design, sod installation or outdoor maintenance.','The exact scope may vary across properties.','Distinct cards and the approach section communicate a tailored process.'),
     s('Scope','Start an estimate, select Commercial / managed property and Ongoing maintenance.','Generic contact forms may not distinguish a recurring engagement.','Property type and scope controls capture that distinction.'),
     s('Review','Review the estimate request before contacting the company.','A real estimate requires coverage, site visit and other business details.','The prototype produces a context summary, not a submitted quote or confirmed service.')
    ])
   ]
  },
  'table4one':{
   title:'Redesigning treatment discovery into a calmer appointment path.',
   strategy:'The original service website presented several massage treatments and recurring appointment links. This independent redesign keeps that calm character while separating first-time exploration from returning-client scheduling intent and making the session preference visible before any booking.',
   audit:[
    fix('High','A long list of treatments may be hard to compare for a new visitor.','Five distinct treatment cards use recognizable labels, concise descriptions, reference photography and a Choose treatment action.','Help visitors explore at their own pace without treating the marketing page as medical guidance.'),
    fix('High','Repeated appointment buttons do not distinguish a first-time visitor from a returning client.','The hero offers Explore treatments and Returning client; selecting the returning path jumps directly to the appointment planner.','Make repeat visits shorter while retaining an exploratory route.'),
    fix('Medium','The earlier service list and booking action leave the selected session context unclear.','Treatment selection carries into the planner; available duration preferences change by treatment according to the reference, with a discussion option when unsure.','Reduce mismatches in service and session-length preferences before a real appointment request.'),
    fix('Medium','A visitor may have questions about suitability or scheduling before committing.','An Ask a question first choice and FAQs sit alongside the appointment preference review; no health information is collected.','Keep the next step low-pressure and avoid implying clinical suitability or confirmed availability.')
   ],
   measures:['Treatment selection → appointment-path review','Returning-client task time and correct service/duration selection','Future booking conversion and abandonment only after scheduler integration'],
   validate:'Confirm treatment descriptions, durations, pricing, practitioner qualifications, policies and actual availability. Test the new and returning paths on mobile. Do not collect health information in this public-facing prototype; real contact or scheduling must be business-approved.',
   rationale:'Warm ivory and soft sage create spacious, tactile editorial surfaces. Deep teal anchors booking actions and headings, and muted teal supports navigation and focus. The Georgia serif headings and curved imagery reinforce a quiet wellness identity. The swatches are exact colors from the implemented redesign CSS.',
   palette:[c('#254B51','Deep teal CTA'),c('#304B4C','Editorial ink'),c('#356C74','Teal accent and focus'),c('#DCE6D8','Soft sage surface'),c('#F6F5EF','Warm ivory background'),c('#FFFDF8','Treatment card surface')],
   personas:[
    person('New massage client','Exploring massage services for the first time without a preferred treatment.','Compare options and decide whether to request a session or ask a question.','Unfamiliar service names and uncertainty about suitability.','Short factual descriptions, treatment selection, flexible next step and accessible questions.',[
     s('Discover','Read the calm hero and choose Explore treatments.','May not know where to begin.','An explicit exploration action separates browsing from booking.'),
     s('Compare','Review Swedish, Prenatal, Elder, Hot stone and SweThai treatment cards.','Treatment names alone may not communicate the differences.','Distinct cards pair descriptions with imagery; no clinical outcome is promised.'),
     s('Choose','Select a treatment or Ask about treatments first; review the appointment planner.','May not be ready to select a session length.','Selection prepopulates the treatment; duration options change, and an unsure option leads to discussion.'),
     s('Review','Choose Request an appointment or Ask a question first and review the path.','Does not want to commit before understanding the service.','The preview summarizes intent without creating a booking or collecting sensitive information.')
    ]),
    person('Returning wellness client','Already knows a preferred massage and wants to arrange the next visit.','Go straight to session preferences and review the intended appointment.','Re-reading the entire service catalog adds friction.','Direct returning-client shortcut and familiar treatment-specific durations.',[
     s('Return','Click Returning client in the hero.','A general booking link may restart the discovery experience.','The shortcut scrolls directly to the planner and selects Returning client.'),
     s('Select','Pick the familiar treatment.','Similar options could lead to the wrong session.','The treatment selector shows explicit names.'),
     s('Adjust','Choose a listed preferred session length and next step.','Duration choices may differ by treatment.','The duration options update to match the selected treatment from the supplied reference.'),
     s('Review','Click Review appointment path.','The visitor needs real availability to confirm a session.','The local preference summary is explicitly not a booking; real scheduling remains future work.')
    ])
   ]
  }
 };
 for(const [slug,record] of Object.entries(records)){
   Object.assign(window.PORTFOLIO_REVAMPS[slug],{title:record.title,strategy:record.strategy,audit:record.audit,measures:record.measures,validate:record.validate});
   window.PORTFOLIO_UX_DOSSIERS[slug]={redesign:true,rationale:record.rationale,palette:record.palette,personas:record.personas};
 }
})();
