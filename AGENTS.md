<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Pro Pressure Washing — Project Notes

Multi-page local-trade site for **Pro Pressure Washing** (Holden, MA). Built to
`DESIGN.md`, which is the authoritative brief — read it before changing anything.

## Stack

- **Next.js (App Router)** + **TypeScript** (strict) — Server Components by
  default; `'use client'` only on interactive leaves.
- **Tailwind CSS v4** — design tokens live in `app/globals.css` under `@theme`.
- **Motion** (`motion/react`), isolated in client components.
- **@phosphor-icons/react** — the only icon family, `weight="bold"`. Server
  components import from `@phosphor-icons/react/dist/ssr`.
- **react-compare-slider** for before/after, lazy-hydrated via `LazyCompare`.
- **next/font/google** — Barlow + Barlow Condensed, `display: "swap"`.

## Layout

- `lib/` — data layer: `site.ts` (NAP/brand), `services.ts`, `towns.ts`,
  `results.ts`, `reviews.ts`, `ghl.ts` (webhook helper), `cn.ts`.
- `components/ui|layout|sections` — see `DESIGN.md §4`.
- Service detail pages: one data-driven template at
  `app/services/[slug]/page.tsx` (`generateStaticParams` from `lib/services.ts`).
- Town pages: `app/service-area/[town]/page.tsx` (`generateStaticParams`).
- Placeholder photography is generated SVG in `public/img` via
  `scripts/gen-placeholders.mjs`. Replace with real photos before launch.

## Conversion

- Every page ends with `<CtaBand />`; every primary CTA routes to `/free-quote`.
- The quote form POSTs JSON to `NEXT_PUBLIC_GHL_WEBHOOK_URL` (see `.env.example`);
  optimistic success + phone-number fallback on error.

## Pre-deploy checklist (DESIGN.md §9)

- [ ] `npm run build` passes (type check clean).
- [ ] Replace all placeholder photos in `public/img` with real photography.
- [ ] Replace placeholder reviews in `lib/reviews.ts` with **real** GBP reviews.
      Do not ship fabricated quotes (`DESIGN.md §10`).
- [ ] Set real `ratingValue`/`reviewCount` in `lib/site.ts` (or remove the
      aggregate line) and the Google review URL in `app/reviews/page.tsx`. Add
      `aggregateRating` to the Footer JSON-LD **only** with real GBP data.
- [ ] Set `NEXT_PUBLIC_GHL_WEBHOOK_URL` and confirm a test lead reaches GHL.
- [ ] Update `SITE.url` in `lib/site.ts` to the production domain.
- [ ] Lighthouse mobile ≥ 90 all categories; zero CLS.
- [ ] All internal links resolve; `tel:` links correct on every surface.
- [ ] Provide a static 1200×630 OG image (`public/img/og.svg` is a placeholder).
