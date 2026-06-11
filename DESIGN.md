# DESIGN.md — Pro Pressure Washing (Multi-Page Site)

**Client:** Pro Pressure Washing — Holden, MA
**Phone:** (508) 736-0089
**Primary conversion goal:** Quote form submission (GHL webhook) or tap-to-call
**Design read:** Multi-page local-trade site for Wachusett-area homeowners, with a bright, bold, "American workhorse" language — light warm background, ink-dark type, fire-engine red as the brand color. Confident and energetic without being dark or heavy. Variance 7 / Motion 5 / Density 4.

---

## 1. Design Concept

**"The red truck in the driveway."** Red + white + ink is classic American trade branding — fire engines, tool chests, work trucks. It signals urgency, energy, and blue-collar trust. The site is bright and airy (warm off-white, lots of breathing room) with red deployed with discipline: CTAs, accents, and one bold brand moment per page. Ink-dark charcoal does the heavy lifting for text and contrast sections, so red never has to fight for attention.

This is distinct from both prior directions: not the soft navy/water-blue premium look, not the dark industrial look. Think bold signage, clean truck wrap, crisp uniform.

---

## 2. Tech Stack (authoritative — do not substitute)

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js (App Router)** | Server Components by default; `'use client'` only on interactive leaves |
| Language | **TypeScript** | Strict mode on |
| Styling | **Tailwind CSS v4** | Tokens via `@theme` in `app/globals.css`; use `@tailwindcss/postcss` — never the old `tailwindcss` postcss plugin |
| Animation | **Motion** (`import { motion } from "motion/react"`) | Formerly Framer Motion; isolate in client leaf components |
| Icons | **@phosphor-icons/react** | One family only, `weight="bold"` default; never hand-roll SVG icons or mix in Lucide |
| Fonts | **next/font/google** | `display: "swap"`; never `<link>` Google Fonts |
| Images | **next/image** | AVIF/WebP, `priority` on each page's hero |
| Before/After | **react-compare-slider** | Hydrate below the fold |
| Forms → CRM | **GoHighLevel inbound webhook** | `NEXT_PUBLIC_GHL_WEBHOOK_URL` env var; POST JSON; optimistic success UI + phone-number fallback on error |
| Deploy | **Netlify or Vercel** | Per standard pipeline; static-first |
| QA | CLAUDE.md pre-deploy checklist | Lighthouse mobile 90+, zero CLS, all links resolve |

**Install:** `npm i motion @phosphor-icons/react react-compare-slider` (verify `package.json` before importing anything).

---

## 3. Design Tokens

Define in `app/globals.css` under `@theme`.

### 3.1 Colors

| Token | Value | Usage |
|---|---|---|
| `--color-paper` | `#FAF8F4` | Page background — warm off-white, never pure `#FFF` |
| `--color-paper-200` | `#F1EDE5` | Alternating section bands, card backgrounds |
| `--color-ink` | `#16181D` | Headlines, primary text, dark contrast sections (footer, stat band) |
| `--color-ink-600` | `#4A4E57` | Body text on paper |
| `--color-red` | `#D8261E` | THE brand color. CTAs, eyebrows, accents, star ratings, active states |
| `--color-red-700` | `#B01C15` | Red hover/pressed state |
| `--color-red-50` | `#FCEAE9` | Soft red tint — badge backgrounds, icon chips, form focus ring base |
| `--color-blast` | `#1779C4` | Water-blue. ONLY for the before/after slider handle and tiny water-spray graphic accents. Never buttons, never links |
| `--color-go` | `#1E8E3E` | Used once per page max: "after" labels and success states |
| `--color-line` | `#E3DED3` | Borders, dividers, card outlines |

**Rules:**
- Red is for action and emphasis — buttons, links, eyebrows, the brand stripe motif. It is never a large background fill except the pre-footer CTA band (§6.9) and the announcement bar.
- "Before" labels use ink, "after" labels use go-green — red is reserved for the brand, not for "dirty."
- Text on paper is ink/ink-600 only. Text on red or ink backgrounds is paper. Every pairing ≥ 4.5:1.

### 3.2 Typography

- **Display:** `Barlow Condensed` (weights 600, 700) — headlines, stats, buttons. Condensed bold uppercase = truck-wrap energy.
- **Body/UI:** `Barlow` (400, 500, 600) — body, nav, forms. Same superfamily, so the site feels unified.

| Style | Spec |
|---|---|
| H1 | Barlow Condensed 700, uppercase, `clamp(2.75rem, 6.5vw, 5rem)`, ink, line-height 0.98; one key word in red |
| H2 | Barlow Condensed 700, uppercase, `clamp(2rem, 4vw, 3.25rem)`, ink |
| H3 / card titles | Barlow Condensed 600, uppercase, 1.375rem, ink |
| Eyebrow | Barlow 600, uppercase, 0.8125rem, tracking `0.14em`, red |
| Body | Barlow 400, 1.0625rem, ink-600, line-height 1.7, `max-w-prose` |
| Buttons | Barlow Condensed 700, uppercase, 1rem, tracking `0.03em` |
| Stat numerals | Barlow Condensed 700, `clamp(3rem, 6vw, 4.5rem)`, red |

### 3.3 Spacing, radius, borders, motifs

- Section padding `py-20 md:py-28`; container `max-w-[1280px] mx-auto px-5 md:px-8`.
- Radius: `6px` buttons/inputs, `10px` cards/images. Floating mobile call button is the only pill.
- Cards: paper-200 background OR paper + `1px solid var(--color-line)`; shadows are subtle and warm (`0 2px 12px rgb(22 24 29 / 0.06)`), hover deepens to `0 6px 24px rgb(22 24 29 / 0.10)` — no lift transforms.
- **Brand stripe motif:** a 4px red horizontal rule, 56px wide, left-aligned under every H2 (component: `SectionHeading`). On dark/ink sections the stripe stays red.
- **Diagonal cut motif:** the hero image edge and the pre-footer CTA band use a 4° diagonal clip (`clip-path: polygon(...)`) — echoes a pressure-washer spray line. Use exactly twice per page max.

---

## 4. Site Architecture (multi-page)

```
app/
├── layout.tsx                  # fonts, Header, Footer, MobileStickyBar, JSON-LD org schema
├── page.tsx                    # Home
├── services/
│   ├── page.tsx                # Services hub
│   ├── house-washing/page.tsx
│   ├── driveway-and-concrete/page.tsx
│   ├── deck-and-patio/page.tsx
│   └── roof-cleaning/page.tsx
├── results/page.tsx            # Before & After gallery
├── reviews/page.tsx
├── service-area/
│   ├── page.tsx                # Hub: map + town grid
│   └── [town]/page.tsx         # Programmatic SEO town pages (generateStaticParams)
├── about/page.tsx
├── free-quote/page.tsx         # Dedicated conversion page (the form lives here)
├── sitemap.ts
└── robots.ts

components/
├── ui/        Button.tsx (variants: red | outline-ink | ghost), SectionHeading.tsx,
│              Card.tsx, Accordion.tsx, CompareCard.tsx, StarRow.tsx
├── sections/  Hero.tsx, StatBand.tsx, ServicesGrid.tsx, ResultsPreview.tsx,
│              HowItWorks.tsx, ReviewsPreview.tsx, ServiceAreaPreview.tsx,
│              FaqSection.tsx, CtaBand.tsx, QuoteForm.tsx
└── layout/    Header.tsx, Footer.tsx, MobileStickyBar.tsx, AnnouncementBar.tsx

lib/
├── towns.ts        # town data: name, slug, blurb, neighboring towns
├── services.ts     # service data: title, slug, icon, benefit, FAQ items, process steps
└── ghl.ts          # webhook POST helper with error handling
```

**Navigation (Header):** Services (dropdown: 4 services + "All Services"), Results, Reviews, Service Area, About — then phone number + red **GET MY FREE QUOTE** button → `/free-quote`.

**Conversion rule:** every page ends with the `CtaBand` (§6.9), and every page's primary CTA routes to `/free-quote`. Tap-to-call is always one tap away via header + mobile sticky bar.

---

## 5. Global Components

### 5.1 AnnouncementBar
30px, red background, paper text, Barlow 600 uppercase 0.75rem centered: `SPRING SLOTS FILLING FAST — FREE QUOTES IN UNDER 60 SECONDS`. Dismissible (Phosphor `X`), state-only (no storage APIs).

### 5.2 Header (sticky)
Paper at 95% + `backdrop-blur-sm`, bottom border `--color-line`. Left: wordmark — "PRO" in red, "PRESSURE WASHING" in ink, Barlow Condensed 700. Nav links: Barlow 600 ink-600 → ink on hover with a 2px red underline animating in (Motion `layoutId`). Services dropdown: paper panel, line border, warm shadow, 5 links with Phosphor icons in red. Right: `(508) 736-0089` with `Phone` icon + red button. Mobile: hamburger (`List`) → full-screen paper overlay, oversized Barlow Condensed links, phone pinned bottom.

### 5.3 Footer (ink background)
Paper text on ink. 4 columns → stacked mobile: (1) wordmark + tagline + "Licensed & Insured" line, (2) Services links, (3) Towns links, (4) NAP block: `Pro Pressure Washing · Holden, MA · (508) 736-0089` (`tel:+15087360089`). Red top-border stripe, 4px, full width. LocalBusiness JSON-LD: `name`, `telephone`, `address` (Holden, MA), `areaServed` (town list), `url`, `aggregateRating` ONLY if real GBP data is supplied.

### 5.4 MobileStickyBar
`lg:hidden`, fixed bottom, paper with top line border + warm shadow. Two equal buttons: **CALL NOW** (outline-ink with red `Phone` icon, `tel:` link) and **FREE QUOTE** (red fill → `/free-quote`). Footer gets `pb-[76px]` on mobile. Hide via IntersectionObserver when a QuoteForm is in viewport.

### 5.5 Buttons
- `red`: red bg, paper text, hover red-700. Active: translate-y 1px.
- `outline-ink`: transparent, 1.5px ink border, ink text; hover ink bg/paper text.
- `ghost`: ink-600 text + red `ArrowRight`, icon translates 4px right on hover.
- Focus-visible: 2px red ring offset 2px, all interactive elements.

---

## 6. Page Specs

### 6.1 Home (`/`)

**Hero** — `min-h-[88dvh]` (NOT `h-screen`), split layout, NOT centered. Left 55%: eyebrow `HOLDEN, MA — LICENSED & INSURED`; H1 `YOUR HOME, LOOKING BRAND NEW BY DINNERTIME.` ("BRAND NEW" in red); subhead (ink-600, ≤52ch): `Professional pressure washing for driveways, siding, decks, and roofs across Holden and the Wachusett area. Free quote in 60 seconds.`; CTA row: red **GET MY FREE QUOTE** + outline **SEE THE RESULTS** (→ `/results`); trust strip: red stars `4.9 Google rating` · `Fully insured` · `Re-clean guarantee`, separated by red dot glyphs. Right 45%: full-bleed photo (bright daytime, technician washing siding of a white New England colonial, spray catching sunlight) with the 4° diagonal clip on its left edge and a thin red stripe along the clip line. Mobile: image stacks above text, diagonal on bottom edge.

**StatBand** — ink background band (the page's dark *moment*, not a dark page): 3-up grid, red numerals, paper labels: `300+ HOMES & DRIVEWAYS CLEANED` · `4.9★ AVERAGE GOOGLE RATING` · `1-DAY MOST JOBS, START TO FINISH`. Count-up on scroll via Motion `useMotionValue` (never per-frame useState).

**ServicesGrid** — paper-200 band. Eyebrow `WHAT WE CLEAN`, H2 `PICK YOUR PROBLEM.` 4 cards (`grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5`): photo top (4:3), red icon chip (red-50 circle, red Phosphor icon 24px), H3 title, one-line benefit, ghost link `SEE DETAILS`. Cards link to service detail pages.

| Service | Icon | Benefit line |
|---|---|---|
| House Washing | `HouseLine` | Soft wash that kills mold and mildew without harming siding |
| Driveway & Concrete | `RoadHorizon` | Oil stains and years of grime gone in one visit |
| Deck & Patio | `Tree` | Guest-ready outdoor spaces before the weekend |
| Roof Cleaning | `Lightning` | Kill black streaks and add years to your shingles |

**ResultsPreview** — paper. Eyebrow `THE PROOF`, H2 `SEE THE DIFFERENCE.` One featured `react-compare-slider` (16:9, blast-blue circular handle with `ArrowsHorizontal`, 2px blast divider; `BEFORE` chip in ink, `AFTER` chip in go-green) + caption `Driveway — Holden, MA`. Below: outline button **VIEW ALL BEFORE & AFTERS** → `/results`.

**HowItWorks** — paper-200. H2 `QUOTE TO CLEAN IN THREE STEPS.` 3 steps, oversized ghost numerals (`01 02 03`, Barlow Condensed, line-color): (1) **TEXT US A PHOTO** — real quote within the hour, no site-visit games; (2) **WE SHOW UP ON TIME** — uniformed, insured, most jobs done same day; (3) **LOVE IT OR IT'S FREE** — we re-clean at no charge. Dashed line connector on desktop.

**ReviewsPreview** — paper. H2 `HOLDEN HOMEOWNERS, UNFILTERED.` 3 cards: red `Star weight="fill"` rows, quote in ink, attribution ink-600 (`Mike R. — Holden` / `Sarah T. — Rutland` / `Dave M. — Sterling`). `{/* TODO: replace with real GBP reviews */}` — never ship fabricated quotes. Ghost link → `/reviews`.

**ServiceAreaPreview** — split: left text + 2-column town link list (red `MapPin` per town); right stylized SVG map panel — paper-200 with red radius rings centered on Holden. Link → `/service-area`.

**FaqSection** — 5-item accordion (pricing, siding/plant safety, duration, "do I need to be home", insurance). Triggers Barlow 600 ink with red `Plus` rotating 45° (Motion). Line dividers, no card chrome. Real `aria-expanded`/`aria-controls`.

**CtaBand** (§6.9) closes the page.

### 6.2 Services hub (`/services`)
Compact page hero (paper-200, diagonal bottom edge): eyebrow `SERVICES`, H1 `EVERYTHING WE CLEAN.`, one-line sub. Then 4 large horizontal cards (image left 40% / content right): H3, 2-sentence description, 3 checkmark bullets (`CheckCircle` red), ghost link → detail page. Alternate image side each row. CtaBand.

### 6.3 Service detail (×4)
Shared template, data-driven from `lib/services.ts`:
1. Hero: breadcrumb (`Services / House Washing`), H1 with one red word, subhead, red CTA + phone link, right-side photo with diagonal clip.
2. "What's included" — 6 checkmark items, 2-column.
3. Process — 3 condensed steps specific to the service.
4. One before/after slider for that service.
5. Service-specific FAQ (3–4 items from `services.ts`).
6. Cross-links: "Also worth doing while we're there" — 2 small cards linking sibling services.
7. CtaBand.

Metadata per page: `House Washing in Holden, MA | Pro Pressure Washing` pattern, unique descriptions.

### 6.4 Results (`/results`)
Compact hero: H1 `DIRT DOESN'T STAND A CHANCE.` Filter pills (All / House / Driveway / Deck / Roof — red active state, state-only filtering, client component). Grid of `CompareCard`s (2-up desktop, 1-up mobile), each with town caption. Minimum 6 pairs; identical dimensions per pair. CtaBand.

### 6.5 Reviews (`/reviews`)
Compact hero: H1 `THE NEIGHBORS TALK.` + aggregate line (`4.9★ across 87 Google reviews` — real numbers only). Masonry-ish 2–3 column review card grid (8–12 reviews from GBP). "Review us on Google" outline button with real GBP link. CtaBand.

### 6.6 Service area hub (`/service-area`)
Hero: H1 `HOLDEN AND EVERYTHING AROUND IT.` Large SVG map panel + town card grid: Holden, Rutland, Paxton, Sterling, Princeton, West Boylston, Boylston, Jefferson, Worcester, Shrewsbury — each card links to its town page. Line: `Don't see your town? Text (508) 736-0089 — we probably cover you.` CtaBand.

### 6.7 Town pages (`/service-area/[town]`)
`generateStaticParams` from `lib/towns.ts` (same pattern as the GBL build). Template: H1 `PRESSURE WASHING IN {TOWN}, MA`, town-specific intro blurb (2–3 unique sentences per town from `towns.ts` — no doorway-page boilerplate), services grid (reuse), one before/after, 3 reviews, neighboring-town links, CtaBand. Unique title/description per town. All town pages in `sitemap.ts`.

### 6.8 About (`/about`)
Hero: H1 `THE CREW BEHIND THE CLEAN.`, owner/crew photo (diagonal clip). Story section (2–3 short paragraphs — local, Holden-rooted, why the business exists). "Why homeowners pick us" — 4 icon items (insured, on time, re-clean guarantee, local). Equipment/standards strip. CtaBand.

### 6.9 CtaBand (every page) + Free Quote page (`/free-quote`)

**CtaBand:** full-width red background, 4° diagonal top edge, paper text. H2 `GET YOUR FREE QUOTE BEFORE THE SCHEDULE FILLS UP.` + sub `Quotes are free and take 60 seconds. Spring slots go fast.` Buttons: paper-filled button with red text **GET MY FREE QUOTE** (→ `/free-quote`) + ghost-on-red phone link `(508) 736-0089`. This band is the ONE large red surface per page.

**Free Quote page:** minimal distractions — header + form + trust signals only, no footer nav clutter (footer still renders). Left: H1 `FREE QUOTE IN 60 SECONDS.`, 3 reassurance bullets (reply-by-text within the hour; no-obligation; re-clean guarantee), large tap-to-call block. Right: form card (paper, line border, warm shadow):
- Fields (exactly 4): Name → Phone → Address → Service (select: 4 services + "Not Sure").
- Labels above inputs (never placeholder-as-label); inputs paper bg, line border, red border + red-50 ring on focus.
- Submit: full-width red **SEND MY FREE QUOTE →**.
- Below: `We reply by text within the hour during business hours.` (ink-600, 0.8125rem).
- POST JSON to `NEXT_PUBLIC_GHL_WEBHOOK_URL` via `lib/ghl.ts`; optimistic success swap → go-green `CheckCircle` + `Got it — expect a text from (508) 736-0089 shortly.`; on failure, inline error + phone fallback.

---

## 7. Motion Spec

- Scroll reveals: `whileInView`, `once: true`, y 20px → 0 + fade, 0.45s easeOut, 0.07s stagger within groups. Nothing loops.
- Nav underline + filter pills: `layoutId` shared layout animation.
- Stat count-up: `useMotionValue` + `animate` on in-view.
- Accordion chevron/plus rotation: 0.2s.
- `prefers-reduced-motion`: opacity-only fallbacks everywhere, no transforms, no count-up.
- Budget: nothing exceeds 0.5s; the site should feel quick and crisp, not floaty.

---

## 8. SEO & Metadata

- Home title: `Pressure Washing Holden MA | Pro Pressure Washing — Free Quotes`. Description ~150 chars with Holden + phone.
- One `<h1>` per page. Semantic landmarks (`header/main/section/footer`).
- `sitemap.ts` includes all static routes + all town pages; `robots.ts` allows all.
- OpenGraph image: ink background, red wordmark, before/after photo strip (1200×630, static file).
- Internal linking: service pages ↔ town pages ↔ results, footers carry town links site-wide.

---

## 9. Performance & QA Targets

- Lighthouse mobile ≥ 90 all categories. LCP = each page's hero image (`priority`, AVIF).
- Zero CLS: next/font with size-adjust; fixed aspect ratios on all images and sliders.
- `react-compare-slider` lazy-hydrated below the fold (`next/dynamic`, ssr false on gallery grid).
- Run the standard CLAUDE.md pre-deploy checklist: all internal links resolve, form posts to GHL sandbox successfully, `tel:` links correct on every surface, 404 page styled.

---

## 10. What NOT to do

- No dark page backgrounds — ink appears only as the StatBand, footer, and text.
- No red large fills except the CtaBand and AnnouncementBar. No red body text.
- No blue buttons; blast-blue is slider-hardware only.
- No gradients anywhere. The diagonal clip motif is the only "graphic trick," used max twice per page.
- No centered hero, no glassmorphism, no Inter+slate defaults, no emoji — Phosphor glyphs only.
- No `h-screen` (use `min-h-[88dvh]`/`min-h-[100dvh]`), no flexbox percentage math — CSS Grid.
- No fabricated reviews, ratings, or stats in production — all proof placeholders are flagged `TODO` and must be replaced with real GBP data before launch.