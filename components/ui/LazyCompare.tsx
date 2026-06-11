"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";

/**
 * Lazy-hydrate react-compare-slider below the fold (DESIGN.md §9).
 * A fixed-aspect skeleton holds the layout so there is zero CLS.
 */
const CompareCardImpl = dynamic(
  () => import("./CompareCard").then((m) => m.CompareCard),
  {
    ssr: false,
    loading: () => (
      <div
        className="w-full animate-pulse rounded-[10px] border border-line bg-paper-200"
        style={{ aspectRatio: "16/9" }}
      />
    ),
  },
);

export function LazyCompare(props: ComponentProps<typeof CompareCardImpl>) {
  return <CompareCardImpl {...props} />;
}
