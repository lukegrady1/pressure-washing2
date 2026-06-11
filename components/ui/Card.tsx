import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Warm card surface. Either paper-200 fill OR paper + line border.
 * Subtle warm shadow, deepening on hover — no lift transforms (DESIGN.md §3.3).
 */
export function Card({
  children,
  className,
  variant = "outline",
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  variant?: "outline" | "fill";
  interactive?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-[10px] [box-shadow:var(--shadow-warm)]",
        variant === "fill"
          ? "bg-paper-200"
          : "bg-paper border border-line",
        interactive &&
          "transition-shadow duration-200 hover:[box-shadow:var(--shadow-warm-hover)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
