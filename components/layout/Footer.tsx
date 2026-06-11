import Link from "next/link";
import { MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import { Wordmark } from "./Wordmark";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { TOWNS } from "@/lib/towns";

export function Footer() {
  // LocalBusiness JSON-LD. aggregateRating is intentionally omitted —
  // add it ONLY when real Google Business Profile data is supplied. (DESIGN.md §5.3)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE.name,
    telephone: SITE.phoneHref.replace("tel:", ""),
    url: SITE.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.city,
      addressRegion: SITE.state,
      addressCountry: "US",
    },
    areaServed: TOWNS.map((t) => `${t.name}, ${SITE.state}`),
  };

  return (
    <footer className="relative mt-auto bg-ink text-paper pb-[76px] lg:pb-0">
      {/* red top stripe, 4px full width */}
      <div className="h-1 w-full bg-red" />
      <div className="container-site grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* 1: wordmark + tagline */}
        <div>
          <Wordmark onDark className="text-2xl" />
          <p className="mt-4 max-w-xs text-paper/70">
            Professional pressure washing for Holden and the Wachusett area.
          </p>
          <p className="mt-4 font-display text-sm font-semibold uppercase tracking-wide text-paper/90">
            Licensed &amp; Insured
          </p>
        </div>

        {/* 2: services */}
        <nav aria-label="Services">
          <h2 className="font-display text-base font-bold uppercase tracking-wide text-paper">
            Services
          </h2>
          <ul className="mt-4 space-y-2">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="text-paper/70 transition-colors hover:text-paper"
                >
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/services"
                className="text-paper/70 transition-colors hover:text-paper"
              >
                All Services
              </Link>
            </li>
          </ul>
        </nav>

        {/* 3: towns */}
        <nav aria-label="Service area">
          <h2 className="font-display text-base font-bold uppercase tracking-wide text-paper">
            Service Area
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
            {TOWNS.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/service-area/${t.slug}`}
                  className="text-paper/70 transition-colors hover:text-paper"
                >
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* 4: NAP */}
        <div>
          <h2 className="font-display text-base font-bold uppercase tracking-wide text-paper">
            Get In Touch
          </h2>
          <address className="mt-4 not-italic text-paper/70">
            <p className="font-semibold text-paper">{SITE.name}</p>
            <p className="mt-1 flex items-center gap-2">
              <MapPin weight="fill" size={16} className="text-red" />
              {SITE.city}, {SITE.state}
            </p>
            <a
              href={SITE.phoneHref}
              className="mt-2 flex items-center gap-2 font-display text-xl font-bold uppercase text-paper transition-colors hover:text-red"
            >
              <Phone weight="fill" size={18} className="text-red" />
              {SITE.phoneDisplay}
            </a>
          </address>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-paper/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {2026} {SITE.name}. All rights reserved.
          </p>
          <p>{SITE.city}, {SITE.state} · Licensed &amp; Insured</p>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </footer>
  );
}
