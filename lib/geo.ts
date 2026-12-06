// Schematic outlines (lon, lat) for lightweight SVG maps. Not survey-accurate.
export const AFRICA: [number, number][] = [
  [-5.9,35.8],[10.2,37.3],[13,32.9],[19,30.3],[20,32],[25,31.6],[29.9,31.2],[32.3,31.3],[32.6,29.9],
  [34,26],[37,21],[37.4,18.5],[39.5,15.6],[43.1,12.7],[44,10.5],[51.3,11.8],[49,6],[46,2],[42.5,-0.4],
  [39.7,-4],[39.3,-6.8],[40.7,-15],[34.9,-19.8],[35.5,-24],[32.6,-25.9],[31,-29.9],[27.9,-33],[25.6,-34],
  [20,-34.8],[18.4,-34],[17,-29],[14.5,-22.9],[11.8,-17.2],[13.2,-8.8],[12.3,-6],[9.4,0.4],[9.7,4],[6,4.3],
  [3.4,6.4],[-0.2,5.6],[-4,5.3],[-7.5,4.4],[-10.8,6.3],[-13.2,8.5],[-13.7,9.5],[-16.5,11.9],[-17.5,14.7],
  [-16,18],[-17,21],[-13,27.7],[-9.6,30.4],[-7.6,33.6],
];
export const ZAMBIA: [number, number][] = [
  [30.7,-8.2],[31.2,-8.6],[32,-9.2],[33.2,-9.6],[33,-10.5],[33.3,-12],[33.2,-13.5],[32.8,-14],[30.2,-15.6],
  [28.9,-16.5],[27,-17.9],[25.3,-17.8],[24,-17.5],[23,-18],[22,-16.2],[22,-13],[23.9,-13],[24,-11],
  [25.3,-11.2],[26,-11.9],[27,-11.6],[28.4,-12.3],[28.6,-9.5],[28.7,-8.5],
];

export interface View { lonMin: number; lonMax: number; latMin: number; latMax: number; w: number; h: number }
export const AFRICA_VIEW: View = { lonMin: -19, lonMax: 53, latMin: -36, latMax: 38, w: 720, h: 740 };
export const ZAMBIA_VIEW: View = { lonMin: 21, lonMax: 34, latMin: -19, latMax: -7.5, w: 650, h: 575 };

export const project = (v: View, lon: number, lat: number): [number, number] => [
  ((lon - v.lonMin) / (v.lonMax - v.lonMin)) * v.w,
  ((v.latMax - lat) / (v.latMax - v.latMin)) * v.h,
];
export const toPath = (v: View, pts: [number, number][]) =>
  pts.map((p, i) => `${i ? "L" : "M"}${project(v, p[0], p[1]).map((n) => n.toFixed(1)).join(" ")}`).join("") + "Z";
/** Zoom view centred on a point (used for the final "settlement" step). */
export const zoomView = (v: View, lon: number, lat: number, half: number): View => {
  const latHalf = (half * (v.latMax - v.latMin)) / (v.lonMax - v.lonMin);
  return { ...v, lonMin: lon - half, lonMax: lon + half, latMin: lat - latHalf, latMax: lat + latHalf };
};
