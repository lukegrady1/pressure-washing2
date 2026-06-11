import { MapPin } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/cn";

/**
 * Stylized service-area map: paper-200 panel with concentric red radius
 * rings centered on Holden. Decorative — not a real map. (DESIGN.md §6.1)
 */
export function MapPanel({ className }: { className?: string }) {
  const rings = [60, 110, 160, 210];
  return (
    <div
      className={cn(
        "relative aspect-square w-full overflow-hidden rounded-[10px] border border-line bg-paper-200",
        className,
      )}
      aria-hidden
    >
      <svg viewBox="0 0 480 480" className="absolute inset-0 size-full">
        {/* faint grid */}
        <g stroke="var(--color-line)" strokeWidth="1">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v${i}`} x1={(i + 1) * 48} y1="0" x2={(i + 1) * 48} y2="480" />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={(i + 1) * 48} x2="480" y2={(i + 1) * 48} />
          ))}
        </g>
        {/* radius rings */}
        {rings.map((r, i) => (
          <circle
            key={r}
            cx="240"
            cy="240"
            r={r}
            fill="none"
            stroke="var(--color-red)"
            strokeWidth="2"
            opacity={0.15 + (rings.length - i) * 0.12}
          />
        ))}
        <circle cx="240" cy="240" r="6" fill="var(--color-red)" />
      </svg>
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-[calc(50%+22px)] flex-col items-center">
        <MapPin weight="fill" size={32} className="text-red drop-shadow" />
        <span className="mt-1 rounded-[6px] bg-ink px-2 py-0.5 font-display text-xs font-bold uppercase tracking-wide text-paper">
          Holden
        </span>
      </div>
    </div>
  );
}
