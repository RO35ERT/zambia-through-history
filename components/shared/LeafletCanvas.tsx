"use client";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import type { Map as LMap, LayerGroup } from "leaflet";

export interface Pin { id: string; lat: number; lon: number; label: string; color: string; active?: boolean }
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

/**
 * Responsive Leaflet wrapper:
 * - Uses mobile-first CSS heights (.archive-map) across Fold, phone, tablet, and desktop PC
 * - Automatically invalidates map size via ResizeObserver when folding/unfolding or rotating devices
 */
export function LeafletCanvas({ label, center, zoom, pins, line, focus, onSelect, className }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const lib = useRef<typeof import("leaflet") | null>(null);
  const select = useRef(onSelect);
  useEffect(() => { select.current = onSelect; });

  useEffect(() => {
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
  }, []);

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

  return <div ref={el} role="region" aria-label={label} className={`archive-map ${className ?? ""}`} />;
}
