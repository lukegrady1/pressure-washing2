/** Town data — drives the service-area hub and programmatic town pages. */

export type Town = {
  slug: string;
  name: string;
  /** 2–3 unique sentences. No doorway-page boilerplate. */
  blurb: string;
  /** Neighboring town slugs for internal linking. */
  neighbors: string[];
};

export const TOWNS: Town[] = [
  {
    slug: "holden",
    name: "Holden",
    blurb:
      "Holden is home base — we live and work here, so we know what a Wachusett winter does to siding and what spring pollen does to a driveway. From the neighborhoods off Main Street to the homes up around Eagle Lake, we keep Holden looking sharp. Most Holden jobs are scheduled within the week.",
    neighbors: ["rutland", "paxton", "jefferson", "west-boylston"],
  },
  {
    slug: "rutland",
    name: "Rutland",
    blurb:
      "Rutland's higher elevation and tree cover mean north-facing roofs and shaded siding pick up algae fast. We soft wash homes across Rutland — from the center of town out toward the reservoir — without the high pressure that damages older siding.",
    neighbors: ["holden", "paxton", "princeton"],
  },
  {
    slug: "paxton",
    name: "Paxton",
    blurb:
      "Paxton's wooded lots look great until the mildew creeps up the north wall. We handle house washing, roof soft washing, and driveway cleaning throughout Paxton, protecting the landscaping that makes these properties special.",
    neighbors: ["holden", "rutland", "worcester"],
  },
  {
    slug: "sterling",
    name: "Sterling",
    blurb:
      "From the orchards to the newer subdivisions, Sterling homes take a beating from sun, sap, and seasonal grime. We clean siding, decks, and concrete across Sterling and get most jobs done in a single visit.",
    neighbors: ["west-boylston", "princeton", "boylston"],
  },
  {
    slug: "princeton",
    name: "Princeton",
    blurb:
      "Up near Wachusett Mountain, Princeton roofs and siding see heavy moss and algae from the shade and elevation. Our soft-wash approach clears it safely and buys your shingles years back. We cover all of Princeton.",
    neighbors: ["sterling", "rutland", "holden"],
  },
  {
    slug: "west-boylston",
    name: "West Boylston",
    blurb:
      "Along the Wachusett Reservoir, West Boylston homes deal with damp air that feeds mildew on siding and decks. We soft wash houses and brighten driveways throughout West Boylston, with care taken near the watershed.",
    neighbors: ["holden", "boylston", "sterling"],
  },
  {
    slug: "boylston",
    name: "Boylston",
    blurb:
      "Boylston's mix of historic homes and newer builds all benefit from a careful wash. We match our method to the material — gentle on older clapboard, thorough on modern vinyl — across all of Boylston.",
    neighbors: ["west-boylston", "shrewsbury", "sterling"],
  },
  {
    slug: "jefferson",
    name: "Jefferson",
    blurb:
      "Jefferson sits right in our backyard as part of Holden, and we're there constantly. Siding soft washes, roof treatments, and driveway cleanings around Jefferson are usually booked within days.",
    neighbors: ["holden", "west-boylston", "sterling"],
  },
  {
    slug: "worcester",
    name: "Worcester",
    blurb:
      "We serve the northern and western Worcester neighborhoods closest to Holden, from triple-deckers to single-family homes. Whether it's a concrete walkway or a full house wash, we bring the same care city-side.",
    neighbors: ["paxton", "holden", "shrewsbury"],
  },
  {
    slug: "shrewsbury",
    name: "Shrewsbury",
    blurb:
      "Shrewsbury's established neighborhoods and larger homes are a great fit for our soft-wash work. We clean siding, roofs, decks, and concrete throughout Shrewsbury and keep the schedule tight.",
    neighbors: ["boylston", "worcester", "west-boylston"],
  },
];

export function getTown(slug: string): Town | undefined {
  return TOWNS.find((t) => t.slug === slug);
}
