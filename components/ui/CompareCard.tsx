"use client";

import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";
import { ArrowsHorizontal } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";

/**
 * Before/After slider with blast-blue circular handle, ink BEFORE chip,
 * go-green AFTER chip, and a town caption (DESIGN.md §6.1 / §6.4).
 * Fixed aspect ratio to guarantee zero CLS.
 */
export function CompareCard({
  before,
  after,
  caption,
  aspect = "16/9",
  className,
  priority = false,
}: {
  before: string;
  after: string;
  caption?: string;
  aspect?: "16/9" | "4/3";
  className?: string;
  priority?: boolean;
}) {
  return (
    <figure className={cn("group", className)}>
      <div
        className="relative overflow-hidden rounded-[10px] border border-line [box-shadow:var(--shadow-warm)]"
        style={{ aspectRatio: aspect }}
      >
        <ReactCompareSlider
          className="size-full"
          handle={<Handle />}
          itemOne={
            <ReactCompareSliderImage
              src={before}
              alt="Before cleaning"
              loading={priority ? "eager" : "lazy"}
            />
          }
          itemTwo={
            <ReactCompareSliderImage
              src={after}
              alt="After cleaning"
              loading={priority ? "eager" : "lazy"}
            />
          }
        />
        <span className="pointer-events-none absolute left-3 top-3 rounded-[6px] bg-ink px-2.5 py-1 font-display text-sm font-bold uppercase tracking-wide text-paper">
          Before
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-[6px] bg-go px-2.5 py-1 font-display text-sm font-bold uppercase tracking-wide text-paper">
          After
        </span>
      </div>
      {caption && (
        <figcaption className="mt-3 font-display text-base font-semibold uppercase tracking-wide text-ink-600">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function Handle() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="h-full w-0.5 bg-blast" />
      <div className="absolute grid size-11 place-items-center rounded-full border-2 border-paper bg-blast text-paper shadow-[0_2px_8px_rgb(0_0_0/0.25)]">
        <ArrowsHorizontal weight="bold" size={22} />
      </div>
    </div>
  );
}
