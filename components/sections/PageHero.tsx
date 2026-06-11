import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/** Compact inner-page hero with optional diagonal bottom edge. */
export function PageHero({
  eyebrow,
  title,
  sub,
  diagonal = false,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  diagonal?: boolean;
  children?: ReactNode;
}) {
  return (
    <section
      className={cn(
        "bg-paper-200",
        diagonal && "clip-diagonal-bottom",
      )}
    >
      <div className="container-site py-16 md:py-20">
        <div className="max-w-3xl">
          {eyebrow && (
            <Reveal>
              <p className="eyebrow">{eyebrow}</p>
            </Reveal>
          )}
          <Reveal delay={0.05}>
            <h1 className="mt-3 text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.98]">
              {title}
            </h1>
          </Reveal>
          {sub && (
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-prose text-ink-600">{sub}</p>
            </Reveal>
          )}
          {children && (
            <Reveal delay={0.15}>
              <div className="mt-7">{children}</div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
