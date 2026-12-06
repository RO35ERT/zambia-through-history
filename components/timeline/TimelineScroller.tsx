"use client";
import { useEffect, useRef } from "react";

/** Horizontal scroller without a visible scrollbar. Mouse wheel scrolls sideways; arrow keys work when focused. */
export function TimelineScroller({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { el.scrollLeft += e.deltaY; e.preventDefault(); }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);
  return <div ref={ref} className="zth-h" tabIndex={0} role="region" aria-label="Timeline, scrolls sideways">{children}</div>;
}
