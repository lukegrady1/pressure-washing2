/** Single source of truth for NAP + brand constants (DESIGN.md). */

export const SITE = {
  name: "Pro Pressure Washing",
  city: "Holden",
  state: "MA",
  phoneDisplay: "(508) 736-0089",
  phoneHref: "tel:+15087360089",
  // Used for absolute URLs in metadata / sitemap / JSON-LD.
  url: "https://propressurewashingholden.com",
  email: "hello@propressurewashingholden.com",
  // NOTE: ratings/counts below are placeholders for layout only.
  // Replace with real Google Business Profile data before launch.
  ratingValue: "4.9",
  reviewCount: "87",
} as const;
