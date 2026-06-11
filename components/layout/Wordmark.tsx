import Link from "next/link";
import { cn } from "@/lib/cn";

/** "PRO" red + "PRESSURE WASHING" ink, Barlow Condensed 700. */
export function Wordmark({
  className,
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn(
        "font-display text-2xl font-bold uppercase leading-none tracking-tight md:text-[1.6rem]",
        className,
      )}
      aria-label="Pro Pressure Washing — home"
    >
      <span className="text-red">Pro</span>{" "}
      <span className={onDark ? "text-paper" : "text-ink"}>
        Pressure Washing
      </span>
    </Link>
  );
}
