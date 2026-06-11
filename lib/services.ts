/** Service data — drives the services hub, 4 detail pages, and nav dropdown. */

export type FaqItem = { q: string; a: string };
export type ProcessStep = { title: string; body: string };

export type Service = {
  slug: string;
  /** Phosphor icon name (resolved in components). */
  icon: "HouseLine" | "RoadHorizon" | "Tree" | "Lightning";
  title: string;
  /** One-line benefit used on cards. */
  benefit: string;
  /** Hero H1 with the keyword to render in red. */
  h1: string;
  h1Red: string;
  /** Two-sentence description for the services hub cards. */
  blurb: string;
  /** Used as the hero subhead on the detail page. */
  intro: string;
  /** "What's included" — 6 items. */
  included: string[];
  process: ProcessStep[];
  faqs: FaqItem[];
  metaTitle: string;
  metaDescription: string;
  /** Placeholder photo path (see /public/img). */
  image: string;
};

export const SERVICES: Service[] = [
  {
    slug: "house-washing",
    icon: "HouseLine",
    title: "House Washing",
    benefit: "Soft wash that kills mold and mildew without harming siding",
    h1: "SOFT WASH THAT MAKES SIDING LOOK NEW",
    h1Red: "NEW",
    blurb:
      "A low-pressure soft wash safely strips mold, mildew, and green algae from vinyl, wood, and composite siding. Your home looks freshly painted — no streaks, no damage.",
    intro:
      "Gentle, professional soft washing for siding across Holden and the Wachusett area. We kill the organic growth at the root so it stays gone longer — no high pressure near your home.",
    included: [
      "Full siding soft wash, all sides of the home",
      "Eaves, soffits, and fascia",
      "Gutter exteriors brightened",
      "Window exteriors rinsed clean",
      "Plants and landscaping pre-wet and protected",
      "Mold and mildew treated at the root, not just rinsed",
    ],
    process: [
      {
        title: "Protect & pre-wet",
        body: "We soak surrounding plants and shrubs so cleaning solution never touches living roots.",
      },
      {
        title: "Soft wash & dwell",
        body: "A biodegradable mix is applied at low pressure and given time to kill mold and algae completely.",
      },
      {
        title: "Rinse & inspect",
        body: "Everything is rinsed clean and walked with you before we pack up.",
      },
    ],
    faqs: [
      {
        q: "Will pressure washing damage my vinyl or wood siding?",
        a: "No. We use a low-pressure soft wash, not a high-pressure blast, so siding, seals, and paint stay intact while the mold and mildew come off.",
      },
      {
        q: "Is the cleaning solution safe for my plants and pets?",
        a: "Yes. We pre-wet and rinse all landscaping, and the products break down quickly. Pets are fine once surfaces have dried.",
      },
      {
        q: "How long does a house washing take?",
        a: "Most single-family homes in Holden are done in two to four hours, start to finish.",
      },
      {
        q: "How often should I wash my siding?",
        a: "Once a year keeps mildew from building up in our New England climate. Shaded north-facing walls may want a touch-up sooner.",
      },
    ],
    metaTitle: "House Washing in Holden, MA | Pro Pressure Washing",
    metaDescription:
      "Professional soft wash house washing in Holden, MA. Safely removes mold, mildew, and algae from siding. Free 60-second quote — call (508) 736-0089.",
    image: "/img/service-house.svg",
  },
  {
    slug: "driveway-and-concrete",
    icon: "RoadHorizon",
    title: "Driveway & Concrete",
    benefit: "Oil stains and years of grime gone in one visit",
    h1: "DRIVEWAYS AND CONCRETE THAT LOOK POURED YESTERDAY",
    h1Red: "POURED YESTERDAY",
    blurb:
      "Surface cleaning lifts oil, rust, dirt, and tire marks out of concrete, pavers, and walkways. One visit takes years off your driveway.",
    intro:
      "Flat-surface cleaning for driveways, walkways, patios, and pool decks. We pull out embedded grime and oil so the concrete reads bright and even — no zebra striping.",
    included: [
      "Driveway surface cleaned edge to edge",
      "Walkways and front steps",
      "Oil and rust spot treatment",
      "Tire-mark and grime removal",
      "Even, stripe-free finish with a surface cleaner",
      "Final rinse of adjacent grass and beds",
    ],
    process: [
      {
        title: "Pre-treat stains",
        body: "Oil, rust, and organic stains get a targeted treatment before the main clean.",
      },
      {
        title: "Surface clean",
        body: "A rotary surface cleaner delivers an even, stripe-free result across the whole slab.",
      },
      {
        title: "Detail & rinse",
        body: "Edges and cracks are detailed by hand, then the whole area is rinsed down.",
      },
    ],
    faqs: [
      {
        q: "Can you get oil stains out of my driveway?",
        a: "Most oil and rust staining lifts dramatically with our pre-treatment. Very old, deeply soaked stains may lighten rather than vanish — we'll tell you straight before we start.",
      },
      {
        q: "Will pressure washing damage concrete or pavers?",
        a: "No. We use a surface cleaner that spreads pressure evenly, so you get a clean slab without etching or gouging.",
      },
      {
        q: "Do you re-sand paver joints afterward?",
        a: "We can replace polymeric sand on paver driveways as an add-on — just ask when we quote.",
      },
    ],
    metaTitle: "Driveway & Concrete Cleaning in Holden, MA | Pro Pressure Washing",
    metaDescription:
      "Driveway and concrete pressure washing in Holden, MA. Remove oil, rust, and grime in one visit. Free 60-second quote — call (508) 736-0089.",
    image: "/img/service-driveway.svg",
  },
  {
    slug: "deck-and-patio",
    icon: "Tree",
    title: "Deck & Patio",
    benefit: "Guest-ready outdoor spaces before the weekend",
    h1: "DECKS AND PATIOS READY FOR THE WEEKEND",
    h1Red: "THE WEEKEND",
    blurb:
      "We clean wood, composite, and stone the right way — enough to lift the grime, gentle enough to protect the finish. Your outdoor space is guest-ready fast.",
    intro:
      "Careful cleaning for wood, composite, and stone decks and patios. We match the pressure to the material so you get a bright, even surface without fuzzing the wood.",
    included: [
      "Deck boards, railings, and stairs",
      "Composite and PVC decking soft cleaned",
      "Stone, brick, and paver patios",
      "Pergolas and outdoor structures",
      "Mildew and algae treated, not just rinsed",
      "Gentle approach tuned to the material",
    ],
    process: [
      {
        title: "Assess the surface",
        body: "We identify the material and dial in the right pressure and cleaner for it.",
      },
      {
        title: "Clean evenly",
        body: "Boards and stone are cleaned in even passes so there's no blotching or streaking.",
      },
      {
        title: "Rinse & ready",
        body: "Everything is rinsed and ready to refurnish — bring the patio set back out.",
      },
    ],
    faqs: [
      {
        q: "Can you clean a composite (Trex-style) deck?",
        a: "Yes. Composite gets a low-pressure soft clean that lifts the grime without scarring the surface.",
      },
      {
        q: "Will washing my wood deck raise the grain?",
        a: "We use the right pressure for wood to avoid fuzzing. If you're planning to re-stain, a clean deck is the perfect starting point.",
      },
      {
        q: "Can you clean before a stain or seal job?",
        a: "Absolutely — a proper wash and dry is exactly what a deck needs before sealing. Let us know your timeline.",
      },
    ],
    metaTitle: "Deck & Patio Cleaning in Holden, MA | Pro Pressure Washing",
    metaDescription:
      "Deck and patio cleaning in Holden, MA for wood, composite, and stone. Guest-ready fast. Free 60-second quote — call (508) 736-0089.",
    image: "/img/service-deck.svg",
  },
  {
    slug: "roof-cleaning",
    icon: "Lightning",
    title: "Roof Cleaning",
    benefit: "Kill black streaks and add years to your shingles",
    h1: "KILL THE BLACK STREAKS, SAVE YOUR SHINGLES",
    h1Red: "BLACK STREAKS",
    blurb:
      "Those black streaks are algae eating your shingles. Our low-pressure soft wash kills it at the source and restores the roof — no shingle-stripping pressure.",
    intro:
      "Soft-wash roof cleaning that removes the black algae streaks (Gloeocapsa magma) safely. No high pressure ever touches your shingles — just the right treatment, applied right.",
    included: [
      "Full roof soft wash, no high pressure",
      "Black algae streaks treated at the source",
      "Moss and lichen treatment",
      "Gutters and downspouts checked",
      "Landscaping protected and rinsed",
      "Manufacturer- and ARMA-aligned soft wash method",
    ],
    process: [
      {
        title: "Protect below",
        body: "Plants, beds, and downspout outlets are protected and pre-wet before we start.",
      },
      {
        title: "Apply & dwell",
        body: "A soft-wash treatment is applied at low pressure and left to kill the algae and moss.",
      },
      {
        title: "Rinse & verify",
        body: "We rinse, then verify the streaks are gone and your landscaping is clean.",
      },
    ],
    faqs: [
      {
        q: "Will pressure washing damage my roof shingles?",
        a: "We never high-pressure a roof. Soft washing uses low pressure and the right treatment, which is the method asphalt-shingle manufacturers recommend.",
      },
      {
        q: "What are the black streaks on my roof?",
        a: "That's Gloeocapsa magma — a roof algae that feeds on shingle limestone filler. Left alone it shortens shingle life, so removing it protects your roof.",
      },
      {
        q: "How long until the streaks disappear?",
        a: "Most streaking is gone right away; any remaining shadow continues to fade over the following weeks as the treatment finishes its work.",
      },
    ],
    metaTitle: "Roof Cleaning in Holden, MA | Pro Pressure Washing",
    metaDescription:
      "Soft-wash roof cleaning in Holden, MA. Safely removes black algae streaks and moss, extends shingle life. Free quote — call (508) 736-0089.",
    image: "/img/service-roof.svg",
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
