/**
 * Portfolio content.
 *
 * HOW TO USE THIS FILE
 * Copy here is written, not placeholder. What is deliberately absent is
 * numbers: no outcome blocks are filled in, because a metric you cannot
 * evidence in an interview is worse than no metric at all. Add them from
 * GA4 or Search Console when you have them, or leave them out.
 *
/* ------------------------------------------------------------------ */
/* Taxonomy                                                            */
/* ------------------------------------------------------------------ */

export const CATEGORIES = [
  "Brand & Identity",
  "Websites & Digital",
  "Campaigns",
  "Property & Sales Collateral",
  "Events & Environments",
  "AI & Creative Tools",
  "AI Imagery",
] as const;

export const TAGS = [
  "Art direction",
  "Brand identity",
  "Design system",
  "Web design",
  "Front-end build",
  "CMS",
  "Multilingual",
  "RTL / Arabic",
  "Email",
  "Social",
  "Paid media",
  "Presentations",
  "Print",
  "Brochures",
  "Floor plans",
  "Signage",
  "Photography",
  "CGI",
  "Motion",
  "SEO",
  "Accessibility",
  "Analytics",
  "Automation",
  "Generative AI",
  "Governance",
] as const;

export type Category = (typeof CATEGORIES)[number];
export type Tag = (typeof TAGS)[number];

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type MediaItem = {
  src: string;
  alt?: string;
  aspect?: string;
  /** Layout hint used by the case-study composer. */
  kind?: "full" | "split" | "portrait" | "inset";
  title?: string;
  caption?: string;
  /** Thumbnail shown while a video loads (poster frame). */
  poster?: string;
};

/** Exactly three  -  the stepped positions in the pinned split. */
export type Reel = [MediaItem, MediaItem, MediaItem];

export type Outcome = { label: string; value: string };

export type DetailTable = {
  columns: string[];
  rows: string[][];
};

export type DetailSubsection = {
  heading: string;
  image?: string;
  body?: string;
  bullets?: string[];
};

export type DetailSection = {
  heading: string;
  lead?: string;
  body?: string[];
  bullets?: string[];
  numbered?: boolean;
  table?: DetailTable;
  subsections?: DetailSubsection[];
  link?: { label: string; href: string };
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  place: string;
  categories: Category[];
  tags?: Tag[];

  /** One line, shown on the index sheet and in the work grid. */
  summary: string;
  /** Editorial headline that opens the case study. */
  brief: string;
  body: string[];
  role: string[];
  credits?: string;
  /** Omit entirely rather than publish a number you cannot evidence. */
  outcome?: Outcome[];

  poster: string;
  still?: string;
  wide?: string;
  reel?: MediaItem[];
  gallery?: MediaItem[];
  strip?: MediaItem[];

  note?: string;
  points?: string[];
  details?: DetailSection[];

  link?: string;
  linkLabel?: string;
  links?: { label: string; url: string }[];
  /** Pulls the project to the top of the work grid. */
  featured?: boolean;
  /**
   * Work produced in-house that may be covered by employer IP or
   * confidentiality terms. Check your contract before flipping this to false.
   */
  restricted?: boolean;
};

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export const PROJECTS: Project[] = [
  {
  slug: "one-port-st",
  title: "One Port Street",
  client: "Select Property",
  year: "2025",
  place: "Manchester",
 categories: [
  "Brand & Identity",
  "Websites & Digital",
  "Property & Sales Collateral",
  "Campaigns",
],
 tags: [
  "Art direction",
  "Web design",
  "Brochures",
  "Social",
  "Paid media",
  "CGI",
  "Photography",
],
  featured: true,

  summary:
    "The full launch for a Northern Quarter rental development: identity, website, landing pages, brochure, flyers, floor plans, social, hoardings and construction-site OOH  -  one visual system across every piece.",

  brief:
    "From off-plan launch to completed building to managed tenancy. One visual system across every stage.",

  body: [
    "One Port Street started as an off-plan launch and followed the full Select Property cycle: sell, build, manage. ",
    "Underneath the site sat the full launch set: the launch identity, a printed sales brochure, flyers for local drops, floor plan sheets, social campaigns in static and film, construction-site hoardings and the digital banners that fed every landing page. One visual system, one set of masters, one standard for the CGI and photography.  Launched off-plan, sold through, built, and now fully tenanted and managed.",
    "The project ran across a team of seven+: two designers, a marketing head, a content manager, and three external partners. Clicky handled the digital marketing campaign. OurStudio produced the CGI. Freelance photographers covered the completed building shoot and lifestyle photography.",
  ],

  outcome: [
    { label: "International Property Awards 2023", value: "Apartment of the Year" },
    { label: "International Property Awards 2023", value: "5-star, Best 20+ Units" },
    { label: "Prolific North Marketing Awards 2023", value: "Best Campaign (with Clicky)" },
  ],

  role: [
    "Creative direction",
    "Launch identity and art direction",
    "Website design and build direction",
    "Landing page design across campaigns",
    "Sales brochure and leaflets",
    "Floor plan design",
    "Social design and campaign film",
    "Hoardings and construction-site OOH",
    "Photography direction",
  ],

  note: "Judged on viewings booked, not impressions served.",

  points: [
    "A full launch set, from website to hoarding, built on one visual system",
    "Availability and monthly pricing above atmosphere  -  the site built around rental intent",
    "Launch identity, CGI direction and photography art direction held to one standard across every piece",
    "The Northern Quarter treated as the headline, not a footnote",
    "Delivered from Dubai for a Manchester launch, across in-house team, agencies and local production partners",
  ],

  link: "https://oneportst-manchester.com/",
  links: [
    { label: "Visit website", url: "https://oneportst-manchester.com/" },
    { label: "Visit virtual tour", url: "https://interactive.ourstudioltd.com/port-street/" },
  ],
  poster: "/media/ops/poster.webp",
  still: "/media/ops/still.webp",

  reel: [
    { src: "/media/ops/billboard.webp", alt: "One Port st. large billboard" },
    { src: "/media/ops/i2.webp", alt: "Layout styling" },
    { src: "/media/ops/slide1.webp", alt: "One Bed Apt" },
  ],

  gallery: [
    {
      src: "/media/ops/slide5.webp",
      alt: "One Port Street Photography Direction",
      kind: "full",
      title: "The moodboard",
      caption:
        "Editorial style photography moodboard, direction",
    },
    {
      src: "/media/ops/ops-cgi-comile.mp4",
      alt: "CGI Shoot",
      kind: "full",
      title: "CGI walkthrough",
      caption:
        "Slow Cinematic Camera Drift viideo creation using CGIs",
    },
    {
      src: "/media/ops/nq.webp",
      alt: "Northern Quarter",
      kind: "full",
      title: "Northern Quarter street life",
      caption:
        "We didn't sell the apartment. We sold the street.",
    },
    {
      src: "/media/ops/gallery1.webp",
      alt: "Apartment interior",
      kind: "split",
      title: "Interior",
      caption: "Art-directed photography  -  real spaces, honest finish.",
    },
    {
      src: "/media/ops/gallery2.webp",
      alt: "Communal space",
      kind: "split",
      title: "Amenity",
      caption:
        "Shared spaces shot for how they are used, not how they look in a render.",
    },
    {
      src: "/media/ops/gallery3.webp",
      alt: "Northern Quarter setting",
      kind: "full",
      title: "The neighbourhood",
      caption:
        "Treated as part of the offer. The street carries as much weight as the building.",
    },
    {
      src: "/media/ops/social.mp4",
      alt: "Social campaign film",
      kind: "split",
      title: "Social film",
      caption:
        "Short-form motion for Instagram and TikTok  -  the launch set in moving form.",
    },
    {
      src: "/media/ops/social.webp",
      alt: "Social campaign frames  -  English static set",
      kind: "split",
      title: "Social system",
      caption:
        "Static posts and stories built on the launch grid, one standard across every post.",
    },
  ],

  strip: [
    { src: "/media/ops/slide8.webp",       alt: "Launch campaign artwork" },
    { src: "/media/ops/event2.webp",     alt: "Usage" },
    { src: "/media/ops/slide6.webp",       alt: "Sales brochure, inside spread" },
    { src: "/media/ops/i3.webp", alt: "Art direction reference sheet" },
    { src: "/media/ops/poolshot.webp",       alt: "OPS process" },
    { src: "/media/ops/gallery3.webp",       alt: "OPS process" },
    { src: "/media/ops/overview.webp",       alt: "OPS process" },
    { src: "/media/ops/logo.webp",         alt: "OPS process" },
    { src: "/media/ops/grid.webp",       alt: "OPS process" },
    { src: "/media/ops/wide.webp",       alt: "OPS process" },
    { src: "/media/ops/slide2.webp",       alt: "OPS process" },
    { src: "/media/ops/slide4.webp",       alt: "OPS process" },
     { src: "/media/ops/slide3.webp",       alt: "OPS Floorplan" },
    { src: "/media/ops/event3.webp",       alt: "Event" },
  ],

  details: [
    {
      heading: "The launch set",
      lead:
        "One visual system across every piece. One standard on every brief.",
      bullets: [
        "Launch identity and art-direction system",
        "Website with availability and monthly pricing above atmosphere",
        "Landing pages across campaigns, UK, GCC and international",
        "Printed sales brochure and leaflets",
        "Floor plan sheets in brand style",
        "Social: static system, stories, and short-form campaign film",
        "Construction-site hoardings and local OOH",
        "Digital banners, display and paid-social units",
      ],
    },
    {
      heading: "Craft",
      lead:
        "CGI and photography direction held every piece to one standard.",
      bullets: [
        "Art direction for apartment and amenity photography, briefing and signoff",
        "CGI direction for building exteriors and interiors",
        "Typographic system and photography grid shared between print and digital",
        "A set of masters  -  one brochure, one photo set, one grid  -  feeding every piece downstream",
      ],
    },
    {
      heading: "Why rental intent led the brief",
      lead:
        "The buyer\u2019s journey for a rental is not the buyer\u2019s journey for an off-plan sale.",
      bullets: [
        "Rental decisions move fast: price, layout, availability, viewing, done",
        "Lead with amenity photography and you lose the people ready to book",
        "The brand earns authority by respecting the decision the viewer is actually making",
        "The site is judged on viewings booked, not impressions served",
      ],
    },
  ],
},


  {
    slug: "select-property",
    title: "Select Property",
    client: "Select Property",
    year: "2022",
    place: "Manchester / Dubai / Hong Kong",
    categories: ["Websites & Digital", "Brand & Identity"],
    tags: ["Web design", "CMS", "SEO", "Front-end build", "Analytics", "Accessibility"],
    featured: true,
    summary:
      "The group's corporate site - the front door for a property investment business operating across the UK, the Gulf and Asia.",
    brief:
      "A corporate site with two jobs at once: *build confidence*, and sell apartments.",
    body: [
      "selectproperty.com carries the whole group, who the business is, the developments it has delivered, the investment case behind them, and the routes into a sales team spread across Manchester, Dubai, Hong Kong and Shanghai. Every campaign eventually points here, which means it has to do the trust-building and the selling in the same visit.",
      "I have owned the creative and technical delivery of this estate rather than handing it over at launch: design, build direction, the CMS structure the marketing team works in daily, and the continuing SEO, schema and performance work. Most of what I know about structured data, Core Web Vitals and search behaviour in this sector came out of running this site over several years rather than from a course.",
    ],
    role: ["Creative direction", "Web design", "Build oversight", "SEO", "Ongoing ownership"],
    note: "A site I have run for years, not launched and left",
    points: [
      "Developments and investment case ahead of corporate narrative",
      "One structure across developments, guides and market content",
      "Schema, performance and search work maintained continuously",
    ],
    link: "https://selectproperty.com",
    poster: "/media/sp/poster.webp",
    still: "/media/sp/slide1.webp",
    reel: [
      { src: "/media/sp/landingpage.webp", alt: "Select Property homepage" },
      { src: "/media/sp/moodboard.webp", alt: "Mood board" },
      { src: "/media/sp/i3.webp", alt: "Investment guide" },
    ],
    gallery: [
      { src: "/media/sp/screens.webp", alt: "Select Property site", kind: "full" },
      { src: "/media/sp/cs-billboard.webp", alt: "Development page", kind: "split" },
      { src: "/media/sp/tote.webp", alt: "Tote bag", kind: "split" },
      {
      src: "/media/sp/sp-billboard.mp4",
      alt: "OOH",
      kind: "full",
      title: "The Billboards",
      caption:
        "Few selected OOH campaigns of Select Property developments",
    },
      { src: "/media/sp/gallery3.webp", alt: "Group brand application", kind: "full" },
      { src: "/media/sp/social.mp4", alt: "Brand film", kind: "split" },
      { src: "/media/sp/social.webp", alt: "Social frames", kind: "split" },
       
    ],
    strip: [
      { src: "/media/sp/i2.webp", alt: "Homepage detail" },
      { src: "/media/sp/i1.webp", alt: "Homepage detail" },
      { src: "/media/sp/slide1.webp", alt: "Homepage detail" },
      { src: "/media/sp/slide2.webp", alt: "Development index" },
      { src: "/media/sp/slide3.webp", alt: "Guide layout" },
      { src: "/media/sp/wide.webp", alt: "Mobile view" },
      { src: "/media/sp/slide5.webp", alt: "Enquiry journey" },
    ],
  },
  
  {
  slug: "vita-living-circle-square",
  title: "Vita Living, Circle Square",
  client: "Select Property",
  year: "2024",
  place: "Manchester",
  categories: [
    "Brand & Identity",
    "Websites & Digital",
    "Property & Sales Collateral",
    "Campaigns",
  ],
  tags: [
    "Art direction",
    "Web design",
    "CMS",
    "Multilingual",
    "SEO",
    "Front-end build",
    "Accessibility",
    "Photography",
    "CGI",
    "Social",
  ],
  featured: true,
  summary:
    "A multilingual launch for Vita Living at Circle Square, selling into the UK, the Gulf and Asia at the same time. Day-in-the-life film, lifestyle shoot, virtual tour and three-language site.",
  brief:
    "The same building, read in *three languages*, without any of them feeling like the translation.",
  body: [
    "Circle Square is a Manchester development sold simultaneously into three markets that behave nothing alike. A UK buyer wants the area, the spec and the completion date. An investor in the Gulf or Hong Kong wants yield, tenancy demand and what happens after handover. They arrive with different questions, on different devices, in different languages.",
    "The work ran across two parts. The brand and content side was a day-in-the-life lifestyle film and photoshoot with real students and marketing team members cast as residents, built so the sales team could walk investors through a story instead of a feature list. The digital side was a three-language website with a shared enquiry journey, a Giraffe360 virtual tour of a one-bed apartment embedded into the sales flow, and the technical half (structured data, page performance, accessibility and SEO) handled at build.",
  ],
  role: [
    "Creative direction",
    "Photoshoot direction",
    "CGI and virtual tour direction",
    "Web design and landing pages",
    "Build oversight",
    "Tech SEO and performance",
    "Floor plans, brochures, spec documents",
    "Multilingual production",
  ],
  note: "Three markets, one release cycle",
  points: [
    "Day-in-the-life film and photoshoot with real students and marketing team cast as residents",
    "Virtual one-bed apartment tour at tour.giraffe360.com/vitaliving1bedapartment",
    "A three-language website built on one content model, not three translations",
    "Enquiry journey designed to work for investors and owner-occupiers alike",
    "Structured data, performance and accessibility handled at build",
  ],
  links: [
    { label: "Visit website", url: "https://vitaliving-circlesquare.com/" },
    { label: "Visit virtual tour", url: "https://tour.giraffe360.com/vitaliving1bedapartment/" },
  ],
  poster: "/media/vl/poster.webp",
  still: "/media/vl/still.webp",
  reel: [
    { src: "/media/vl/ooh.webp", alt: "Vita Living OOH" },
    { src: "/media/vl/i2.webp", alt: "Apartment detail page with pricing and availability" },
    { src: "/media/vl/i3.webp", alt: "Enquiry journey tuned for investors and owner-occupiers" },
  ],
  gallery: [
    {
      src: "/media/vl/mob.webp",
      alt: "Circle Square development, Manchester",
      kind: "full",
      title: "The Website",
      caption: "Multilingual website in EN/AR/CN, developed from cocept to completion",
    },
    {
      src: "/media/vl/campaign.webp",
      alt: "Lead gen campaign",
      kind: "split",
      title: "Lead Gen",
      caption: "Lead gen camppaign for organic and paid ads",
    },
    {
      src: "/media/vl/gallery2.webp",
      alt: "Residents using the shared amenity space",
      kind: "split",
      title: "Amenity in use",
      caption: "Every amenity got a natural moment inside the day: gym, pool, lounge, rooftop.",
    },
    {
      src: "/media/vl/vita-hero.mp4",
      alt: "Day-in-the-life film with real residents",
      kind: "full",
      title: "The film",
      caption:
        "A day in the life of a resident, from morning on the balcony to dinner at golden hour. Cast with real students who lived in the building and marketing team members as supporting residents.",
    },
    {
      src: "/media/vl/social.mp4",
      alt: "Launch campaign film cut for social",
      kind: "split",
      title: "Campaign film",
      caption: "The same lifestyle set re-cut for short-form social across the three markets.",
    },
    {
      src: "/media/vl/social.webp",
      alt: "Social campaign frames across launch markets",
      kind: "split",
      title: "Social",
      caption: "One system across the three markets, with Arabic companion for GCC.",
    },
    {
      src: "/media/vl/virtual-tour.webp",
      alt: "Giraffe360 virtual studio tour, embedded in the Vita Living site",
      kind: "full",
      title: "Virtual tour",
      caption:
        "A full one-bed apartment walkthrough built with Giraffe360, directed to match the lifestyle set and embedded in the enquiry journey. Live at tour.giraffe360.com/vitaliving1bedapartment.",
    },
  ],
  strip: [
    { src: "/media/vl/screens.webp", alt: "Construction-site hoarding" },
    { src: "/media/vl/slide1.webp",   alt: "Homepage detail" },
    { src: "/media/vl/color-pallete.webp",   alt: "Color Pallette" },
    { src: "/media/vl/slide2.webp",   alt: "Apartment listing" },
    { src: "/media/vl/photoshoot.webp",   alt: "Apartment Photoshoot" },
    { src: "/media/vl/slide3.webp",   alt: "Language version" },
    { src: "/media/vl/slide4.webp",   alt: "Floor plan view" },
    { src: "/media/vl/slide5.webp",   alt: "Investment detail" },
    { src: "/media/vl/slide6.webp",   alt: "Mobile layout" },
    { src: "/media/vl/wide.webp",   alt: "Tablet layout" },
    { src: "/media/vl/slide7.webp",   alt: "Gallery view" },
    { src: "/media/vl/slide8.webp",   alt: "Enquiry form" },
    { src: "/media/vl/i1.webp",   alt: "Mobile layout" },
    { src: "/media/vl/pic2.webp",   alt: "Gallery view" },
    { src: "/media/vl/pic3.webp",   alt: "Enquiry form" },
  ],
  details: [
    {
      heading: "The team",
      lead:
        "A small in-house team at Select Property, directed on film, shoot and build days alongside two agencies and one freelance partner.",
      bullets: [
        "Creative Director, Head of Marketing and Marketing Manager, Select Property",
        "Content Manager, Select Property",
        "Two designers on the delivery team",
        "Chain Reaction, marketing agency",
        "Giraffe360, CGI and virtual tour",
        "One freelance partner on the lifestyle film and photoshoot",
        "Cast of real students and marketing team members on camera",
      ],
    },
    {
      heading: "What I directed",
      bullets: [
        "The storyboard, cast, time of day and sign-off on every frame of the film",
        "The photoshoot brief, locations, mood and final selects",
        "The CGI and virtual tour build with Giraffe360, from brief through to the final walkthrough live on the site",
        "The three-language website design, build oversight and performance",
        "The social and OOH system pulled through from the lifestyle set",
        "Campaign delivery with Chain Reaction",
      ],
    },
    {
      heading: "Why the format worked",
      lead:
        "The buyer's journey for a completed, tenanted building is not the buyer's journey for an off-plan launch.",
      bullets: [
        "A lived-in building needs to be seen in use, not sold on a dream",
        "A day-in-the-life structure gives the sales team a story to present, not a feature list",
        "Real residents on camera signal honesty and lower the stakes for an investor assessing tenancy demand",
        "A one-bed virtual tour at the point of enquiry closes the gap between curiosity and viewing",
      ],
    },
  ],
},
  {
  slug: "lulua",
  title: "Lu\u2019lu\u2019a",
  client: "Concept",
  year: "2026",
  place: "Dubai",
  categories: ["Brand & Identity", "Campaigns", "AI Imagery"],
  tags: [
    "Brand identity",
    "Generative AI",
    "Art direction",
    "Brochures",
    "Social",
    "RTL / Arabic",
    "Motion",
  ],
  featured: false,

  summary:
    "A full launch for a single luxury residence on a Dubai private island brand, architecture, campaign developed end to end with an AI creative stack, art-directed to one standard.",

  brief:
    "A residence that doesn\u2019t exist, launched as if it opens next year. Rare by nature.",

  body: [
    "Lu\u2019lu\u2019a is Arabic for pearl. For thousands of years the greatest treasure of the Gulf came from beneath its waters, and that heritage gave the concept its form: a single residence on a single island, held in four tall curved white sail-fins that read, closed, as a pearl shell and, opened, as the home itself.",
    "From there it was treated as a real launch. One name. One line, \u2018Rare by nature\u2019  -  \u0646\u0627\u062f\u0631\u0629 \u0628\u0637\u0628\u064a\u0639\u062a\u0647\u0627 in Arabic, designed rather than translated. One look carried through every piece: hero architectural renders at dusk, interiors, campaign key visuals, a Sheikh Zayed Road billboard, a printed brochure, social, and a 60-second brand film whose opening shot is the pearl shell slowly unfurling to reveal the building inside.",
  ],

  role: [
    "Concept and naming",
    "Creative direction",
    "Brand system",
    "AI image direction",
    "Prompt engineering and style governance",
    "Brochure and social design",
    "Arabic adaptation",
  ],

  note: "Self-initiated. The development is imagined; every image and film is AI-generated and art-directed through a locked workflow built for this project.",

  points: [
  "Concept, name and one campaign line, 'Rare by nature', carried across every piece",
  "Arabic designed, not translated: 'Rare by nature' became نادرة بطبيعتها",
  "A locked style system that holds the same building, materials and light across every image and clip",
  "A 60-second brand film opening with the pearl shell unfurling into the residence",
  "AI stack: GPT image models for stills, Veo 3 for motion, with a single reference-anchored prompt governing both",
],

poster: "/media/lulua/poster.webp",
still: "/media/lulua/day-shot.webp",

reel: [
  { src: "/media/lulua/external.webp", alt: "Dusk hero: the four sail-fin residence on its private island" },
  { src: "/media/lulua/wellness.webp",  alt: "Balcony Calmn" },
  { src: "/media/lulua/balcony.webp",  alt: "Drone view into the main living room from outside the balcony" },
  { src: "/media/lulua/zoom.webp",     alt: "Low aerial drone view of the four fins" },
],

gallery: [
  {
    src: "/media/lulua/day-shot.webp",
    alt: "Low aerial close-up of two floors at midday",
    kind: "full",
    title: "In the light",
    caption: "The same architecture read in a different hour. The nacre of the fins picks up the midday sea.",
  },
  {
    src: "/media/lulua/health.webp",
    alt: "Architectural ink drawing of the Lu'lu'a residence on cream vellum",
    kind: "full",
    title: "Wellness",
    caption: "Yoga in A quite moment.",
  },
  {
    src: "/media/lulua/video.mp4",
    poster: "/media/lulua/external.webp",
    alt: "60-second brand film: the pearl unfurls to reveal the residence",
    kind: "full",
    title: "Brand film",
    caption: "Where luxury is quiet, nature is close, and time moves at your pace.",
  },
  {
    src: "/media/lulua/hoarding.webp",
    alt: "Sheikh Zayed Road billboard mock: 'One island. One residence.'",
    kind: "split",
    title: "Sheikh Zayed Road",
    caption: "'One island. One residence.' on Dubai's loudest road. The brand earns its space by taking less of it.",
  },
  {
    src: "/media/lulua/social.webp",
    alt: "Instagram story set in English and Arabic",
    kind: "split",
    title: "Social",
    caption: "English and Arabic, one look. 'Rare by nature' and نادرة بطبيعتها running the same system.",
  },
  {
    src: "/media/lulua/campaign.webp",
    alt: "Launch campaign artwork, print and digital",
    kind: "full",
    title: "Campaign",
    caption: "The pulled-through system in use. Print, digital, OOH and in-store, one voice across the lot.",
  },
  {
    src: "/media/lulua/old.webp",
    alt: "An older couple carrying surfboards down to the water",
    kind: "split",
    title: "Longevity",
    caption: "The piece this residence is really made for. A life that stays in the water, not just by it.",
  },
  {
    src: "/media/lulua/couple.webp",
    alt: "Low aerial close-up of two floors at midday",
    kind: "split",
    title: "Arrival",
    caption: "The quiet moment the brand sells. Golden hour, hand in hand, the island ahead.",
  },
],

details: [
  {
    heading: "The brand",
    bullets: [
      "Name: Lu'lu'a. Pearl, in Arabic",
      "Line: 'Rare by nature' / نادرة بطبيعتها",
      "Hero line: 'One island. One residence.'",
      "Palette: Deep Twilight Gulf, Mother of Pearl, Champagne Gold, Arabian Gulf Cerulean",
      "Type: DM Serif Display paired with DM Sans",
      "A quiet, serif-register voice, reserved for buyer-facing moments",
    ],
  },
  {
    heading: "The launch set",
    lead:
      "A matched set of pieces that read as one real place, built on a single reference frame.",
    bullets: [
      "Hero dusk render and architectural elevation drawing (the drawing-to-reality concept)",
      "Water-level, golden-hour arrival, drone balcony with interior reveal",
      "Lifestyle set: wellbeing, longevity and the midday light",
      "Billboard mock on Sheikh Zayed Road and the social system in English and Arabic",
      "Printed launch brochure, cover and opening spread",
      "60-second brand film with the pearl-unfurling opener",
    ],
  },
  {
    heading: "The method",
    lead:
      "Consistency across generative work is not a prompt. It is a workflow.",
    bullets: [
      "One approved hero image as the pixel-level style anchor on every generation",
      "A locked style prompt pasted into every new image call, naming the architecture, light, materials, colour grade and negatives",
      "Veo 3 Frames to Video for the brand film, with a first and last frame on every clip",
      "Every output reviewed against the hero before it joined the set",
      "AI stack: GPT image models for stills, Veo 3 for motion, plus my own tools Recast and Creative Loop layered on top",
    ],
  },
],
   strip: [
      { src: "/media/lulua/slide1.webp", alt: "Brand Guidelines"},
      { src: "/media/lulua/slide2.webp", alt: "Brand Guidelines" },
      { src: "/media/lulua/slide3.webp", alt: "Brand Guidelines" },
      { src: "/media/lulua/slide4.webp", alt: "Brand Guidelines" },
      { src: "/media/lulua/slide5.webp", alt: "Brand Guidelines" },
    ],
},
  {
    slug: "pulse",
    title: "SEO Pulse",
    client: "Select Property",
    year: "2026",
    place: "UK / GCC / Global",
    categories: ["AI & Creative Tools", "Brand & Identity", "Websites & Digital"],
    tags: ["Automation", "SEO", "Analytics", "Design system", "Web design"],
    featured: false,
    restricted: true,
    summary:
      "A named, branded SEO intelligence product for the marketing team, running on an automated pipeline that reports itself every month.",
    brief:
      "SEO reporting nobody reads is not a reporting problem. It is a *product* problem.",
    body: [
      "The monthly SEO picture existed. It lived in spreadsheets and Drive folders the marketing team had to go looking for, and nobody went looking. The work was being done and the decisions it should have informed were being made without it.",
      "Pulse turns that output into something people open. A pipeline collects Search Console and analytics data, competitor movement and page-level authority change each month, and writes the results where the dashboard can read them. Eight views sit on top: hero metrics, meta title and description recommendations with inline status and notes, technical audit findings, blog drafts, content gap briefs, competitor monitoring, an authority tracker showing month-on-month position change, and link opportunities.",
      "It is a product rather than a script, and that was deliberate. It has a name, a tagline, a logo lockup and its own colour system, with a fixed sidebar and card layout. Built in plain JavaScript on serverless functions with invite-only access, without a framework, so it stays readable and easy to hand to somebody else.",
    ],
    role: ["Strategy", "Product design", "UX", "Architecture", "Build"],
    note: "Built for the five minutes a week it actually gets",
    points: [
      "Eight views, from hero metrics to link opportunities",
      "Reads Search Console and analytics data on a monthly cycle",
      "Tracks competitor movement, then says what to do about it",
    ],
    poster: "/media/pulse/poster.webp",
    still: "/media/pulse/still.webp",
    reel: [
      { src: "/media/pulse/i1.webp", alt: "Pulse dashboard overview" },
      { src: "/media/pulse/i2.webp", alt: "Meta recommendations view" },
      { src: "/media/pulse/i3.webp", alt: "Authority tracker" },
    ],
    gallery: [
      { src: "/media/pulse/wide.webp", alt: "Pulse dashboard", kind: "full" },
      { src: "/media/pulse/gallery1.webp", alt: "Report view", kind: "split" },
      { src: "/media/pulse/gallery2.webp", alt: "Competitor monitoring", kind: "split" },
      { src: "/media/pulse/gallery3.webp", alt: "Pulse identity", kind: "full" },
    ],
    strip: [
      { src: "/media/pulse/slide1.webp", alt: "Dashboard detail"},
      { src: "/media/pulse/slide2.webp", alt: "Content brief view" },
      { src: "/media/pulse/slide3.webp", alt: "Technical audit view" },
    ],
  },

  {
    slug: "edition",
    title: "Edition Birmingham",
    client: "Select Property",
    year: "2025",
    place: "Birmingham",
    categories: ["Websites & Digital", "Property & Sales Collateral", "Campaigns"],
    tags: ["Web design", "Art direction", "Brochures", "Floor plans", "SEO"],
    featured: true,
    summary:
      "Launch site and sales collateral for a Birmingham development sold to UK and overseas investors.",
    brief:
      "Birmingham asks a question Manchester no longer has to: *why here?*",
    body: [
      "For an overseas investor, Birmingham often needs establishing before the building does. Manchester has years of coverage behind it; Birmingham's case  -  regeneration, transport, rental demand, the gap between price and yield  -  still has to be made. The launch had to answer the city before it answered the apartment.",
      "So the site opens wide and narrows: the city, then the location, then the building, then the apartment you would actually reserve. The investment rationale, floor plans and pricing sit on the page rather than behind a form, because an investor comparing three cities will not fill in a form to get the basics.",
      "I led the creative direction and design, ran the build, and produced the collateral the sales team take into meetings  -  brochures, floor plans and price lists  -  kept aligned with the site so nothing contradicts itself between a screen and a printed page.",
    ],
    role: ["Creative direction", "Web design", "Build oversight", "Sales collateral"],
    note: "The city's case before the building's",
    points: [
      "Investment rationale on the page, not behind a form",
      "Floor plans and pricing kept current across web and print",
      "One visual language across site, brochure and campaign",
    ],
    link: "https://edition-birmingham.com/",
    poster: "/media/ed/poster.webp",
    still: "/media/ed/still.webp",
    reel: [
      { src: "/media/ed/i1.webp", alt: "Edition Birmingham homepage" },
      { src: "/media/ed/i2.webp", alt: "Investment case section" },
      { src: "/media/ed/i3.webp", alt: "Apartment and floor plan view" },
    ],
    gallery: [
      { src: "/media/ed/wide.webp", alt: "Edition Birmingham development", kind: "full" },
      { src: "/media/ed/gallery1.webp", alt: "Apartment interior", kind: "split" },
      { src: "/media/ed/gallery2.webp", alt: "Building detail", kind: "split" },
      { src: "/media/ed/gallery3.webp", alt: "Birmingham setting", kind: "full" },
      { src: "/media/ed/social.mp4", alt: "Launch campaign film", kind: "split" },
      { src: "/media/ed/social.webp", alt: "Social campaign frames", kind: "split" },
    ],
    strip: [
      { src: "/media/ed/slide1.webp", alt: "Brochure spread" },
      { src: "/media/ed/slide2.webp", alt: "Floor plan" },
      { src: "/media/ed/slide3.webp", alt: "Price list" },
      { src: "/media/ed/slide4.webp", alt: "Campaign artwork" },
    ],
  },

  {
    slug: "lancaster-wharf",
    title: "Lancaster Wharf",
    client: "Select Property",
    year: "2026",
    place: "Birmingham",
    categories: ["Websites & Digital", "Property & Sales Collateral"],
    tags: ["Web design", "Front-end build"],
    featured: true,
    summary:
      "An investor landing page for Affinity Living Lancaster Wharf, 266 build-to-rent apartments on Birmingham's city-centre waterfront.",
    brief:
      "Approved copy, kept *word for word*, rebuilt into a page an investor can act on in one scroll.",
    body: [
      "Lancaster Wharf is the fifth Affinity Living development, sold to investors in the UK and overseas. By the time this page was needed the final apartments were on sale, and the job was simple to describe: help a busy investor decide quickly, then make enquiring effortless.",
      "The copy was already approved, so it stayed exactly as written. Everything around it changed. The page opens on the investment case, then follows the order an investor asks their questions in: why this building, why this part of Birmingham, what residents get, and who is behind it. Birmingham's rental demand is shown rather than described, and the enquiry form asks for four things only.",
    ],
    role: ["Page structure and UX", "Landing page design", "Build"],
    note: "Approved copy unchanged; structure and design rebuilt",
    points: [
      "Price, projected yield, completion and deposit before any scrolling",
      "Sticky navigation straight to any section",
      "Four-field enquiry form that works one-handed, with international dialling codes",
    ],
    outcome: [
      { label: "Enquiries", value: "300+" },
      { label: "Build-to-rent apartments", value: "266" },
      { label: "Target markets: UK, UAE, Saudi Arabia", value: "3" },
    ],
    link: "https://enquire.selectproperty.com/affinity-living-lancaster-wharf/invest-in-birmingham",
    poster: "/media/allw/poster.webp",
    still: "/media/allw/slide.webp",
    gallery: [
      { src: "/media/allw/slide2.webp", alt: "The landing page on desktop, tablet and phone", kind: "full" },
      { src: "/media/allw/slide3.webp", alt: "The short enquiry form on a phone", kind: "full" },
    ],
  },

    {
    slug: "konfianz",
    title: "Konfianz",
    client: "Digital services",
    year: "2024",
    place: "Dubai",
    categories: ["Brand & Identity", "Websites & Digital"],
    tags: ["Brand identity", "Web design", "Art direction"],
    featured: true,
    summary:
      "Brand identity and website for a senior-led creative and digital studio serving property developers.",
    brief:
      "A studio that speaks to developers, *not other agencies.*",
    body: [
      "Konfianz is a consulting practice built around one question: what does a property developer actually need from a creative partner? Not a rebrand every quarter. Not a sixty-page strategy deck. A launch campaign that lands, a website that converts, and someone senior enough to make the calls without a chain of approvals.",
      "I designed the identity, wrote the positioning, and built the site end to end - from brand strategy through to a live Next.js build. The 4-step process - Brief, Produce, Check, Launch - mirrors how the studio actually works with clients.",
    ],
    role: ["Brand strategy", "Identity design", "Web design", "Front-end build", "Copywriting"],
    note: "Senior-led, not agency-shaped",
    points: [
      "Positioning for property developers and brokers specifically",
      "4-step delivery process baked into the brand narrative",
      "End-to-end from naming through to live site",
    ],
    link: "https://konfianz.com/",
    poster: "/media/konfianz/screens.webp",
    still: "/media/konfianz/web.webp",
    reel: [
      { src: "/media/konfianz/logos.webp", alt: "Konfianz logo and brand mark" },
      { src: "/media/konfianz/mateo.webp", alt: "Konfianz brand application" },
      { src: "/media/konfianz/popup.webp", alt: "Konfianz popup" },
    ],
    gallery: [
      { src: "/media/konfianz/wing.webp", alt: "Konfianz brand identity system", kind: "full" },
      { src: "/media/konfianz/ice.webp", alt: "Konfianz visual direction", kind: "split" },
      { src: "/media/konfianz/poster.webp", alt: "Konfianz website detail", kind: "split" },
      { src: "/media/konfianz/web.webp", alt: "Konfianz website", kind: "full" },
    ],
  },

  {
    slug: "mydubaiproperty",
    title: "mydubaiproperty.ae",
    client: "Select Property",
    year: "2025",
    place: "Dubai",
    categories: ["Websites & Digital"],
    tags: ["Web design", "Front-end build"],
    featured: false,
    summary:
      "A Dubai property search website for buyers and investors, designed and built end to end.",
    brief:
      "Dubai property, found the way buyers *actually search*: by area, size and map.",
    body: [
      "mydubaiproperty.ae is Select Property's website for buyers of Dubai real estate. It opens on the team's experience in the market, then gets straight to the listings, because most visitors arrive wanting to see what is available rather than read about the company.",
      "Buyers can browse the latest properties, filter by bedrooms and area, and see every listing on a map of Dubai, so location is part of the decision from the first screen. The same search works one-handed on a phone.",
    ],
    role: ["Web design", "UX", "Build"],
    note: "Designed and built end to end",
    points: [
      "Search by bedrooms and area, with every listing on a map",
      "Latest properties one click from a full listing",
      "Designed for phones first, where most buyers search",
    ],
    link: "https://mydubaiproperty.ae",
    poster: "/media/mdp/poster.webp",
    still: "/media/mdp/slide.webp",
    gallery: [
      { src: "/media/mdp/gallery3.webp", alt: "The mydubaiproperty.ae home page on a laptop", kind: "full" },
      { src: "/media/mdp/gallery2.webp", alt: "Property listings on a phone", kind: "full" },
    ],
  },

  {
  slug: "ai-imagery",
  title: "AI Film & Imagery",
  featured: true,
  client: "Self-initiated",
  year: "2026",
  place: "Dubai",
  categories: ["AI Imagery"],
  tags: ["Generative AI", "Art direction", "Photography", "CGI"],
  summary:
    "Everyday property, product and lifestyle images, turned into campaign visuals with AI, while the building, room or car stays true.",
  brief:
    "Change the light, the setting and the story. *Never the product.*",
  body: [
    "Each piece starts from a real asset: a drone shot, a rental listing photo, an architect's drawing or a studio car photo. AI changes the sky, the styling, the setting and the angle. The product itself stays exactly as it is, checked against the original and composited back by hand where needed.",
    "The same method carries into outdoor work. Two billboard concepts break the frame, a train and a horse coming out of the board, so a passing driver gets the idea in about two seconds.",
  ],
  role: ["Art direction", "AI image production", "Retouching"],
  points: [
    "Real source material in, product unchanged out",
    "Every result checked against the original, hand-composited where needed",
    "Outdoor concepts that read in about two seconds",
  ],
  // TODO: if any Select Property images are included, add: credits: "Select Property imagery shown with permission"
  poster: "/media/ai-images/poster.webp",
  still: "/media/ai-images/ice.webp",
  gallery: [
    { src: "https://www.youtube.com/watch?v=iWpzAw-NIOM", alt: "Payment plan concept video", kind: "full", title: "Payment plan concept", caption: "A payment plan told as a love story" },
    { src: "https://www.youtube.com/embed/nHVOJdWaTlE", alt: "AI-generated imagery showreel", kind: "full", title: "Showreel" },
    { src: "/media/ai-images/tower-before.webp", alt: "Manchester tower, Original drone shot and The same tower at golden hour", kind: "full",
      title: "Before", caption: "Original drone shot. Flat sky, flat light." },

      { src: "/media/ai-images/blush.mp4", alt: "Blush", kind: "split",
      title: "No studio. No crew. No shoot. Just GPT and Google Flow.", caption: "THE BLUSH concept product shoot" },
  
      { src: "/media/ai-images/girl.webp", alt: "Lifestyle swimming pool", kind: "split",
      title: "Peacock feather in plum chiaroscuro", caption: "Close-up editorial shot created from GPT6 Astra" }, 

      { src: "https://www.youtube.com/embed/ltoJu6PruHQ", alt: "Interactive floorplan", kind: "full", title: "No more boring floorplans" },
    { src: "/media/ai-images/tower-before.webp", alt: "Floor plans are boring. Buyers have to guess what the home feels like.", kind: "full",
      title: "Before", caption: "Floor plans are boring. Buyers have to guess what the home feels like." },
    
    { src: "/media/ai-images/ice.webp", alt: "Ice girl", kind: "full",
      title: "Ice in her gaze. Fire in her spirit.", caption: "Created from GPT6 Astra" },

     { src: "/media/ai-images/father1.webp", alt: "Father", kind: "split",
      title: "Visual story telling", caption: "Visual story telling" },
  
      { src: "/media/ai-images/father2.webp", alt: "Father daughter", kind: "split",
      title: "Visual story telling", caption: "Visual story telling created from GPT6 Astra" },

   
    { src: "/media/ai-images/swimming-pool.webp", alt: "Lifestyle swimming pool", kind: "full",
      title: "Lifestyle swimming pool", caption: "Realistic human elements with a double exposure effect" },
  
     
    { src: "/media/ai-images/apartment-before.webp", alt: "Apartment with basic rental staging and apartment restaged as a luxury home ", kind: "full",
      title: "Before", caption: "Basic rental staging." },

    { src: "/media/ai-images/car-moodboard.webp", alt: "One car shown in five campaign directions", kind: "full",
      title: "One car, five campaigns", caption: "One studio side profile, five directions. Concept work." },

    { src: "/media/ai-images/etihad-rail.webp", alt: "Concept billboard for Etihad Rail: a train breaking out through a tunnel in the frame", kind: "full",
      title: "Billboard concept, Etihad Rail", caption: "The train breaks out of the board. Concept work." },

    { src: "/media/ai-images/hrs-billboard.webp", alt: "Concept billboard for HRS Developers: a bronze horse rising out of the frame", kind: "full",
      title: "Billboard concept, HRS Developers", caption: "A bronze horse rising out of the frame. Concept work." },
   ],
  },

  
  
  {
    slug: "nivara",
    title: "Nivara Studio",
    client: "Nivara Bank (Concept)",
    role: ["Creative Direction", "Product Design", "Web Design"],
    year: "2026",
    place: "Dubai, UAE",
    categories: ["AI & Creative Tools"],
    tags: ["Automation", "Design system", "Web design", "Analytics"],
    featured: false,
    restricted: false,
    summary:
      "A GenAI creative production and governance tool built for Nivara Bank to automate campaign adaptation, brand compliance, and feedback loops.",
    brief:
      "Manual creative adaptation and compliance checks create bottlenecks in banking campaigns. Nivara Studio turns creative governance into an automated, error-free product workflow.",
    body: [
      "Fully automated campaign adaptation tool. From a single credit card brief, approved prompt templates generate localized, channel-ready creative assets across app banners, ATM screens, email headers, Instagram stories, and branch digital displays in both English and Arabic.",
      "Every variant passes an automated Review Gate before sign-off: evaluating WCAG AA contrast against background pixels, mandatory rate disclosures, prohibited claims, language parity, and safe zones. Any rejected outputs automatically group into recurring pain points to turn feedback directly into product backlog priorities.",
    ],
    note: "Built for automated brand compliance and multi-channel banking scale",
    points: [
      "Structured campaign brief with real-time readiness scoring and channel specs",
      "Approved prompt library with dynamic variables and brand-safe templates",
      "Automated Review Gate with compliance checklist and backlog feedback loop",
    ],
    poster: "/media/nivara/poster.webp",
    still: "/media/nivara/i3.webp",
    reel: [
      { src: "/media/nivara/i1.webp", alt: "Dashboard overview" },
      { src: "/media/nivara/i2.webp", alt: "Meta recommendations view" },
      { src: "/media/nivara/i3.webp", alt: "Authority tracker" },
    ],
    gallery: [
      { src: "/media/nivara/nivara.mp4", alt: "Pulse dashboard", kind: "full" },
      { src: "/media/nivara/wide.mp4", alt: "Report view", kind: "split" },
    ],
    strip: [
      { src: "/media/nivara/slide1.webp", alt: "Dashboard detail"},
      { src: "/media/nivara/slide2.webp", alt: "Content brief view" },
      { src: "/media/nivara/slide3.webp", alt: "Technical audit view" },
    ],
  },
  
  {
    slug: "global-furnovate",
    title: "Global Furnovate",
    client: "Global Furnovate",
    year: "2025",
    place: "Bangalore",
    categories: ["Websites & Digital"],
    tags: ["Web design", "Art direction", "CMS", "SEO", "Photography"],
    featured: false,
    summary:
      "A website for a furniture manufacturer selling to interior designers, contractors and developers.",
    brief:
      "A manufacturer's site that shows the *work*, not the factory - *Built with Framer AI*",
    body: [
      "Global Furnovate manufactures furniture for interior projects, and the people buying are designers, contractors and developers rather than the public. That audience is not browsing. They are checking whether the finish quality is there, whether the range covers what a project needs, and whether the company can handle the volume  -  then looking for someone to talk to.",
      "The site is built around the work itself: ranges and finishes shown properly, project photography given room, and a short route to an enquiry from any page. I kept the manufacturing story brief, because capability matters to this audience only once the work has earned their attention.",
      "Built in Framer so the team can add ranges and swap imagery themselves without waiting on a developer  -  the right trade for a business that updates its catalogue more often than its structure. I handled the direction, design and build, along with the content structure and on-page SEO.",
    ],
    role: ["Creative direction", "Web design", "Concept", "Framer AI"],
    note: "Built so the team can keep it current themselves",
    points: [
      "Ranges and finishes lead; the factory story sits behind them",
      "An enquiry route from every page",
      "Editable by the client without developer time",
    ],
    link: "https://global-furnovate.framer.website/",
    poster: "/media/gf/poster.webp",
    still: "/media/gf/still.webp",
    reel: [
      { src: "/media/gf/i1.webp", alt: "Global Furnovate homepage" },
      { src: "/media/gf/i2.webp", alt: "Product range page" },
      { src: "/media/gf/i3.webp", alt: "Enquiry page" },
    ],
    gallery: [
      { src: "/media/gf/wide.webp", alt: "Furniture project photography", kind: "full" },
      { src: "/media/gf/gallery1.webp", alt: "Product detail", kind: "split" },
      { src: "/media/gf/gallery2.webp", alt: "Finish detail", kind: "split" },
      { src: "/media/gf/gallery3.webp", alt: "Completed interior", kind: "full" },
      { src: "/media/gf/social.mp4", alt: "Product film", kind: "split" },
      
    ],
    strip: [
      { src: "/media/gf/slide1.webp", alt: "Range page" },
      { src: "/media/gf/slide2.webp", alt: "Product photography" },
      { src: "/media/gf/slide3.webp", alt: "Interior project" },
      { src: "/media/gf/slide4.webp", alt: "Mobile layout" },
    ],
  },

  {
    slug: "creative-loop",
    title: "Creative Loop",
    client: "Property Launches",
    year: "2026",
    place: "UK / GCC / Asia",
    categories: ["AI & Creative Tools"],
    tags: ["Automation", "Design system", "Analytics"],
    featured: false,
    restricted: true,
    summary:
      "An AI tool that fixes the three places creative teams lose the most time: the brief, the review and the learning afterwards.",
    brief:
      "One tool for the brief, the review and the *learning afterwards.* ",
    body: [
  "Most creative waste is locked in before design starts. Requests arrive as one-line asks, reviews turn into debates about taste, and campaign results sit in dashboards the studio never sees. Creative Loop fixes the three points where business intent gets lost - the brief, the review and the learning afterwards. AI handles the questioning, the checking and the pattern-finding. People keep the proposition, the idea and the go/no-go.",
],
    role: ["Problem discovery", "Product design", "UX", "Design system", "AI workflow design"],
   note: "How it works",
points: [
  "Brief Strategist: interviews the requester, challenges vague answers, produces a scored brief before any design begins",
  "Creative Review: checks every design against the brief, brand guide and local ad rules, then merges stakeholder feedback into one prioritised change list",
  "Pre-flight: asset-by-asset launch check: permit numbers, prices, AR/EN consistency",
  "Learning Panel: links results back to creative choices and writes what worked into the next brief",
],
    poster: "/media/cl/poster.webp",
    still: "/media/cl/still.webp",
    reel: [
      { src: "/media/cl/i1.webp", alt: "Creative Loop overview  -  live briefs, reviews and insights" },
      { src: "/media/cl/i2.webp", alt: "Brief Strategist  -  AI-guided interview" },
      { src: "/media/cl/i3.webp", alt: "Approved brief  -  objective, audience, proposition and KPI scored" },
    ],
    gallery: [
      { src: "/media/cl/wide.webp", alt: "Creative Review  -  designs checked against brief and brand", kind: "full" },
      { src: "/media/cl/still.webp", alt: "Feedback  -  five opinions merged into one change list", kind: "split" },
      { src: "/media/cl/gallery2.webp", alt: "Learning Panel  -  which creative angle drove qualified leads", kind: "split" },
      { src: "/media/cl/social.mp4", alt: "Pre-flight  -  nothing launches until every asset passes", kind: "full" },
    ],
    strip: [
      { src: "/media/cl/slide1.webp", alt: "Dashboard detail" },
      { src: "/media/cl/slide2.webp", alt: "Brief scoring" },
      { src: "/media/cl/slide3.webp", alt: "Review interface" },
      { src: "/media/cl/slide4.webp", alt: "Compliance check" },
      { src: "/media/cl/slide5.webp", alt: "Compliance check" },
      { src: "/media/cl/slide6.webp", alt: "Compliance check" },
    ],
  },

  {
    slug: "recast",
    title: "Recast",
    client: "Global Furnovate",
    year: "2026",
    place: "Bangalore",
    categories: ["AI & Creative Tools"],
    tags: ["Automation", "Social", "Paid media", "Email", "RTL / Arabic", "Accessibility", "Front-end build"],
    featured: false,
    summary:
      "A browser tool that turns one hero image and one brief into eight campaign formats, laid out around the product and checked before anyone approves them.",
    brief:
      "One hero image in. Eight formats out, and *not one headline sitting on the product*.",
    body: [
      "Fully autoamted campaign adaptation tool. You upload the hero and drag a box over the product, and every format works out where the copy should go: on whichever side of the product has the most empty space. It crops around the product, sizes the overlay to the text, and writes copy for each format from a one-line prompt template, with word limits set by the format and facts taken only from the brief.",
      "Every variant is checked before a person sees it: contrast against the brightest pixels behind each line of text, story safe zones, text size at real screen size, word counts, banned claims and prices, approved calls to action, file-size budgets, and whether the product is still visible. The Arabic story is always flagged for native review. Anything the checks miss, a designer fixes by dragging the text or the image, and the checks re-run while they drag.",
    ],
    role: ["Product design", "Build", "Creative governance"],
    note: "Self-initiated. Built with Claude for a concept brand",
    points: [
      "Copy placed wherever the product isn't",
      "Ten automated checks on every format, and a person approves the result",
      "English and Arabic, with the logo switching to black or white by contrast",
    ],
    link: "/recast.html",
    linkLabel: "try the engine",
    poster: "/media/recast/poster.webp",
    still: "/media/recast/still.webp",
    // reel: [ // TODO: add ui-overview, ui-adjust, ui-checks screenshots
    gallery: [
      { src: "/media/recast/wide.webp", alt: "Recast interface", kind: "full" },
      { src: "/media/recast/still.webp", alt: "Recast format output", kind: "split" },
      { src: "/media/recast/gallery2.webp", alt: "Recast format output", kind: "split" },
      { src: "/media/recast/gallery3.webp", alt: "Recast automated checks", kind: "full" },
    ],
    details: [
      {
        heading: "How it works",
        numbered: true,
        bullets: [
          "Upload a hero image and drag a box over the product",
          "Each format puts the copy on the side of the product with the most room, then crops around the product",
          "Claude writes copy for all eight formats from one prompt template and the brief",
          "Every variant runs through ten checks and shows pass, warn, review or fail",
          "A designer adjusts anything by hand: move the text, move or zoom the image",
          "Download all eight as a ZIP with the QA report, the brief and the prompt template",
        ],
      },
      {
        heading: "The prompt template",
        lead: "One line, applied to every format. The format supplies the word limits, and the brief supplies the only facts the copy may use.",
        body: [
          "Write {format_name} ad copy for {brand} ({division}) aimed at {persona}, in {language}: headline of at most {headline_max} words, subline of at most {sub_max} words, CTA from {cta_options}; use only these facts: {facts}; tone: {tone}; return JSON.",
        ],
      },
      {
        heading: "Eight formats",
        table: {
          columns: ["Format", "Size", "Where it runs"],
          rows: [
            ["Web hero 2.4:1", "1920 x 800", "Website homepage"],
            ["Social square", "1080 x 1080", "Instagram and Facebook feed"],
            ["Social portrait 4:5", "1080 x 1350", "Instagram feed"],
            ["Story 9:16", "1080 x 1920", "Instagram and Facebook stories"],
            ["Story 9:16, Arabic", "1080 x 1920", "Stories for Arabic-speaking audiences"],
            ["Link banner 1.91:1", "1200 x 628", "LinkedIn and Facebook link posts"],
            ["Email header 2:1", "1200 x 600", "Email, shown at 600 px wide"],
            ["Display MPU", "600 x 500", "Display ads, shown at 300 x 250"],
          ],
        },
      },
      {
        heading: "Automated checks",
        table: {
          columns: ["Check", "Rule"],
          rows: [
            ["Contrast", "Every line of text and the logo, measured against the brightest or darkest pixels behind it"],
            ["Product clear of copy", "At least 75% of the product in frame, at most 15% under text"],
            ["Story safe zones", "No text in the top or bottom 250 px, where the app interface sits"],
            ["Headline lines", "Within each format's line limit"],
            ["Text size on screen", "Smallest text measured at the real display width"],
            ["Copy length", "Word limits per format"],
            ["Claims and prices", "No prices, percentages, \"free\", \"best\" or exclamation marks"],
            ["Approved CTA", "Button text from the approved list"],
            ["Image enlargement", "No more than 1.5x enlargement"],
            ["File size", "Budgets for email and display formats"],
          ],
        },
      },
      {
        heading: "What stays human",
        bullets: [
          "Approving every variant before it ships",
          "Native review of all Arabic copy",
          "Choosing and cleaning the hero image",
          "Judging the idea. The checks catch mechanical failures, not weak creative",
        ],
        link: { label: "Try the live demo", href: "/recast.html" },
      },
    ],
  },

  {
    slug: "campaign-briefing-platform",
    title: "Campaign Briefing App",
    client: "Select Property",
    year: "2026",
    place: "UK / GCC / Global",
    categories: ["AI & Creative Tools"],
    tags: ["Automation", "Design system"],
    featured: false,
    restricted: true,
    summary:
      "A structured briefing workflow for a marketing team across three regions, replacing briefs that arrived by email, Slack and WhatsApp.",
    brief:
      "Creative teams rarely lose time to the work. They lose it to *everything around the work*.",
    body: [
      "Campaign requests were reaching the team through whatever channel the requester happened to prefer, each one missing something different. Nobody could say who had approved what, or why a brief had changed between Tuesday and Thursday.",
      "The app gives every brief one path. Draft, then an interpretation summary sent back to the requester to confirm the brief was understood as intended, then an approval chain chosen per brief rather than fixed by hierarchy. Any approver can request revisions with a severity rating and comments, which returns the brief to draft. Every action is written to an audit log.",
      "The confirmation step is the part I would defend hardest. Most briefing tools capture what was asked for. This one makes the person who received the brief write down what they think it means, and makes the requester agree before any work starts. Almost every expensive piece of rework I have seen traces back to that conversation not happening.",
      "Built hands-on in Node, Express and PostgreSQL with a deliberately plain front end, on a design system of warm stone, tight letter-spacing, two font weights and a five-pixel radius ceiling. Approved by management, with task-management integration and content review rounds specified for the next phase.",
    ],
    role: ["Product design", "UX", "Design system", "Build"],
    note: "One path per brief, and a name against every decision",
    points: [
      "Interpretation confirmed before work starts",
      "Approval chain chosen per brief, not fixed by hierarchy",
      "Every action written to an audit log",
    ],
    poster: "/media/cb/poster.webp",
    still: "/media/cb/still.webp",
    reel: [
      { src: "/media/cb/i1.webp", alt: "Brief creation screen" },
      { src: "/media/cb/i2.webp", alt: "Interpretation summary" },
      { src: "/media/cb/i3.webp", alt: "Approval chain" },
    ],
    gallery: [
      { src: "/media/cb/wide.webp", alt: "Briefing app dashboard", kind: "full" },
      { src: "/media/cb/gallery1.webp", alt: "Brief detail view", kind: "split" },
      { src: "/media/cb/gallery2.webp", alt: "Revision request", kind: "split" },
      { src: "/media/cb/gallery3.webp", alt: "Audit log", kind: "full" },
    ],
    strip: [
      { src: "/media/cb/slide1.webp", alt: "Interface detail" },
      { src: "/media/cb/slide2.webp", alt: "Approval view" },
      { src: "/media/cb/slide3.webp", alt: "Design system" },
    ],
  },

  

  {
  slug: "editorial-brand-mood",
  title: "Editorial AI Photoshoot",
  client: "Concept",
  year: "2026",
  place: "Dubai",
  categories: ["AI Imagery"],
  tags: ["Generative AI", "Art direction", "Governance", "Brand identity"],
  featured: false,
  summary:
    "An editorial visual direction exploring contrast, hard light, and tactile realism through AI image production.",
  brief:
    "Building high-impact pre-launch momentum demands a visual language rooted in subtlety, texture, and quiet authority over traditional high-volume imagery.",
  body: [
    "This project establishes a disciplined creative direction driven by hard natural lighting, deep shadow play, and subtle film grain to construct an evocative editorial aesthetic.",
    "By defining an uncompromising style framework - anchored around stone, steam, and raw human presence - the production yields a consistent, high-fashion atmosphere across every asset without relying on conventional visual tropes."
  ],
  role: ["Creative governance", "Art Direction", "AI Image Production", "Re-touch"],
  note: "Self-initiated concept, executed via controlled prompt architecture and manual editorial composition.",
  points: [
    "Standardized prompt engineering ensuring consistent light, grain, and color depth",
    "Master anchor-image methodology to enforce absolute visual continuity across scenes",
    "Manual typographic design in Figma to maintain pristine editorial hierarchy"
  ],

    poster: "/media/gai/lifestyle.webp",
    still: "/media/gai/lifestyle2.webp",
    
    gallery: [
      { src: "/media/gai/lifestyle3.webp", alt: "Lifestyle Photography AI", kind: "full" },
      { src: "/media/gai/lifestyle4.webp", alt: "Lifestyle Photography AI", kind: "full" },
      { src: "/media/gai/lifestyle5.webp", alt: "Lifestyle Photography AI", kind: "full" },
      { src: "/media/gai/lifestyle1.webp", alt: "Lifestyle Photography AI", kind: "full" },
    ],
  },
   
{
    slug: "check-voters-list",
    title: "VoterList Search Tool",
    client: "Self Experiment",
    year: "2025",
    place: "India",
    categories: ["Websites & Digital", "AI & Creative Tools"],
    tags: ["Web design", "Art direction", "CMS", "SEO", "Photography"],
    featured: false,
    summary:
      "Search hundreds of names for the one that's yours  -  instantly.",
    brief:
      "Voters searching for their own name in an electoral roll faced a wall of *scanned PDFs* that no browser could search.",
    body: [
      "The Election Commission publishes rolls constituency by constituency, but each file is an image, not text, often running hundreds of pages, and set in whichever regional script that constituency uses. Someone looking for their name had no option but to scroll page by page, squinting at scanned print in a script they might not even read comfortably.",
      "VoterListCheck.in turns that scroll into a search box. A voter uploads the PDF locally in their browser, the script is detected automatically, and OCR runs across it in whichever of thirteen Indian languages the document is set in. Matches return as a structured table, name, relation, house number, age, gender, with a page-image viewer so the result can be checked against the original scan. Nothing leaves the device: no upload to a server, no stored file, no backend at all.",
      "Built entirely client-side in plain HTML, CSS and JavaScript, running pdf.js for rendering and Tesseract.js for OCR, on a calm civic palette of deep blue and warm orange. Shipped as a self-contained static site with full SEO infrastructure, blog content, schema, sitemap, and deployed to production hosting.",
    ],
    role: ["Creative direction", "Web design", "OCR pipeline", "SEO & content"],
    note: "Built so the team can keep it current themselves",
    points: [
      "Ranges and finishes lead; the factory story sits behind them",
      "An enquiry route from every page",
      "Editable by the client without developer time",
    ],
    link: "https://voterlistcheck.in/index.html",
    poster: "/media/vo/poster.webp",
    still: "/media/vo/still.webp",
    
    gallery: [
      { src: "/media/vo/wide.webp", alt: "Furniture project photography", kind: "full" },
      { src: "/media/vo/gallery1.webp", alt: "Product detail", kind: "full" },
      { src: "/media/vo/i1.webp", alt: "Product detail", kind: "full" },
      { src: "/media/vo/i2.webp", alt: "Product detail", kind: "full" },
      { src: "/media/vo/social.mp4", alt: "Product film" },
    ],
    strip: [
      { src: "/media/vo/slide1.webp", alt: "Range page" },
      { src: "/media/vo/slide2.webp", alt: "Product photography" },
      { src: "/media/vo/slide3.webp", alt: "Interior project" },
      { src: "/media/vo/slide4.webp", alt: "Mobile layout" },
    ],
  },

    {
    slug: "one-room-four-customers",
    title: "One Room, Four Customers",
    client: "Global Furnovate",
    year: "2026",
    place: "Bangalore",
    categories: ["AI Imagery"],
    tags: ["Generative AI", "Art direction", "Governance", "RTL / Arabic"],
    featured: false,
    summary:
      "One real showroom photograph restyled for four customers with AI, and the policy that decides what AI is allowed to change.",
    brief:
      "The same room, styled for four different buyers, and not one product *pretending to be something it isn't*.",
    body: [
      "Most AI imagery starts with a prompt and hopes for the best. This started with a real photograph of a furniture showroom and one constraint: the room could change for each customer, but the products could never misrepresent what someone would actually receive.",
      "The images are half the work. The other half is a written policy covering which tools are approved for which job, what AI may and may never change, a review gate every image passes before it ships, and native review for anything in Arabic. Global Furnovate is a concept brand, so this is the framework I would put in place for a real one.",
    ],
    role: ["Art direction", "AI image production", "Creative governance"],
    note: "Self-initiated. Concept brand, licensed stock base photograph",
    points: [
      "One real photograph, four customers, room geometry held constant",
      "Every styling decision traced to a customer need",
      "A written policy for what AI may and may never change",
    ],
    credits: "Base photograph: Global Furnovate Showroom",
    poster: "/media/gai/i1.webp",
    still: "/media/gai/base.webp",
    reel: [
      { src: "/media/gai/i1.webp", alt: "Original showroom photograph", caption: "Original photograph  -  before any AI editing" },
    ],
    details: [
      {
        heading: "Four customers",
        lead: "Each persona maps to one of the brand's three divisions, and each styling choice answers a specific need.",
        subsections: [
          {
            heading: "Young family",
            image: "/media/gai/i2.webp",
            body: "Interior Design division. A living room that looks premium but survives real family life.",
            bullets: [
              "Spills and sticky hands: performance fabric on the sofa",
              "Toddlers running around: rounded table, no sharp corners",
              "Toy clutter: a storage basket so toys have a home",
              "Parents still want style: a calm, editorial palette",
            ],
          },
          {
            heading: "Young professional",
            image: "/media/gai/i3.webp",
            body: "Showroom division. A one-bedroom apartment that works as a home office two days a week.",
            bullets: [
              "Works from home: reading lamp, laptop and coffee within reach",
              "Small apartment: few pieces, slim profiles",
              "Entertains friends: one leather accent chair as a talking point",
              "Wants to look put-together: a restrained palette and one strong artwork",
            ],
          },
          {
            heading: "Host family, Gulf villa",
            image: "/media/gai/i4.webp",
            body: "Interior Design division. A space ready for guests during Ramadan, Eid and every week in between.",
            bullets: [
              "Hosts often: generous seating, coffee and dates ready to serve",
              "Values hospitality: a brass tray table as the centrepiece",
              "Luxury without excess: velvet and brass balanced with ivory",
              "Regional identity: calligraphy and geometric pattern kept contemporary, never themed",
            ],
          },
          {
            heading: "Boutique hotel lounge",
            image: "/media/gai/i5.webp",
            body: "Contract division. A buyer with a specification sheet, choosing for 120 rooms and hundreds of guests a day.",
            bullets: [
              "Heavy daily use: commercial-grade fabric and tight seats that hold their shape",
              "Easy to maintain: stone tops, low-pile rug, few loose items",
              "Must look premium: oak, stone and a curated display",
              "Repeatable across the property: symmetry and matching pieces",
            ],
          },
        ],
      },
      {
        heading: "Process",
        lead: "Consistency across a set is the hard problem in AI imagery. The process is built around it.",
        numbered: true,
        bullets: [
          "Start from a real, licensed photograph and keep it untouched as the reference",
          "Write one fixed block of instructions for what must never change, and use it word for word in every prompt",
          "Test one persona before producing the set, and fix the prompt if anything drifts",
          "Generate every persona from the original photograph, never from a previous edit",
          "Compare each result with the original at 100% zoom before approving it",
          "Finish and upscale in Photoshop, and keep a full-resolution master for print",
        ],
      },
      {
        heading: "The rule",
        lead: "Real product, AI context. AI may change where and how a product is shown, never what the customer receives.",
        table: {
          columns: ["AI may change", "AI may never change"],
          rows: [
            ["Lighting, time of day, season", "A product's shape, size or proportions"],
            ["Room setting and background", "Material, fabric, colour or finish of a product for sale"],
            ["Styling props", "Add a product that isn't in the catalogue as if it were for sale"],
            ["Removing clutter, tags and people", "Invent customers, testimonials or reviews"],
            ["Crops, formats and upscaling", "Alter architecture or drawings a client supplied"],
          ],
        },
      },
      {
        heading: "Approved tools",
        lead: "Tools are approved by job, not by preference. Anything customer-facing comes from a production tool, or is finished in one.",
        table: {
          columns: ["Tier", "Tool", "Used for"],
          rows: [
            ["Production", "Adobe Firefly, Photoshop", "Anything customer-facing: web, print, social, product pages"],
            ["Editing", "Google Gemini", "Styling edits on photographs we own or license"],
            ["Exploration", "Midjourney and similar", "Moodboards and early direction. Output never ships"],
          ],
        },
      },
      {
        heading: "Review gate",
        lead: "No image ships until it passes all six checks.",
        bullets: [
          "Geometry: walls, ceiling and floor lines match the original",
          "Product truth: every product for sale matches the catalogue",
          "Artefacts: no melted objects, extra chair legs or ghost price tags",
          "Text: no garbled or fake text, and native review for anything in Arabic",
          "Brand: palette, mood and styling match the division",
          "Source: the base image is owned or licensed for editing",
        ],
      },
    ],
  },


  {
    slug: "dubai-aquarium",
    title: "Dubai Aquarium & Underwater Zoo",
    client: "Emaar Entertainment",
    year: "2016",
    place: "Dubai",
    categories: ["Websites & Digital", "Brand & Identity"],
    tags: ["Web design", "Front-end build", "Art direction", "CMS"],
    featured: false,
    summary:
      "Website and ticket booking experience for one of Dubai Mall's most visited attractions, as part of the in-house UI/UX team.",
    brief:
      "A ticket people buy in a queue, on a phone, with *thirty seconds of patience*.",
       body: [
      "Back in 2016, most visitors were buying on a phone, often already inside Dubai Mall, deciding between a single aquarium ticket and a combo with another Emaar attraction. That audience is not browsing. They are standing somewhere, deciding quickly, and the flow had to survive thirty seconds of patience.",
      "The work started with the operations team rather than with a design brief. They were flagging. Guests arriving with the wrong ticket type, queues at the counter for changes, combo confusion, date errors, whichever it actually was. I designed the concept, the flow and the interface around solving that, then worked alongside the in-house development team through implementation to make sure what shipped still answered the problem we started with.",
      "Conceptualisation, design and HTML/CSS build of the site, developed on Bootstrap and built responsive for a mobile-heavy visitor audience. One of five consumer leisure brands within Emaar Entertainment, each with its own audience inside a single group identity.",
    ],
    role: ["Concept", "UX design", "UI design", "Front-end build"],
    note: "As shipped 2016. The site has been rebuilt since.",
    points: [
      "Booking flow designed for a phone, in a mall, in a hurry",
      "Combo and single-ticket decision made on one screen",
      "One of five Emaar Entertainment brands on a shared identity",
    ],
    link: " https://www.thedubaiaquarium.com/tickets/book-tickets/",
    poster: "/media/da/poster.webp",
    still: "/media/da/still.webp",
    reel: [
      { src: "/media/da/i1.webp", alt: "Ticket date selection" },
      { src: "/media/da/i2.webp", alt: "Visitor and ticket type selector" },
      { src: "/media/da/i3.webp", alt: "Cart and checkout summary" },
    ],
    gallery: [
      { src: "/media/da/wide.webp", alt: "Image", kind: "full" },
    ],
  },

];

/* ------------------------------------------------------------------ */
/* Work index                                                          */
/* ------------------------------------------------------------------ */

export type WorkItem = {
  slug?: string;
  title: string;
  client: string;
  year: string;
  categories: Category[];
  image: string;
  ratio: "portrait" | "landscape" | "square";
};

/**
 * Lighter entries  -  grid presence without a full case study behind them.
 * These still need real images; each one currently points at a placeholder.
 */
const ADDITIONAL: WorkItem[] = [
  {
    title: "Vita Student",
    client: "Select Property",
    year: "2022",
    categories: ["Websites & Digital", "Campaigns"],
    image: "/media/vita.webp",
    ratio: "landscape",
  },
  {
    title: "Reel Cinemas",
    client: "Emaar Entertainment",
    year: "2014",
    categories: ["Websites & Digital", "Campaigns"],
    image: "/media/reel.webp",
    ratio: "square",
  },
  {
    title: "Arabian Business",
    client: "ITP Publishing Group",
    year: "2010",
    categories: ["Websites & Digital"],
    image: "/media/ab.webp",
    ratio: "portrait",
  },
  {
    title: "ITP Awards & Events",
    client: "ITP Publishing Group",
    year: "2010",
    categories: ["Events & Environments", "Campaigns"],
    image: "/media/itp.webp",
    ratio: "landscape",
  },
];

export const WORK: WorkItem[] = [
  ...PROJECTS.map((p, i) => ({
    slug: p.slug,
    title: p.title,
    client: p.client,
    year: p.year,
    categories: p.categories,
    image: p.poster,
    ratio: (i % 3 === 1 ? "landscape" : "portrait") as WorkItem["ratio"],
  })),
  ...ADDITIONAL,
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** Display index, derived from position. Never hand-maintain these. */
export function projectIndex(slug: string): string {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return i < 0 ? "" : String(i + 1).padStart(2, "0");
}

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function nextProject(slug: string) {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  if (i < 0) return PROJECTS[0];
  return PROJECTS[(i + 1) % PROJECTS.length];
}

export function prevProject(slug: string) {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  if (i < 0) return PROJECTS[0];
  return PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
}

export function workByCategory(category: Category | "All") {
  if (category === "All") return WORK;
  return WORK.filter((w) => w.categories.includes(category));
}

export const FEATURED = PROJECTS.filter((p) => p.featured);

/** Hides empty filters so the bar never offers a dead end. */
export const CATEGORY_COUNTS = CATEGORIES.map((c) => ({
  name: c,
  count: WORK.filter((w) => w.categories.includes(c)).length,
})).filter((c) => c.count > 0);
