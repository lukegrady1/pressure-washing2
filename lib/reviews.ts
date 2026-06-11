/**
 * PLACEHOLDER reviews for layout only.
 * TODO: Replace every entry with real Google Business Profile reviews
 * before launch. Do not ship fabricated quotes in production. (DESIGN.md §10)
 */

export type Review = {
  name: string;
  town: string;
  rating: 5;
  quote: string;
};

export const REVIEWS: Review[] = [
  {
    name: "Mike R.",
    town: "Holden",
    rating: 5,
    quote:
      "Texted a photo in the morning, had a real quote by lunch, and the house was done that week. Siding looks like we repainted it. No upsell games.",
  },
  {
    name: "Sarah T.",
    town: "Rutland",
    rating: 5,
    quote:
      "The black streaks on our roof are completely gone and they were careful with the garden beds. Showed up exactly when they said they would.",
  },
  {
    name: "Dave M.",
    town: "Sterling",
    rating: 5,
    quote:
      "Driveway had oil stains I figured were permanent. Most of them lifted right out. Fair price and they left the place spotless.",
  },
  {
    name: "Jen K.",
    town: "Paxton",
    rating: 5,
    quote:
      "Our composite deck looks brand new and they knew exactly how to clean it without damaging it. Guests this weekend will never know how bad it was.",
  },
  {
    name: "Tom B.",
    town: "West Boylston",
    rating: 5,
    quote:
      "Professional from the quote to the cleanup. Uniformed, insured, and they walked the whole job with me before leaving. Booking them again next year.",
  },
  {
    name: "Linda P.",
    town: "Princeton",
    rating: 5,
    quote:
      "Up here the moss takes over everything. They soft washed the roof and the siding and it looks ten years younger. Highly recommend.",
  },
  {
    name: "Chris D.",
    town: "Boylston",
    rating: 5,
    quote:
      "Honest about what would and wouldn't come off before they started. Everything they promised, they delivered. Patio looks incredible.",
  },
  {
    name: "Amy W.",
    town: "Shrewsbury",
    rating: 5,
    quote:
      "Quick to respond, on time, and the results speak for themselves. The whole front of the house is bright again. Worth every penny.",
  },
  {
    name: "Rob G.",
    town: "Jefferson",
    rating: 5,
    quote:
      "Re-clean guarantee gave me peace of mind but I didn't need it — they nailed it the first time. Friendly crew, great work.",
  },
];
