"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone } from "@phosphor-icons/react";
import { SITE } from "@/lib/site";

/**
 * Fixed bottom bar on mobile: CALL NOW + FREE QUOTE.
 * Hidden (via IntersectionObserver) whenever a QuoteForm is in the viewport,
 * so it never competes with the form itself. DESIGN.md §5.4
 */
export function MobileStickyBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const targets = document.querySelectorAll("[data-quote-form]");
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const anyVisible = entries.some((e) => e.isIntersecting);
        setHidden(anyVisible);
      },
      { threshold: 0.15 },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  if (hidden) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper [box-shadow:0_-2px_12px_rgb(22_24_29/0.08)] lg:hidden">
      <div className="grid grid-cols-2 gap-3 p-3">
        <a
          href={SITE.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-[6px] border-[1.5px] border-ink py-3 font-display text-base font-bold uppercase tracking-[0.03em] text-ink active:translate-y-px"
        >
          <Phone weight="bold" size={18} className="text-red" />
          Call Now
        </a>
        <Link
          href="/free-quote"
          className="inline-flex items-center justify-center rounded-[6px] bg-red py-3 font-display text-base font-bold uppercase tracking-[0.03em] text-paper active:translate-y-px"
        >
          Free Quote
        </Link>
      </div>
    </div>
  );
}
