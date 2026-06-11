/** Before/After gallery data. Images are placeholders in /public/img. */

export type Category = "house" | "driveway" | "deck" | "roof";

export type ResultPair = {
  id: string;
  category: Category;
  /** Filter label shown in pills. */
  categoryLabel: string;
  caption: string;
  before: string;
  after: string;
};

export const RESULTS: ResultPair[] = [
  {
    id: "house-1",
    category: "house",
    categoryLabel: "House",
    caption: "House Wash — Holden, MA",
    before: "/img/ba-house-1-before.svg",
    after: "/img/ba-house-1-after.svg",
  },
  {
    id: "driveway-2",
    category: "driveway",
    categoryLabel: "Driveway",
    caption: "Driveway — Rutland, MA",
    before: "/img/ba-driveway-2-before.svg",
    after: "/img/ba-driveway-2-after.svg",
  },
  {
    id: "deck-3",
    category: "deck",
    categoryLabel: "Deck",
    caption: "Deck — Sterling, MA",
    before: "/img/ba-deck-3-before.svg",
    after: "/img/ba-deck-3-after.svg",
  },
  {
    id: "roof-4",
    category: "roof",
    categoryLabel: "Roof",
    caption: "Roof — Princeton, MA",
    before: "/img/ba-roof-4-before.svg",
    after: "/img/ba-roof-4-after.svg",
  },
  {
    id: "house-5",
    category: "house",
    categoryLabel: "House",
    caption: "House Wash — Paxton, MA",
    before: "/img/ba-house-5-before.svg",
    after: "/img/ba-house-5-after.svg",
  },
  {
    id: "driveway-6",
    category: "driveway",
    categoryLabel: "Driveway",
    caption: "Walkway — West Boylston, MA",
    before: "/img/ba-driveway-6-before.svg",
    after: "/img/ba-driveway-6-after.svg",
  },
  {
    id: "deck-7",
    category: "deck",
    categoryLabel: "Deck",
    caption: "Patio — Boylston, MA",
    before: "/img/ba-deck-7-before.svg",
    after: "/img/ba-deck-7-after.svg",
  },
  {
    id: "roof-8",
    category: "roof",
    categoryLabel: "Roof",
    caption: "Roof — Shrewsbury, MA",
    before: "/img/ba-roof-8-before.svg",
    after: "/img/ba-roof-8-after.svg",
  },
];

/** A single featured pair, reused on the home page and service details. */
export function featuredFor(category: Category): ResultPair {
  return RESULTS.find((r) => r.category === category) ?? RESULTS[0];
}
