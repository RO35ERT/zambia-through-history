"use client";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import type { Map as LMap, LayerGroup } from "leaflet";

export interface Pin {
  id: string;
  lat: number;
  lon: number;
  label: string;
  color: string;
  active?: boolean;
}

interface Props {
  label: string;
  center: [number, number];
  zoom: number;
  pins: Pin[];
  line?: [number, number][];
  focus?: { lat: number; lon: number; zoom: number } | null;
  onSelect?: (id: string) => void;
  className?: string;
}

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

function detectLowBandwidth(): boolean {
  if (typeof navigator === "undefined") return false;
  const conn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  return conn.effectiveType === "slow-2g" || conn.effectiveType === "2g";
}

/**
 * 2G- & Save-Data-aware responsive Leaflet wrapper:
 * - On fast connections (3G/4G/Wi-Fi/PC): mounts automatically when near viewport and reflows on Fold/rotation.
 * - On Slow-2G / 2G / Data-Saver mode: pauses ~250 KB of external OpenStreetMap raster tiles by default,
 *   offering an instant zero-bandwidth interactive pin list + a one-tap "Load interactive map" override.
 */
export function LeafletCanvas({ label, center, zoom, pins, line, focus, onSelect, className }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const lib = useRef<typeof import("leaflet") | null>(null);
  const select = useRef(onSelect);
  useEffect(() => {
    select.current = onSelect;
  });

  const [deferredFor2G, setDeferredFor2G] = useState<boolean>(() => detectLowBandwidth());
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    if (deferredFor2G) return;
    const node = wrapRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setNearViewport(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNearViewport(true);
          io.disconnect();
        }
      },
      { rootMargin: "260px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [deferredFor2G]);

  useEffect(() => {
    if (deferredFor2G || !nearViewport) return;
    let dead = false;
    let ro: ResizeObserver | null = null;

    import("leaflet").then((L) => {
      if (dead || !el.current || map.current) return;
      lib.current = L;
      const m = L.map(el.current, { scrollWheelZoom: false }).setView(center, zoom);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 12,
        attribution: "&copy; OpenStreetMap &middot; Modern borders are not historical boundaries.",
      }).addTo(m);
      layer.current = L.layerGroup().addTo(m);
      map.current = m;
      draw();

      if (typeof ResizeObserver !== "undefined" && el.current) {
        ro = new ResizeObserver(() => {
          m.invalidateSize({ animate: false });
        });
        ro.observe(el.current);
      }
    });

    return () => {
      dead = true;
      ro?.disconnect();
      map.current?.remove();
      map.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deferredFor2G, nearViewport]);

  function draw() {
    const L = lib.current;
    const g = layer.current;
    const m = map.current;
    if (!L || !g || !m) return;
    g.clearLayers();
    if (line && line.length > 1) {
      L.polyline(line, { color: "#7a2e12", weight: 3, dashArray: "8 6" }).addTo(g);
    }
    for (const p of pins) {
      const mk = L.circleMarker([p.lat, p.lon], {
        radius: p.active ? 12 : 8,
        color: "#fffbe8",
        weight: 2,
        fillColor: p.color,
        fillOpacity: 1,
      }).addTo(g);
      mk.bindTooltip(p.label, { permanent: !!p.active, direction: "top" });
      mk.on("click", () => select.current?.(p.id));
    }
    if (focus) m.flyTo([focus.lat, focus.lon], focus.zoom, { duration: 0.75 });
  }
  useEffect(draw);

  if (deferredFor2G) {
    return (
      <div
        ref={wrapRef}
        role="region"
        aria-label={`${label} (low-bandwidth mode)`}
        className={`archive-map flex flex-col justify-between overflow-y-auto p-4 ${className ?? ""}`}
      >
        <div>
          <p className="catalog-ref text-[var(--rust)]">2G / Data-Saver Mode Active</p>
          <p className="mt-1 font-serif text-base font-bold">
            Interactive map tiles paused to save ~250 KB
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--ink-soft)]">
            Select any location below without downloading map tiles, or tap &ldquo;Load interactive map&rdquo; to fetch tiles over your current connection.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5 max-h-40 overflow-y-auto pr-1">
            {pins.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => select.current?.(p.id)}
                className={`btn min-h-8 px-2 py-1 text-[11px] ${p.active ? "btn-solid" : ""}`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-3 border-t border-[var(--rule)] pt-2.5">
          <button
            type="button"
            onClick={() => setDeferredFor2G(false)}
            className="btn btn-solid w-full sm:w-auto"
          >
            Load interactive map (~250 KB)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div ref={wrapRef}>
      <div ref={el} role="region" aria-label={label} className={`archive-map ${className ?? ""}`} />
    </div>
  );
}
