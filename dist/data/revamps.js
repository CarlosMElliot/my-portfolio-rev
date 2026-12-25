/* Proposed redesigns: independent, uncommissioned concept studies. No claims of implementation, validated research or measured impact. */
(() => {
  const item=(priority,issue,proposal)=>({priority,issue,proposal});
  const option=(label,description,image)=>({label,description,image});
  window.PORTFOLIO_REVAMPS={
    'sadint':{
      title:'From information to a guided quotation.',
      strategy:'A B2B customs experience should organize information around the shipment, not the company’s internal departments.',
      audit:[
        item('High','The seven-screen concept has a useful information architecture, but the centered hero competes with metrics and multiple links.','Lead with the actual task: import, export or ask for guidance.'),
        item('High','Documentation and quotations are separate destinations, leaving first-time importers to interpret requirements.','Connect the selected service with a business-approved checklist and a structured inquiry summary.'),
        item('Medium','Testimonials and numerical claims are persuasive only when verified; some design artifacts use placeholders.','Replace sample claims and watermarked stock with approved evidence; show specific service coverage and responsible contacts.')
      ],
      trend:'Trade facilitation continues moving toward single-entry digital information and documentation. A guided intake borrows that principle without pretending to be a customs authority or a live Single Window.',
      sources:[{name:'UNCTAD · Status and outlook for national trade facilitation committees (2025 report)',url:'https://unctad.org/dmfas/system/files/official-document/dtltlbd2026d1_en.pdf'}],
      measures:['Qualified quotation starts → completed requests','Checklist use by service category','Time to prepare a useful inquiry'],
      validate:'Confirm actual service scope, required documentation, countries, language, approved trust evidence and secure handling of commercial documents. Then test first-time importers and logistics coordinators separately.',
      lang:'es',brand:'SADINT',tag:'Comercio internacional',headline:'Tu próximo envío, con claridad.',sub:'Identifica el servicio que necesitas, prepara tu consulta y conversa con el equipo de SADINT.',primary:'Preparar cotización',secondary:'Explorar servicios',
      options:[option('Importación','Consulta sobre el ingreso de mercancías.'),option('Exportación','Consulta sobre el envío hacia otro país.'),option('Asesoría aduanera','Aclara dudas antes de comenzar.')],
      chooseTitle:'¿Qué necesitas gestionar?',chooseSub:'Selecciona el tipo de consulta.',step2Title:'¿En qué etapa estás?',step2:[option('Estoy explorando','Aún necesito orientación.'),option('Tengo información del envío','Quiero preparar una consulta.'),option('Tengo documentos','Quiero confirmar los siguientes pasos.')],
      reviewTitle:'Consulta preparada',reviewAction:'Ver resumen de consulta',summary:'Este resumen orientaría la conversación con SADINT; el equipo debe confirmar requisitos y cotización. No se solicitaron ni enviaron documentos.',
      path:['Seleccionar servicio','Indicar etapa','Revisar consulta'],
      note:'Prototipo conceptual · no cotiza ni confirma requisitos aduaneros.',
      accent:'#156A91'
    },
    'maryland-dtf':{
      title:'Make the print order the product.',
      strategy:'Turn the storefront into an ordering decision, not a long promotional page. Returning buyers should be able to skip education; new buyers should get guided help.',
      audit:[
        item('High','The expanded design is visually energetic, but repeats product and promotional sections before the ordering workflow is clear.','Bring the two core tasks into a focused above-the-fold ordering hub.'),
        item('High','Create versus upload already exists, but neither route explains what happens after selection.','Use a guided create route and a shorter ready-to-print upload route with a review step.'),
        item('High','No verified checkout, file validation, prices or turnaround exists in the concept.','Show approved file specs and estimated total/turnaround before payment; make preflight errors actionable.'),
        item('Medium','Product images and service information can compete with the order workflow.','Move examples and guides into supporting sections; prioritize mobile, guest checkout and repeat orders.')
      ],
      trend:'Contemporary DTF storefronts increasingly offer online gang-sheet builders and upload-ready paths, often with preview or optional file checks. Checkout research emphasizes visible costs and reduced friction.',
      sources:[{name:'Merch Unlimited · Online gang-sheet builder example',url:'https://merchunlimited.com/pages/gang-sheet-builder'},{name:'Baymard · Checkout UX best practices',url:'https://baymard.com/blog/current-state-of-checkout-ux'}],
      measures:['Create vs. upload selection → review completion','File validation error and recovery rates','Checkout completion and repeat-order rate'],
      validate:'Verify print dimensions, accepted artwork types, resolution, pricing, fulfillment times, payment integration and accessibility with the print team. Test the two ordering paths independently.',
      lang:'en',brand:'Maryland DTF',tag:'Custom printing',headline:'Your art. Ready to press.',sub:'Start with individual designs or bring a finished gang sheet. Choose the path that matches your artwork.',primary:'Start an order',secondary:'See ordering options',
      options:[option('Build a gang sheet','Arrange individual artwork into a sheet.'),option('Upload a finished sheet','Already have a print-ready layout? Start here.')],
      chooseTitle:'How are you ordering?',chooseSub:'Choose the workflow that fits your artwork.',
      step2Title:'Prepare your artwork',step2:[option('Individual design files','Build and arrange artwork in the proposed editor.'),option('I need artwork guidance','Review artwork guidance before arranging a sheet.')],
      altStep2:[option('My sheet is ready','Review dimensions, preview and quantity before ordering.'),option('I need a file check','Review approved requirements or request a preflight check.')],
      reviewTitle:'Order path selected',reviewAction:'Review order path',summary:'A production storefront would show approved dimensions, quantity, artwork preview, price and delivery before checkout. This prototype does not accept files or payments.',
      path:['Choose order path','Prepare artwork','Review order'],
      note:'Concept preview · sample workflow only, no uploads, orders or payments.',
      accent:'#00A4D5'
    },
    'aaa-tree-service':{
      title:'Get from a property problem to an estimate.',
      strategy:'Local service customers need to know whether the business does the job, covers their location and can respond. The site should reduce uncertainty before asking for an inquiry.',
      audit:[
        item('High','The original aerial landscape hero establishes an outdoor mood but is less direct about tree removal and maintenance.','Use service-specific photography and clear tree-care positioning with a quote CTA.'),
        item('High','The original service catalog is extensive and flat, mixing tree care with other landscaping work.','Lead with tree removal, trimming, pruning and stump work; group landscaping separately and use clear categories.'),
        item('High','The calls to book/quote provide limited context for an estimate request.','Introduce a service-first quote builder with job type and property context, then a real contact path.'),
        item('Medium','The testimonials and imagery should not be interpreted as verified results.','Confirm service areas, review sources, credentials, coverage and genuine job photography before using trust claims.')
      ],
      trend:'Local discovery depends on accurate business information, relevance and reputation. Pair service-focused pages with a verified Business Profile, genuine reviews and clear location coverage.',
      sources:[{name:'Google Business Profile · Tips to improve local ranking',url:'https://support.google.com/business/answer/7091?hl=en'}],
      measures:['Estimate starts → qualified requests','Service category and mobile call-click rate','Service-area landing-page engagement'],
      validate:'Confirm which tree and landscaping services are actually offered, service radius, response expectations and any verified insurance or licensing before publication. Test homeowners and property coordinators.',
      lang:'en',brand:'AAA TREE SERVICE',tag:'Tree care & outdoor services',headline:'Tree care for the property you want to protect.',sub:'Find the service you need, from tree removal and trimming to landscape maintenance. Start with an estimate request.',primary:'Request an estimate',secondary:'Find a service',
      options:[option('Tree removal','Removal and property-specific assessment.','aaa-removal.webp'),option('Tree trimming','Manage branches and overgrowth.','aaa-trimming.webp'),option('Pruning & maintenance','Plan ongoing tree care.','aaa-pruning.webp'),option('Landscaping','Explore outdoor maintenance needs.','aaa-landscape.webp')],
      chooseTitle:'What work are you planning?',chooseSub:'Choose a service to start the estimate journey.',
      step2Title:'Tell us about the property',step2:[option('Residential property','A home, yard or individual property.'),option('Commercial or managed property','Business premises, shared spaces or ongoing work.'),option('Not sure yet','Discuss the scope before choosing.')],
      reviewTitle:'Estimate request outlined',reviewAction:'Review estimate request',summary:'A production flow would confirm the service area, location, project details, optional photos and a contact method. This prototype does not send an estimate.',
      path:['Choose service','Property context','Review request'],
      note:'Concept preview · no lead is sent. Photography reused from the original design, not verified job evidence.',
      accent:'#517A32'
    },
    'table4one':{
      title:'Make the right appointment easier to find.',
      strategy:'The redesign should feel calm but behaviorally direct. First-time visitors need understandable treatment choices; returning clients need the shortest route to scheduling.',
      audit:[
        item('High','The original wellness positioning feels calm, but the long treatment list requires visitors to read each block.','Create a treatment-first selector with short descriptions and a clear booking path.'),
        item('High','Repeated appointment buttons express intent without an obvious distinction between first-time and returning visitors.','Offer Explore treatments and Returning client paths, then connect both to a real scheduler or request.'),
        item('Medium','The original service information could better explain practical next steps.','Surface approved durations, prices, practitioner credentials, policies and questions near booking.'),
        item('Medium','A wellness experience must avoid vague or unsupported treatment benefits.','Use factual, business-approved service descriptions; direct suitability questions to the practitioner.')
      ],
      trend:'Salon and spa research reports growing interest in mobile scheduling and digital reminders. A simple booking experience can accommodate that preference alongside phone and inquiry options.',
      sources:[{name:'Zenoti · 2024 Salon and Spa Survey (published 2025)',url:'https://www.zenoti.com/wp-content/uploads/2025/08/2024-Salon-and-Spa-Survey.pdf#page=10'}],
      measures:['Treatment selection → booking start','Returning-client booking completion','Appointment questions and abandonment points'],
      validate:'Confirm treatments, durations, prices, practitioner qualifications, cancellation policies, accessibility, availability and the appointment provider. Do not collect medical information in the public prototype.',
      lang:'en',brand:'Table 4 One',tag:'Massage therapy',headline:'Make space for yourself.',sub:'Explore the massage treatments and take the next step at your own pace.',primary:'Find a treatment',secondary:'Returning client',
      options:[option('Swedish massage','Explore this general massage service.','table-swedish.webp'),option('Prenatal massage','Ask the practitioner about suitability.','table-prenatal.webp'),option('Hot stone massage','Explore the service details.','table-stone.webp'),option('Other treatments / not sure','Discuss options with the practitioner.')],
      chooseTitle:'Choose a treatment',chooseSub:'Not sure what fits? Start with a conversation rather than a recommendation.',
      step2Title:'How would you like to continue?',step2:[option('Request an appointment','Choose a preferred service before scheduling.'),option('Ask a question first','Talk with the practice about your needs.')],
      reviewTitle:'Your next step is ready',reviewAction:'Review appointment path',summary:'A production experience would display confirmed prices, durations, available times and appointment policies or a contact option. No real appointment is created here.',
      path:['Choose treatment','Choose next step','Review request'],
      note:'Concept preview · no appointment is made. Photos come from the original design.',
      accent:'#255F77'
    }
  };
})();
