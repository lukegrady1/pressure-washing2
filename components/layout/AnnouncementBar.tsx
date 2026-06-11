"use client";

import { useState } from "react";
import { X } from "@phosphor-icons/react";

/** 30px red bar, dismissible, state-only (no storage APIs). DESIGN.md §5.1 */
export function AnnouncementBar() {
  const [show, setShow] = useState(true);
  if (!show) return null;

  return (
    <div className="relative bg-red text-paper">
      <div className="container-site flex min-h-[30px] items-center justify-center py-1">
        <p className="text-center font-sans text-xs font-semibold uppercase tracking-wide">
          Spring slots filling fast — free quotes in under 60 seconds
        </p>
        <button
          type="button"
          onClick={() => setShow(false)}
          aria-label="Dismiss announcement"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-paper/90 hover:text-paper"
        >
          <X weight="bold" size={16} />
        </button>
      </div>
    </div>
  );
}
