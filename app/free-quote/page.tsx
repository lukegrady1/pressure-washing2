import type { Metadata } from "next";
import { CheckCircle, Phone } from "@phosphor-icons/react/dist/ssr";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Quote in 60 Seconds | Pro Pressure Washing — Holden, MA",
  description:
    "Get a free, no-obligation pressure washing quote in Holden, MA. We reply by text within the hour. Or call (508) 736-0089.",
  alternates: { canonical: "/free-quote" },
};

const BULLETS = [
  "We reply by text within the hour during business hours.",
  "No-obligation — a real number, no pressure.",
  "Backed by our re-clean guarantee.",
];

export default function FreeQuotePage() {
  return (
    <section className="bg-paper">
      <div className="container-site grid items-start gap-12 py-16 md:py-24 lg:grid-cols-2">
        {/* Left: pitch + reassurance + call block */}
        <div>
          <p className="eyebrow">Free Quote</p>
          <h1 className="mt-3 text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.98]">
            Free quote in <span className="text-red">60 seconds.</span>
          </h1>
          <p className="mt-5 max-w-prose text-ink-600">
            Tell us a little about the job and we&apos;ll text you a real quote —
            fast, friendly, and with no obligation.
          </p>

          <ul className="mt-8 space-y-3">
            {BULLETS.map((b) => (
              <li key={b} className="flex items-start gap-3 text-ink">
                <CheckCircle
                  weight="fill"
                  size={22}
                  className="mt-0.5 shrink-0 text-red"
                />
                {b}
              </li>
            ))}
          </ul>

          <a
            href={SITE.phoneHref}
            className="mt-10 flex items-center gap-4 rounded-[10px] border border-line bg-paper-200 p-5 transition-colors hover:border-red"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-red text-paper">
              <Phone weight="fill" size={22} />
            </span>
            <span>
              <span className="block text-sm font-semibold uppercase tracking-wide text-ink-600">
                Prefer to call?
              </span>
              <span className="block font-display text-2xl font-bold uppercase text-ink">
                {SITE.phoneDisplay}
              </span>
            </span>
          </a>
        </div>

        {/* Right: form */}
        <div className="lg:sticky lg:top-24">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
