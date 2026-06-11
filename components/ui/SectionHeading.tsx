import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Eyebrow + H2 + the 4px/56px red brand stripe (DESIGN.md §3.3).
 * `onDark` keeps the stripe red but flips text to paper.
 */
export function SectionHeading({
  eyebrow,
  title,
  onDark = false,
  align = "left",
  as: As = "h2",
  className,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  onDark?: boolean;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        align === "center" ? "flex flex-col items-center text-center" : "",
        className,
      )}
    >
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <As
        className={cn(
          As === "h1"
            ? "text-[clamp(2.75rem,6.5vw,5rem)] leading-[0.98]"
            : "text-[clamp(2rem,4vw,3.25rem)]",
          onDark ? "text-paper" : "text-ink",
        )}
      >
        {title}
      </As>
      <div
        className={cn("brand-stripe mt-5", align === "center" && "mx-auto")}
      />
      {children && <div className="mt-5 max-w-prose">{children}</div>}
    </div>
  );
}
