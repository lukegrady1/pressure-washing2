import { Star } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/cn";

/** Row of red filled stars. */
export function StarRow({
  count = 5,
  size = 18,
  className,
  label,
}: {
  count?: number;
  size?: number;
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={cn("inline-flex items-center gap-0.5", className)}
      role="img"
      aria-label={label ?? `${count} out of 5 stars`}
    >
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          weight="fill"
          className="text-red"
          style={{ width: size, height: size }}
          aria-hidden
        />
      ))}
    </div>
  );
}
