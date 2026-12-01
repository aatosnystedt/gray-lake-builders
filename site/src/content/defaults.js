/* ==========================================================================
   Default copy
   --------------------------------------------------------------------------
   The words the site ships with. Anything a project specifies — a Sanity
   field, an override passed in code — wins; anything it leaves out renders
   what's here. The Sanity fallbacks (site/src/lib/sanity.js) and the Studio's
   initial values (studio/schemaTypes/homePage.js) both read this file, so the
   three can't drift apart.

   A newline in a heading is a line break on desktop and ignored on mobile.
   An "&" in the form heading is set in italic.
   ========================================================================== */

export const DEFAULT_HERO = {
  heading: 'Trusted Design-Build Remodeling\nContractor In Clear Creek County, Colorado',
  subheading:
    'A client-first design-build team in Colorado that focuses on clear communication, quality craftsmanship, and clean finishes that protect your investment and elevate the way you live in your home.',
  primaryCta: 'Start a Conversation',
  secondaryCta: 'View project stories',
};

export const DEFAULT_FORM = {
  heading: 'Schedule A Free Budget &\nDesign Consultation',
  subheading: 'Fill out the required information and we’ll reach out in 24 hours.',
  fields: [
    {
      id: 'f-name',
      name: 'name',
      type: 'text',
      label: 'Full Name (Required)',
      placeholder: 'First and last name',
      required: true,
    },
    {
      id: 'f-email',
      name: 'email',
      type: 'email',
      label: 'Email Address (Required)',
      placeholder: 'Enter your email',
      required: true,
    },
    {
      id: 'f-phone',
      name: 'phone',
      type: 'tel',
      label: 'Phone Number (Required)',
      placeholder: '(555) 123-4567',
      required: true,
    },
    {
      id: 'f-details',
      name: 'details',
      type: 'textarea',
      label: 'Project Details',
      placeholder: 'Briefly describe your remodel',
      required: false,
    },
  ],
  submit: 'Schedule my consultation',
};

export const PHONE = { label: '(720) 500-2000', href: 'tel:+17205002000' };
export const EMAIL = { label: 'team@graylakebuilders.com', href: 'mailto:team@graylakebuilders.com' };
/* Set to '1202 Bergen Pkwy Ste 310, Evergreen, CO 80439' if Martin wants it in the footer. */
export const ADDRESS = null;
export const FOOTER_LINE = 'Design-build remodeling in Evergreen since 2018.';
export const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/graylakebuilders/' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61553438015263' },
];

/* {link} is where the link to the Google listing goes. */
export const DEFAULT_REVIEWS = {
  heading: 'Real reviews from homeowners in Evergreen and Summit County',
  intro: 'Our reviews are on Google. Here are a few, or you can read all the {link}.',
  link: 'Gray Lake Builders reviews',
};

const paragraph = (...children) => ({ _type: 'block', markDefs: [{ _key: 'about', _type: 'link', href: '/about' }], children });

export const DEFAULT_OWNER_STORY = {
  heading: 'Martin started Gray Lake Builders to be the captain of his own ship',
  body: [
    paragraph({ text: 'I started off in construction as a kid, working with my uncles, who were contractors. I served my electrical apprenticeship in Ireland, then spent the best part of 10 years in New York City as an electrician, a lot of it on high-end homes on Fifth Avenue and along Central Park.' }),
    paragraph({ text: 'After that I was a superintendent in Washington, D.C., building out spaces for Fortune 500 companies. Then we moved to Colorado, where my wife is from, and I did a bunch of projects at Denver International Airport.' }),
    paragraph(
      { text: 'I really enjoyed the design aspect, working with high-end designers and architects in New York, and I felt I could contribute to my community here. So in 2018 I ' },
      { text: 'started Gray Lake Builders in Evergreen', marks: ['about'] },
      { text: '.' }
    ),
  ],
  ownerName: 'Martin Moloney',
  ownerRole: 'Owner, Gray Lake Builders',
};

export const DEFAULT_PROJECT_STORIES = {
  heading: "Projects we've done in Evergreen and Breckenridge",
  intro: [
    {
      _type: 'block',
      markDefs: [{ _key: 'all', _type: 'link', href: '/project-stories' }],
      children: [
        { text: "Some of our projects start small. The homeowner likes what we're doing and keeps adding to it. Here are three, or you can " },
        { text: 'see all home remodeling projects', marks: ['all'] },
        { text: '.' },
      ],
    },
  ],
  cards: [
    { title: 'Main Level and Basement Remodel in Evergreen, CO', href: '/project-stories/evergreen-main-level-basement' },
    { title: 'Primary Bathroom Remodel in Breckenridge, CO', href: '/project-stories/breckenridge-spa-bathroom' },
    { title: 'Whole Home Remodel in Breckenridge, CO', href: '/project-stories/breckenridge-whole-home' },
  ],
};

export const DEFAULT_PROCESS = {
  heading: "Getting in on the design early is how we avoid builder change orders",
  intro: [
    {
      _type: 'block',
      markDefs: [{ _key: 'process', _type: 'link', href: '/process' }],
      children: [
        { text: "We're not lovers of change orders, so we like to be " },
        { text: "involved from the beginning", marks: ['process'] },
        { text: ". Contractor, designer and architect work on it together, because starting with just one is like a stool with one leg." },
      ],
    },
  ],
  steps: [
    {
      title: "Fit call and site visits",
      body: "We start with a fit call, then come out to see the house. If you already have a designer or an architect, bring them in now. We love working with other designers.",
    },
    {
      title: "Concept and design",
      body: "The contractor, the designer and the architect work out the design together. If you want to open up the space and a wall is load-bearing, we hire a structural engineer and make sure everything is supported properly. And we'll say so when something won't work. On a Breckenridge bathroom, the plan had a window with wood interior inside the shower, so we moved the shower to the other side of the room.",
    },
    {
      title: "Redlines and selections",
      body: "You see the design, we go through it together in a redline meeting, and you pick your selections. We don't have a showroom, but the designers we work with do. We like to be in charge of ordering the materials, because when they run late the whole job runs late.",
    },
    {
      title: "Price Lock",
      body: "Without a design, it's hard to price anything properly. Once there's a full set of drawings and construction documents, we bid it and give you a Price Lock. If we've been involved from the beginning, that means zero builder change orders, so we're not adding costs after your estimate. Changes you decide to make yourself are separate.",
    },
    {
      title: "Permits and scheduling",
      body: "We do the permits in-house. How long they take depends on how busy the building department is. If there's a lot of exterior work, we try to schedule it outside the heavy winter and do the interior work then.",
    },
    {
      title: "We build it",
      body: "We have four guys who work directly for us, plus a tight-knit group of subcontractors we've worked with since we started. New ones get vetted, and we only keep the good ones. We use CompanyCam on our jobs, and if you're living in the house, we try to work around your schedule.",
    },
  ],
};

export const DEFAULT_SERVICES = {
  heading: "Home remodeling in Evergreen and Jefferson County, inside and out",
  intro: "We like to call it whole home remodeling. Interior or exterior, if it's part of a residential house, we can take care of it.",
  cards: [
    {
      title: "Kitchen Remodeling",
      body: "Everybody wants to hang out in the kitchen. If yours is dated or badly laid out, we can open it up and move walls.",
      linkLabel: "See Kitchen Remodeling",
      href: "/kitchen-remodeling",
    },
    {
      title: "Bathroom Remodeling",
      body: "Steam showers, walk-in showers with benches, freestanding tubs and underfloor heating, or a bathroom that's easier to use as you get older.",
      linkLabel: "See Bathroom Remodeling",
      href: "/bathroom-remodeling",
    },
    {
      title: "Whole Home Remodeling",
      body: "Kitchens, bathrooms, load-bearing walls and everything that's outdated, in one project.",
      linkLabel: "See Whole Home Remodeling",
      href: "/whole-home-remodeling",
    },
    {
      title: "Home Additions and ADUs",
      body: "More room on the house you have, or a separate unit on the property.",
      linkLabel: "See Home Additions and ADUs",
      href: "/home-additions",
    },
    {
      title: "Exterior Remodeling",
      body: "Non-combustible materials for wildfire country, like cement siding, plus roofing, masonry, stucco and custom gutters.",
      linkLabel: "See Exterior Remodeling",
      href: "/exterior-remodeling",
    },
    {
      title: "Deck Builder",
      body: "Sun and snow are hard on wood up here. Normally we tear the old deck down and put a new one in.",
      linkLabel: "See Deck Builder",
      href: "/deck-construction",
    },
    {
      title: "Garage Builder",
      body: "A garage to keep things covered from the snow.",
      linkLabel: "See Garage Builder",
      href: "/garage-construction",
    },
    {
      title: "Custom Home Builder",
      body: "New houses from the ground up. There are still some lots available in Evergreen.",
      linkLabel: "See Custom Home Builder",
      href: "/custom-homes",
    },
  ],
};

export const DEFAULT_WHY = {
  heading: "What we promise before we start",
  intro: "Most of this comes back to being involved early and working with people we know. Here's what you can hold us to once we're part of your project.",
  points: [
    {
      title: "Price Lock",
      body: "Once there's a full set of drawings, we bid it and lock the price. If we're involved from the beginning, that means zero builder change orders.",
    },
    {
      title: "A free look at your plans",
      body: "Already have plans? Send them over before you commit to anything, and we'll go through them for free.",
    },
    {
      title: "Trades day before you sign",
      body: "The trades come through your house before you get your price, so it's based on what's really there.",
    },
    {
      title: "People we trust in your home",
      body: "We keep the good subcontractors and weed out the bad ones. The people in your house have been background checked.",
    },
    {
      title: "You see the job as it goes",
      body: "We use CompanyCam to keep you updated while the work is going on.",
    },
    {
      title: "We make it right",
      body: "When something goes wrong, we make it right. Our contract holds us to strict tolerances and third-party standards.",
    },
  ],
};

export const DEFAULT_SERVICE_AREAS = {
  heading: "Where we work, from Golden to Summit County",
  intro: [
    {
      _type: 'block',
      markDefs: [{ _key: 'areas', _type: 'link', href: '/service-areas' }],
      children: [
        { text: "We like working in " },
        { text: "Evergreen, Golden and the rest of Jefferson County", marks: ['areas'] },
        { text: " because it's close to home. We've also worked in Summit County for the last three years, and back to Denver through Clear Creek County." },
      ],
    },
  ],
  towns: [
    { name: "Evergreen" },
    { name: "Golden", href: "/service-areas/golden" },
    { name: "Conifer", href: "/service-areas/conifer" },
    { name: "Genesee", href: "/service-areas/genesee" },
    { name: "Kittredge", href: "/service-areas/kittredge" },
    { name: "Breckenridge" },
    { name: "Frisco" },
    { name: "Silverthorne" },
    { name: "Keystone" },
    { name: "Denver" },
    { name: "Clear Creek County" },
    { name: "Grand County" },
  ],
};

export const DEFAULT_FAQ = {
  heading: "Remodeling questions from homeowners in Jefferson County",
  intro: "Price, permits, winter work and living in the house during a remodel. If your question isn't here, ask us.",
  questions: [
    {
      question: "Can I bring my own designer?",
      answer: "Absolutely. We love to work with other designers. We'd just like to be involved from the beginning, so the contractor, the designer and the architect are all working on the same plan.",
    },
    {
      question: "How much does a kitchen remodel cost?",
      answer: "Without a design it's hard to price, so we need to be involved with the design, or have one to look at, before we can give you an estimate. Once the drawings are done, that's where Price Lock comes in.",
    },
    {
      question: "What does Price Lock cover?",
      answer: "Builder change orders. If we're involved from the beginning, we guarantee there won't be any, so we're not adding costs after the initial estimate. It doesn't cover changes you ask for.",
    },
    {
      question: "Who handles the permits?",
      answer: "We do them in-house. Timing depends on how busy the building department is, and that can change.",
    },
    {
      question: "Who will be in my house?",
      answer: "Four guys work directly for us, and we bring in subcontractors we've worked with since we started. They've been background checked.",
    },
    {
      question: "Can we live in the house during the remodel?",
      answer: "Yes. It's always nicer if you're not there, and it depends on the size of the job. But if that's what has to happen, we work with you and try to work around your schedule and how you want to live.",
    },
    {
      question: "Do you work through the winter?",
      answer: "Yes, mostly on interiors. If there's a lot of exterior work, we try not to schedule it for the heavy winter. We'll work out with you when it's smart to do anything that depends on the weather.",
    },
    {
      question: "Can I supply my own materials?",
      answer: "No. We like to be in charge of the materials, because if yours are delayed, we're delayed too, and that ends up costing money.",
    },
    {
      question: "Why do decks wear out faster in the mountains?",
      answer: "At almost 7,800 feet, where Martin lives, you get more UV, and that's harder on wood. Then the snow sits on top of the deck and the wood rots over time.",
    },
    {
      question: "What happens if something goes wrong?",
      answer: "Something will. When it does, we make it right. Our contract holds us to strict tolerances and third-party standards.",
    },
  ],
};

export const DEFAULT_FINAL_CTA = {
  heading: "Schedule a consultation",
  intro: "Looking for a remodeling contractor in Evergreen? Fill in the form or call us, ideally while you're still planning. We'll talk about the house, what you want to update and whether we're the right fit.",
};
