"use client";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Responsive horizontal timeline scroller:
 * - Always starts at scrollLeft = 0 on initial mount so Prehistory & Prehistoric Zambia are 100% in view
 * - Touch swipeable on mobile, Galaxy Fold, and tablets with momentum scrolling
 * - Mouse wheel translates vertical scroll into horizontal scroll on PC
 * - Prev / Next archival controls assist one-handed mobile/Fold & keyboard navigation
 */
export function TimelineScroller({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncBounds = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.scrollLeft = 0;
    syncBounds();

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        el.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("scroll", syncBounds, { passive: true });
    window.addEventListener("resize", syncBounds, { passive: true });
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", syncBounds);
      window.removeEventListener("resize", syncBounds);
    };
  }, [syncBounds]);

  function nudge(dir: -1 | 1) {
    const el = ref.current;
    if (!el) return;
    const step = Math.max(220, Math.round(el.clientWidth * 0.65));
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: prefersReduced ? "auto" : "smooth" });
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      nudge(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      nudge(-1);
    }
  }

  return (
    <div className="zth-h-wrap">
      <div
        ref={ref}
        className="zth-h"
        tabIndex={0}
        role="region"
        aria-label="Zambia historical timeline, swipe or scroll sideways"
        onKeyDown={onKeyDown}
      >
        {children}
      </div>
      <div className="zth-h-bar">
        <span className="catalog-ref text-[10px] sm:text-[11px]">
          Swipe, scroll, or use arrow keys &middot; Prehistory to 2025
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => nudge(-1)}
            disabled={!canPrev}
            aria-label="Scroll timeline earlier"
            className="btn min-h-9 px-2.5 py-1 text-xs"
          >
            &larr; Earlier
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            disabled={!canNext}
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
