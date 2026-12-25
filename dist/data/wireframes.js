/* Retrospective sketches: based on the supplied final design artifacts, not historical drafts. */
(() => {
  const note = (target,title,body) => ({target,title,body});
  const entry = (layout,nav,heading,visual,actions,after,notes) => ({layout,nav,heading,visual,actions,after,notes,ref:'cover.webp'});
  const detail = (layout,heading,items,actions,ref,notes) => ({layout,heading,items,actions,ref,notes});
  window.WIREFRAME_STUDIES = {
    'workcorp-nicaragua': {
      entry:entry('split',['Inicio','Nosotros','Soluciones','Proyectos','Contacto'],'Ingeniería para operaciones críticas','Infrastructure imagery',['Diagnóstico inicial','Soluciones'],'Technology partners / credibility',[
        note('hero-copy','Lead with the positioning','A concise engineering statement defines the company before listing its technical capabilities.'),
        note('visual','Make infrastructure tangible','The visual balances the abstract service proposition with a concrete engineering context.'),
        note('actions','Offer an actionable first step','The diagnostic CTA gives prospective clients a lower-friction way to start a conversation.')]),
      detail:detail('cards','Engineering solutions',['Data center','Fiber optics','Grounding systems','Equipment installation'],['Explore solutions','Contact'], 'showcase/section-01.webp',[
        note('heading','Group by client need','Organize technical offerings around a recognizable service category rather than a long general description.'),
        note('items','Make capabilities scannable','The service modules let a visitor compare offerings and recognize relevant infrastructure needs.'),
        note('actions','Keep the conversation accessible','Provide a route onward from the service overview toward a consultation.')]),
      journey:['Recognize expertise','Explore solutions','Review credibility','Request a diagnostic']
    },
    'loud-looks-studio': {
      entry:entry('center',['Home','Services','About','Contact'],'Creative locs & braids','Full-width portrait / hair styling',['Book an appointment'],'Locs and braids: two visual service routes',[
        note('visual','Let the craft introduce the brand','The portrait-first composition shows the type of styling before visitors read the service detail.'),
        note('hero-copy','Keep the introduction focused','A direct headline communicates the studio’s specialty without competing with the imagery.'),
        note('actions','Make booking easy to locate','A prominent appointment route supports visitors who already know what they want.')]),
      detail:detail('cards','Find your look',['Locs','Braids'],['Book appointment'],'showcase/section-01.webp',[
        note('heading','Break down the offering','Present the core services with clear labels that match the business specialty.'),
        note('items','Use images to aid comparison','Paired portrait-led cards help visitors consider styles without reading dense service descriptions.'),
        note('actions','Connect inspiration to action','The booking route turns a chosen style into a potential appointment.')]),
      journey:['Discover the studio','Browse styles','Build confidence','Request an appointment']
    },
    'barry-helm': {
      entry:entry('center',['Home','About','Services','Contact'],'Personal wellness practice','Atmospheric full-width imagery',['Explore services'],'Practitioner introduction / portrait',[
        note('visual','Set the editorial tone','Atmospheric imagery establishes the personal brand before the visitor explores specific offerings.'),
        note('hero-copy','Introduce the practitioner','The centered introduction keeps the identity and positioning prominent.'),
        note('after','Build personal context','A bio and portrait follow the opening, giving visitors context about the person behind the practice.')]),
      detail:detail('alternate','Explore the offerings',['Service introduction','Service information','Additional offerings'],['Contact / learn more'],'showcase/section-02.webp',[
        note('heading','Move from identity to services','The service sequence provides an organized way to explore the practitioner’s offerings.'),
        note('items','Create a reading rhythm','Alternating image and text blocks separate subjects and make the long page easier to navigate.'),
        note('actions','Leave a clear next step','A contact route lets an interested reader ask for information without assuming a service outcome.')]),
      journey:['Understand the brand','Meet the practitioner','Explore offerings','Get in touch']
    },
    'territory-fence': {
      entry:entry('overlay',['Home','About','Services','Contact'],'Fencing solutions','Full-width wood fence imagery',['Get a quote','Explore services'],'Residential and commercial use cases',[
        note('visual','Show the category immediately','The fence backdrop communicates the trade even before the headline is read.'),
        note('hero-copy','State the service clearly','A concise opening communicates the company’s core offering.'),
        note('actions','Support two levels of intent','A quote route supports ready-to-contact visitors while services supports exploratory browsing.')]),
      detail:detail('cards','Choose a fencing material',['Chain link','Wood','Ornamental','Vinyl'],['Request a quote'],'showcase/section-02.webp',[
        note('heading','Structure around the decision','Material selection is a natural way to make the fencing catalog understandable.'),
        note('items','Support visual comparison','Consistent material cards help homeowners recognize a suitable option before asking about price.'),
        note('actions','Bring options into the quote conversation','Visitors can continue to an inquiry after considering material choices.')]),
      journey:['Identify project type','Compare fence materials','Review the business','Request an estimate']
    },
    'table4one': {
      entry:entry('split',['Home','About','Services','Contact'],'Massage & wellness','Spa / stones imagery',['Book an appointment'],'Welcome and practitioner context',[
        note('hero-copy','Introduce the wellness service','The brief hero keeps attention on the offering rather than a long explanation.'),
        note('visual','Make the service feel approachable','Spa imagery establishes a calm mood consistent with the business presentation.'),
        note('actions','Keep appointment intent visible','The main CTA provides a straightforward route for a visitor ready to inquire.')]),
      detail:detail('rows','Massage services',['Swedish massage','Prenatal massage','Hot stone massage','Additional modalities'],['Book an appointment'],'showcase/section-01.webp',[
        note('heading','Let clients identify modalities','A service heading and named options support browsing by service type.'),
        note('items','Pair context with each option','Repeated image and description rows keep the difference between modalities legible.'),
        note('actions','Maintain a consistent booking path','An appointment route connects exploration to the next step.')]),
      journey:['Discover the practice','Explore modalities','Read the service details','Request an appointment']
    },
    'ceramic-enthusiasts': {
      entry:entry('overlay',['Home','Services','About','Contact'],'Vehicle protection & detailing','Automotive finish / vehicle',['Get a quote','Book an appointment'],'Trust signals and specialist capabilities',[
        note('visual','Show the product of the work','Vehicle imagery communicates finish and protection at a glance.'),
        note('actions','Address two types of inquiry','Quote and appointment paths accommodate visitors with different levels of certainty.'),
        note('after','Bring reassurance forward','The trust elements introduce the specialist business before the detailed service list.')]),
      detail:detail('rows','Specialist protection services',['Liquid PPF','Ceramic coating','Glass protection','Paint correction'],['Request a quote'],'showcase/section-01.webp',[
        note('heading','Make technical services navigable','Named categories translate specialist automotive protection into browsing choices.'),
        note('items','Give the offers distinct space','Dedicated service modules allow the audience to understand the purpose of each option.'),
        note('actions','Connect research to inquiry','The quote path gives a visitor a way to ask which service fits their vehicle.')]),
      journey:['Discover protection services','Compare options','Review trust information','Request a quote']
    },
    '3d-kingdom-services': {
      entry:entry('center',['Home','Services','About','Contact'],'Expert auto wash & detailing','Car against mountain landscape',['Call / inquire'],'Introduction to vehicle care',[
        note('hero-copy','Clarify the offer immediately','The headline establishes vehicle wash and detailing as the core service.'),
        note('visual','Anchor the offer in automotive imagery','The large vehicle visual gives the page a clear category and focal point.'),
        note('after','Introduce the business before pricing','The following section sets context before visitors compare service packages.')]),
      detail:detail('alternate','Detailing service options',['Basic wash & shine','Wash, seal & shine','Interior detail','The works'],['Compare packages / contact'],'showcase/section-01.webp',[
        note('heading','Make the package ladder understandable','Named service options support comparison by the level of care required.'),
        note('items','Separate packages visually','Alternating image and description modules distinguish packages with their own scope and pricing information.'),
        note('actions','Guide the visitor to a decision','After comparing service options the visitor can move toward an inquiry.')]),
      journey:['Identify detailing need','Compare packages','Review service details','Contact the business']
    },
    'aaa-tree-service': {
      entry:entry('center',['Home','Services','About','Contact'],'Professional tree services','Full-width landscape / trees',['Free quote','Book service'],'Service categories and business introduction',[
        note('visual','Use a relevant environment','The landscape backdrop makes the outdoor-service category clear at entry.'),
        note('hero-copy','Keep the value proposition direct','A clear service headline reduces ambiguity for people with a property-maintenance need.'),
        note('actions','Invite an estimate','The quote route supports a visitor whose project may need individual assessment.')]),
      detail:detail('cards','Find the right outdoor service',['Tree removal','Trimming','Pruning','Installation','Stump services','Landscaping'],['Get an estimate'],'showcase/section-01.webp',[
        note('heading','Organize by problem','The service categories help homeowners find the type of work their property requires.'),
        note('items','Make the catalog scannable','A uniform visual grid separates the different outdoor services.'),
        note('actions','Support project-specific inquiries','A quote route follows the service selection without assuming a fixed project price.')]),
      journey:['Recognize property need','Browse service categories','Review credibility','Request an estimate']
    },
    'creative-portfolio': {
      entry:entry('editorial',[],'María / Creative portfolio','Portrait and editorial composition',['Explore creative work'],'Capabilities and creative disciplines',[
        note('visual','Keep the person central','The portrait gives the personal brand an immediate, human focal point.'),
        note('hero-copy','Use editorial hierarchy','Oversized name and introductory typography communicate identity and creative direction.'),
        note('after','Shift from identity to capability','The following sections give reviewers a route into the range of creative work.')]),
      detail:detail('editorial','Creative disciplines',['Illustration','Photography','Graphic design','Motion & 3D'],['Continue to selected work'],'capabilities.webp',[
        note('heading','Introduce the creative range','A capabilities spread frames the kinds of work the reader will encounter next.'),
        note('items','Show the breadth through content','Separate disciplines and software-specific sheets help a reviewer look at different creative outputs.'),
        note('actions','Preserve the editorial reading path','Sequential spreads move the reader from personal introduction into examples and contact information.')]),
      journey:['Meet the creative','Understand capabilities','Review sample work','Find contact information']
    },
    'maryland-dtf': {
      entry:entry('center',['Home','Services','Gallery','FAQ','Contact'],'Custom DTF printing','Full-width print / product image',['Build a gang sheet','Upload a gang sheet'],'Promotional strip and print services',[
        note('hero-copy','Clarify the product category','The hero introduces custom printing before the visitor chooses an ordering route.'),
        note('actions','Separate two ordering paths','Both supplied design variants distinguish customers who need to create a gang sheet from those ready to upload one.'),
        note('after','Carry the offer below the hero','The expanded reference follows the paired actions with an offer strip and further service information.')]),
      detail:detail('cards','Choose your gang-sheet workflow',['Create / build a gang sheet','Upload an existing gang sheet'],['Continue with selected route'],'compact-01-00.webp',[
        note('heading','Frame the key decision first','The compact reference uses a split hero while the expanded reference uses centered actions; both prioritize the same choice.'),
        note('items','Distinguish preparation needs','The two routes reflect whether the customer already has an assembled file or needs to prepare one.'),
        note('actions','Keep intent explicit','Distinct action labels reduce ambiguity at this conceptual ordering step; no live checkout is claimed.')]),
      journey:['Identify print need','Choose build or upload','Prepare artwork','Proceed with chosen route']
    },
    'sedra-landing': {
      entry:entry('split',['Home','About','Skills','Contact'],'Developer portfolio introduction','Illustrated avatar',['Explore profile / GitHub'],'Personal narrative and skills',[
        note('hero-copy','Introduce the developer’s identity','The headline and compact skill cues communicate who the portfolio represents.'),
        note('visual','Make the identity memorable','The avatar introduces personality and differentiates the portfolio from a generic résumé layout.'),
        note('after','Provide a deeper narrative','The following sections expand on the profile and capabilities for a reviewer who wants more information.')]),
      detail:detail('alternate','Personal story and skills',['Introduction','Personal strengths','Technical skills'],['Explore profile / GitHub'],'landing-01-01.webp',[
        note('heading','Shift from intro to evidence','The narrative sections explain the profile beyond the first-screen introduction.'),
        note('items','Alternate story and capability','Illustrated sections and skill groupings give the visitor a recognizable reading path.'),
        note('actions','Provide a route to further work','The GitHub route is positioned as a way to learn more about the portfolio subject.')]),
      journey:['Meet the developer','Read the story','Explore skills','Visit professional profile']
    },
    'sadint': {
      entry:entry('center',['Inicio','Nosotros','Servicios','Documentos','Cotización'],'Logistics and consulting','Full-width ship imagery',['Servicios','Consultoría'],'Company information and credibility',[
        note('visual','Establish the industry immediately','The ship image connects the opening to logistics and maritime operations.'),
        note('hero-copy','Introduce the business offer','The centered hierarchy puts the main positioning in front of the surrounding information.'),
        note('actions','Separate service exploration from inquiry','The hero directs visitors toward the service offering or a consultation.')]),
      detail:detail('checklist','Documents and quotation',['Document information','Requirements / guidance','Quotation details'],['Request a quotation'],'documents-18-00.webp',[
        note('heading','Give documentation a dedicated route','The concept includes a separate documents page rather than placing every requirement in the hero.'),
        note('items','Separate information from action','Dedicated sections make required information easier to locate before starting a quotation.'),
        note('actions','Connect the journey to an inquiry','The quotation route is an intended next step in the redesign concept, not a claim of implementation.')]),
      journey:['Identify a logistics need','Explore services','Review documentation','Request a quotation']
    }
  };
})();
