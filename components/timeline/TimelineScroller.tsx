"use client";
import { useEffect, useRef } from "react";

/**
 * Responsive horizontal timeline scroller:
 * - Always starts at scrollLeft = 0 on initial mount so Prehistory & Prehistoric Zambia are 100% in view
 * - Touch swipeable on mobile, Galaxy Fold, and tablets with momentum scrolling
 * - Mouse wheel translates vertical scroll into horizontal scroll on PC
 * - Prev / Next archival controls assist one-handed mobile/Fold & keyboard navigation
 */
export function TimelineScroller({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.scrollLeft = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        el.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  function nudge(dir: -1 | 1) {
    const el = ref.current;
    if (!el) return;
    const step = Math.max(220, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  return (
    <div className="zth-h-wrap">
      <div
        ref={ref}
        className="zth-h"
        tabIndex={0}
        role="region"
        aria-label="Zambia historical timeline, swipe or scroll sideways"
      >
        {children}
      </div>
      <div className="zth-h-bar">
        <span className="catalog-ref text-[10px] sm:text-[11px]">
          Swipe or scroll sideways &middot; Prehistory to 2025
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Scroll timeline earlier"
            className="btn min-h-9 px-2.5 py-1 text-xs"
          >
            &larr; Earlier
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Scroll timeline later"
            className="btn btn-solid min-h-9 px-2.5 py-1 text-xs"
          >
            Later &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
