"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LAND_PATH, project } from "@/lib/map";
import { PLACES, type PlaceId, type Tour } from "@/lib/tours";
import { DISTRICTS, PLACE_DISTRICT } from "@/lib/districts";

/** Visible window of the generated map (the full canvas is 760 x 860). */
const VB = { x: 40, y: 30, w: 680, h: 810 };

type Pt = [number, number];
type Geo = { slug: string; d: string; total: number; at: number[]; pts: Pt[]; marks: Pt[] };
type Phase = { kind: "dwell" | "move"; i: number; t0: number; t1: number };
type Sample = { L: number; reached: number; active: number; done: boolean };

const SVG_NS = "http://www.w3.org/2000/svg";

/** Smooth curve through every stop, plus the length along it at which each stop sits. */
function buildGeo(tour: Tour): Geo {
  const pts = tour.stops.map((s) => project(PLACES[s.id].lon, PLACES[s.id].lat));
  const limit = (v: Pt, max: number): Pt => {
    const m = Math.hypot(v[0], v[1]);
    return m > max && m > 0 ? [(v[0] / m) * max, (v[1] / m) * max] : v;
  };
  const segs: string[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const reach = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) * 0.42;
    const h1 = limit([(p2[0] - p0[0]) / 6, (p2[1] - p0[1]) / 6], reach);
    const h2 = limit([(p3[0] - p1[0]) / 6, (p3[1] - p1[1]) / 6], reach);
    segs.push(
      `C${(p1[0] + h1[0]).toFixed(1)},${(p1[1] + h1[1]).toFixed(1)} ${(p2[0] - h2[0]).toFixed(1)},${(p2[1] - h2[1]).toFixed(1)} ${p2[0]},${p2[1]}`,
    );
  }
  const head = `M${pts[0][0]},${pts[0][1]}`;
  const d = head + segs.join("");

  const el = document.createElementNS(SVG_NS, "path");
  el.setAttribute("d", d);
  const total = el.getTotalLength();
  const at = [0];
  for (let i = 1; i < pts.length - 1; i++) {
    el.setAttribute("d", head + segs.slice(0, i).join(""));
    at.push(el.getTotalLength());
  }
  if (pts.length > 1) at.push(total);

  // A stop visited twice (Colombo) gets its second marker nudged aside so both stay readable.
  const marks = pts.map((p, i) => {
    const repeat = pts.slice(0, i).filter((q) => q[0] === p[0] && q[1] === p[1]).length;
    return [p[0] + repeat * 15, p[1] + repeat * 9] as Pt;
  });
  return { slug: tour.slug, d, total, at, pts, marks };
}

function buildTimeline(geo: Geo) {
  const n = geo.pts.length;
  const raw: { kind: "dwell" | "move"; i: number; dur: number }[] = [{ kind: "dwell", i: 0, dur: 1.0 }];
  for (let i = 1; i < n; i++) {
    raw.push({ kind: "move", i, dur: 0.6 + (geo.at[i] - geo.at[i - 1]) / 220 });
    raw.push({ kind: "dwell", i, dur: i === n - 1 ? 1.4 : 0.85 });
  }
  const sum = raw.reduce((a, p) => a + p.dur, 0);
  const k = Math.min(1, 18 / sum); // never longer than about 18 seconds
  let t = 0;
  const phases: Phase[] = raw.map((p) => {
    const t0 = t;
    t += p.dur * k;
    return { kind: p.kind, i: p.i, t0, t1: t };
  });
  return { phases, total: t };
}

function sample(geo: Geo, tl: { phases: Phase[]; total: number }, e: number): Sample {
  const n = geo.pts.length;
  if (e < 0) return { L: 0, reached: 0, active: -1, done: false };
  if (e >= tl.total) return { L: geo.total, reached: n, active: n - 1, done: true };
  for (const ph of tl.phases) {
    if (e >= ph.t1) continue;
    if (ph.kind === "dwell") return { L: geo.at[ph.i], reached: ph.i + 1, active: ph.i, done: false };
    const u = (e - ph.t0) / (ph.t1 - ph.t0);
    const eased = 0.5 - 0.5 * Math.cos(Math.PI * u);
    const a = geo.at[ph.i - 1];
    return { L: a + (geo.at[ph.i] - a) * eased, reached: ph.i, active: -1, done: false };
  }
  return { L: geo.total, reached: n, active: n - 1, done: true };
}


/** Pale road network drawn on the land, like a tourist map. */
const ROADS: PlaceId[][] = [
  ["negombo", "colombo", "bentota", "galle", "mirissa", "tangalle", "yala"],
  ["colombo", "kandy", "dambulla", "anuradhapura", "jaffna"],
  ["kandy", "nuwaraeliya", "ella", "yala"],
  ["ella", "udawalawe", "tangalle"],
  ["dambulla", "polonnaruwa", "trincomalee"],
  ["anuradhapura", "trincomalee"],
  ["colombo", "udawalawe"],
];
/** Little palms along the coast and hills in the middle (lon, lat). */
const PALMS: [number, number][] = [
  [79.86, 8.0], [79.9, 7.55], [80.05, 6.55], [80.55, 5.97], [81.2, 8.35], [81.72, 7.45], [81.6, 6.7], [80.0, 9.4], [81.15, 7.95],
];
const MOUNTS: [number, number][] = [
  [80.78, 7.12], [80.62, 6.88], [80.88, 6.82], [80.45, 7.1], [81.0, 7.05], [80.7, 7.42],
];

/** Rounded polyline through the given points. */
function smooth(pts: Pt[]): string {
  if (pts.length < 3) return `M${pts.map((q) => q.join(",")).join("L")}`;
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += `Q${pts[i][0]},${pts[i][1]} ${mx.toFixed(1)},${my.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  return d + `L${last[0]},${last[1]}`;
}
const ROAD_D = ROADS.map((r) => smooth(r.map((id) => project(PLACES[id].lon, PLACES[id].lat)))).join("");

/** District capitals marked and named on the map, like a tourist map (label goes left or right of the dot). */
const TOWNS: { id: string; name: string; lon: number; lat: number; side: "l" | "r" }[] = [
  { id: "jaffna", name: "Jaffna", lon: 80.0255, lat: 9.6615, side: "l" },
  { id: "kilinochchi", name: "Kilinochchi", lon: 80.3984, lat: 9.3803, side: "r" },
  { id: "mannar", name: "Mannar", lon: 79.9042, lat: 8.981, side: "l" },
  { id: "mullaitivu", name: "Mullaitivu", lon: 80.8142, lat: 9.2671, side: "r" },
  { id: "vavuniya", name: "Vavuniya", lon: 80.4975, lat: 8.7514, side: "r" },
  { id: "puttalam", name: "Puttalam", lon: 79.8283, lat: 8.0362, side: "l" },
  { id: "anuradhapura", name: "Anuradhapura", lon: 80.4037, lat: 8.3114, side: "l" },
  { id: "trincomalee", name: "Trincomalee", lon: 81.2152, lat: 8.5874, side: "r" },
  { id: "polonnaruwa", name: "Polonnaruwa", lon: 81.0188, lat: 7.9403, side: "r" },
  { id: "kurunegala", name: "Kurunegala", lon: 80.3647, lat: 7.4863, side: "l" },
  { id: "matale", name: "Matale", lon: 80.6234, lat: 7.4675, side: "r" },
  { id: "kandy", name: "Kandy", lon: 80.6337, lat: 7.2906, side: "r" },
  { id: "batticaloa", name: "Batticaloa", lon: 81.7, lat: 7.7167, side: "r" },
  { id: "ampara", name: "Ampara", lon: 81.6747, lat: 7.2975, side: "r" },
  { id: "gampaha", name: "Gampaha", lon: 79.9942, lat: 7.0873, side: "l" },
  { id: "colombo", name: "Colombo", lon: 79.8612, lat: 6.9271, side: "l" },
  { id: "kegalle", name: "Kegalle", lon: 80.3464, lat: 7.2513, side: "l" },
  { id: "nuwaraeliya", name: "Nuwara Eliya", lon: 80.7891, lat: 6.9497, side: "l" },
  { id: "badulla", name: "Badulla", lon: 81.055, lat: 6.9934, side: "r" },
  { id: "monaragala", name: "Monaragala", lon: 81.35, lat: 6.8714, side: "r" },
  { id: "kalutara", name: "Kalutara", lon: 79.9607, lat: 6.5854, side: "l" },
  { id: "ratnapura", name: "Ratnapura", lon: 80.4037, lat: 6.7056, side: "l" },
  { id: "galle", name: "Galle", lon: 80.217, lat: 6.0535, side: "l" },
  { id: "matara", name: "Matara", lon: 80.555, lat: 5.9549, side: "r" },
  { id: "hambantota", name: "Hambantota", lon: 81.1212, lat: 6.1241, side: "r" },
].map((t) => ({ ...t, side: t.side as "l" | "r" }));
const DISTRICT_NAME = Object.fromEntries(DISTRICTS.map((d) => [d.id, d.name]));

/** Artwork for destinations (files in /public/destinations). */
const ICONS: Partial<Record<PlaceId, string>> = {
  dambulla: "dambulla", yala: "yala", weligama: "weligama", galle: "galle", ahungalla: "ahungalla",
  habarana: "habarana", minneriya: "habarana", kalpitiya: "kalpitiya", tangalle: "tangalle",
  polonnaruwa: "polonnaruwa", sigiriya: "sigiriya", trincomalee: "trincomalee", jaffna: "jaffna",
  anuradhapura: "anuradhapura", wilpattu: "wilpattu", mirissa: "mirissa", haputale: "haputale",
  nallathanniya: "nallathanniya", kitulgala: "kitulgala", colombo: "colombo", bentota: "bentota",
  hortonplains: "hortonplains", sinharaja: "sinharaja", udawalawe: "udawalawe", ella: "ella", nuwaraeliya: "nuwaraeliya",
  kandy: "kandy", pinnawala: "pinnawala", negombo: "negombo", airport: "airport", bathalegala: "bathalegala",
};

type Callout = { left: number; top: number; w: number; h: number; s: number; px: number; py: number; name: string; icon?: string; compact: boolean; hidden: boolean };

/**
 * Where each destination's icon + name sits around its stop (it shows only while the plane is there).
 * Icons keep off the markers, town names and the map edge, and prefer to sit outward from the middle of the island.
 */
function layoutCallouts(tour: Tour, pts: Pt[], size: { w: number; h: number }): Callout[] {
  const sx = size.w / VB.w;
  const sy = size.h / VB.h;
  const P = pts.map((q) => [(q[0] - VB.x) * sx, (q[1] - VB.y) * sy] as Pt);
  const mid = project(80.7, 7.8);
  const C: Pt = [(mid[0] - VB.x) * sx, (mid[1] - VB.y) * sy];
  const compact = size.w < 420; // phones: icon + small name tag only
  const S = compact ? 46 : 72;
  const placed: { l: number; t: number; r: number; b: number }[] = [];
  // plain town names on the map (the ones not hidden under a stop), to keep icons off them
  const labels = TOWNS.flatMap((t) => {
    const q = project(t.lon, t.lat);
    const x = (q[0] - VB.x) * sx;
    const y = (q[1] - VB.y) * sy;
    if (P.some((m) => Math.hypot(m[0] - x, m[1] - y) < 22)) return [];
    const len = t.name.length * 6.2;
    return [t.side === "r" ? { l: x + 4, t: y - 8, r: x + 10 + len, b: y + 8 } : { l: x - 10 - len, t: y - 8, r: x - 4, b: y + 8 }];
  });
  const inside = (pt: Pt, l: number, t: number, r: number, b: number, pad: number) =>
    pt[0] > l - pad && pt[0] < r + pad && pt[1] > t - pad && pt[1] < b + pad;

  return tour.stops.map((st, i) => {
    const place = PLACES[st.id];
    const icon = ICONS[st.id];
    const s = icon ? S : 0;
    if (compact && !icon) {
      // no artwork for this stop: the numbered marker and the list below name it
      return { left: 0, top: 0, w: 0, h: 0, s: 0, px: P[i][0], py: P[i][1], name: place.name, compact, hidden: true };
    }
    const w = compact ? Math.max(s, place.name.length * 5.3 + 14) : Math.max(s, place.name.length * 6.4 + 42); // name tag (desktop: incl. the stop-number badge)
    const h = s + (compact ? 17 : 22);
    const base = Math.max(w, h) / 2 + 18;
    const out: Pt = [P[i][0] - C[0], P[i][1] - C[1]];
    const om = Math.hypot(out[0], out[1]) || 1;
    let best = { score: Infinity, l: 0, t: 0 };
    for (const D of [base, base + 30, base + 62, base + 98]) {
      for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        const dx = Math.cos(a);
        const dy = Math.sin(a);
        const l = P[i][0] + dx * D - w / 2;
        const t = P[i][1] + dy * D - h / 2;
        const r = l + w;
        const b = t + h;
        let score = (D - base) * 0.5 - ((dx * out[0] + dy * out[1]) / om) * 10;
        score += (Math.max(0, 2 - l) + Math.max(0, r - size.w + 2) + Math.max(0, 2 - t) + Math.max(0, b - size.h + 22)) * 60; // stay inside the map; the caption overlaps the bottom edge
        if (inside(P[i], l, t, r, b, 14)) score += 1000;
        P.forEach((q, j) => {
          if (j !== i && inside(q, l, t, r, b, 14)) score += 400;
        });
        for (const o of placed) {
          const ox = Math.min(r + 4, o.r) - Math.max(l - 4, o.l);
          const oy = Math.min(b + 4, o.b) - Math.max(t - 4, o.t);
          if (ox > 0 && oy > 0) score += (ox * oy) / 40 + 600;
        }
        for (const o of labels) {
          const ox = Math.min(r, o.r) - Math.max(l, o.l);
          const oy = Math.min(b, o.b) - Math.max(t, o.t);
          if (ox > 0 && oy > 0) score += (ox * oy) / 30 + 40;
        }
        if (score < best.score) best = { score, l, t };
      }
    }
    return { left: best.l, top: best.t, w, h, s, px: P[i][0], py: P[i][1], name: place.name, icon, compact, hidden: false };
  });
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export default function TourMap({
  tour,
  play,
  paused,
  onDone,
}: {
  tour: Tour;
  /** Starts the animation (used so it begins when the section scrolls into view). */
  play: boolean;
  paused: boolean;
  onDone: () => void;
}) {
  const uid = useId().replace(/:/g, "");
  const wrapRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [view, setView] = useState({ slug: "", reached: 0, active: -1, done: false });
  const [size, setSize] = useState({ w: 520, h: 620 });

  const playRef = useRef(play);
  const pausedRef = useRef(paused);
  const doneRef = useRef(onDone);
  useEffect(() => {
    playRef.current = play;
    pausedRef.current = paused;
    doneRef.current = onDone;
  });

  // Rebuild the route whenever the package changes.
  useEffect(() => {
    setGeo(buildGeo(tour));
    setView({ slug: tour.slug, reached: 0, active: -1, done: false });
  }, [tour]);

  useEffect(() => {
    tour.stops.forEach((st) => {
      const f = ICONS[st.id];
      if (f) new Image().src = `/destinations/${f}.webp`;
    });
  }, [tour]);

  // Keep icon placement in sync with the rendered map size.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    setSize({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);

  // The journey itself: draws the route, flies the plane, and reports each stop it reaches.
  useEffect(() => {
    if (!geo || !routeRef.current) return;
    const route = routeRef.current;
    const tl = buildTimeline(geo);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let e = -0.7;
    let last = performance.now();
    let raf = 0;
    let key = "";
    let finished = false;

    const apply = (s: Sample) => {
      const off = String(geo.total - s.L);
      route.style.strokeDashoffset = off;
      if (glowRef.current) glowRef.current.style.strokeDashoffset = off;
      if (planeRef.current) {
        const p = route.getPointAtLength(s.L);
        const a = route.getPointAtLength(Math.max(0, s.L - 2));
        const b = route.getPointAtLength(Math.min(geo.total, s.L + 2));
        const deg = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
        planeRef.current.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${deg})`);
      }
      const k = `${s.reached}|${s.active}|${s.done}`;
      if (k !== key) {
        key = k;
        setView({ slug: geo.slug, reached: s.reached, active: s.active, done: s.done });
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (playRef.current && !pausedRef.current) e += dt;
      const s = reduce ? sample(geo, tl, tl.total) : sample(geo, tl, e);
      apply(s);
      if (s.done) {
        if (!finished) {
          finished = true;
          doneRef.current();
        }
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [geo]);

  // Route and progress belong to one package; ignore anything left over from the previous card.
  const g = geo && geo.slug === tour.slug ? geo : null;
  const v = view.slug === tour.slug ? view : { reached: 0, active: -1, done: false };
  const n = tour.stops.length;
  const shown = v.active >= 0 ? v.active : v.reached > 0 ? v.reached - 1 : -1;
  const moving = v.active < 0 && v.reached > 0 && !v.done;
  const stop = shown >= 0 ? tour.stops[shown] : null;
  const place = stop ? PLACES[stop.id] : null;

  const callouts = g ? layoutCallouts(tour, g.pts, size) : [];

  const reachedDistricts = new Set(tour.stops.slice(0, v.reached).map((st) => PLACE_DISTRICT[st.id]));
  const activeDistrict = v.active >= 0 ? PLACE_DISTRICT[tour.stops[v.active].id] : null;
  const hl = project(80.75, 7.0);
  const kn = project(80.75, 7.45);
  const dry = project(81.1, 8.4);
  const [route0] = g ? [g.pts[0]] : [[0, 0]];

  return (
    <div>
      <div ref={wrapRef} className="relative mx-auto w-full max-w-[700px]" style={{ aspectRatio: `${VB.w} / ${VB.h}` }}>
        <svg
          viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
          className="absolute inset-0 h-full w-full overflow-visible"
          role="img"
          aria-label={`Route map for ${tour.name}`}
        >
          <defs>
            <linearGradient id={`${uid}land`} x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0" stopColor="#d8edbd" />
              <stop offset="0.5" stopColor="#bfe19c" />
              <stop offset="1" stopColor="#aedb8c" />
            </linearGradient>
            <linearGradient id={`${uid}route`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffb457" />
              <stop offset="1" stopColor="#f26a00" />
            </linearGradient>
            <radialGradient id={`${uid}hl`} cx={hl[0]} cy={hl[1]} r="130" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#6fb55a" stopOpacity="0.6" />
              <stop offset="1" stopColor="#6fb55a" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${uid}kn`} cx={kn[0]} cy={kn[1]} r="70" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#5aa84c" stopOpacity="0.45" />
              <stop offset="1" stopColor="#5aa84c" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${uid}dry`} cx={dry[0]} cy={dry[1]} r="150" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#f3f6c8" stopOpacity="0.8" />
              <stop offset="1" stopColor="#f3f6c8" stopOpacity="0" />
            </radialGradient>
            <clipPath id={`${uid}clip`}>
              <path d={LAND_PATH} />
            </clipPath>
            {/* soft mottling so the land looks like painted terrain */}
            <filter id={`${uid}terrain`} x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="3" seed="7" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.16  0 0 0 0 0.38  0 0 0 0 0.12  0 0 0 1.1 -0.32" />
            </filter>
            {(
              [
                ["L", 18],
                ["M", 8],
                ["S", 2.5],
              ] as const
            ).map(([k, sd]) => (
              <filter key={k} id={`${uid}b${k}`} filterUnits="userSpaceOnUse" x={VB.x - 80} y={VB.y - 80} width={VB.w + 160} height={VB.h + 160}>
                <feGaussianBlur stdDeviation={sd} />
              </filter>
            ))}
            <filter id={`${uid}shadow`} filterUnits="userSpaceOnUse" x={VB.x - 40} y={VB.y - 40} width={VB.w + 80} height={VB.h + 80}>
              <feGaussianBlur stdDeviation="3" />
            </filter>
            <g id={`${uid}palm`}>
              <path d="M0 0 Q2 -9 1 -17" fill="none" stroke="#8a6a3a" strokeWidth="2.2" strokeLinecap="round" />
              <g fill="none" stroke="#2c7a34" strokeWidth="2.6" strokeLinecap="round">
                <path d="M1 -17 q-9 -2 -12 6" />
                <path d="M1 -17 q-5 -9 -12 -6" />
                <path d="M1 -17 q5 -9 12 -5" />
                <path d="M1 -17 q9 -2 12 6" />
                <path d="M1 -17 q0 -7 0 -10" />
              </g>
            </g>
            <g id={`${uid}mount`}>
              <path d="M-10 0 L-1 -14 L10 0 Z" fill="#6e9a45" />
              <path d="M-1 -14 L10 0 L2 0 Z" fill="#46742f" />
              <path d="M-5 0 L4 -9 L13 0 Z" fill="#7aa84e" opacity="0.9" />
            </g>
          </defs>

          {/* a small blue shade of sea around the coast */}
          <path d={LAND_PATH} fill="none" stroke="#8fd0f2" strokeWidth="96" strokeOpacity="0.55" strokeLinejoin="round" filter={`url(#${uid}bL)`} />
          <path d={LAND_PATH} fill="none" stroke="#52b6ea" strokeWidth="38" strokeOpacity="0.68" strokeLinejoin="round" filter={`url(#${uid}bM)`} />
          <path d={LAND_PATH} fill="none" stroke="#2b92d6" strokeWidth="12" strokeOpacity="0.55" strokeLinejoin="round" filter={`url(#${uid}bS)`} />

          {/* land: sand shore, green country, shaded hills */}
          <path d={LAND_PATH} fill="#3b6b2a" opacity="0.35" transform="translate(2.5 4)" filter={`url(#${uid}shadow)`} />
          <path d={LAND_PATH} fill={`url(#${uid}land)`} stroke="#ecdca8" strokeWidth="7" strokeLinejoin="round" />
          <g clipPath={`url(#${uid}clip)`}>
            <rect x={VB.x} y={VB.y} width={VB.w} height={VB.h} fill={`url(#${uid}dry)`} />
            <rect x={VB.x} y={VB.y} width={VB.w} height={VB.h} fill={`url(#${uid}hl)`} />
            <rect x={VB.x} y={VB.y} width={VB.w} height={VB.h} fill={`url(#${uid}kn)`} />
            <rect x={VB.x} y={VB.y} width={VB.w} height={VB.h} filter={`url(#${uid}terrain)`} opacity="0.28" />
            {DISTRICTS.map((dd, i) => {
              const lit = reachedDistricts.has(dd.id);
              return (
                <path
                  key={dd.id}
                  d={dd.d}
                  fill={lit ? "#f7941d" : "#2f6b2a"}
                  fillOpacity={dd.id === activeDistrict ? 0.34 : lit ? 0.2 : [0, 0.05, 0.1][i % 3]}
                  style={{ transition: "fill-opacity 600ms ease, fill 600ms ease" }}
                />
              );
            })}
            {DISTRICTS.map((dd) => (
              <path key={dd.id} d={dd.d} fill="none" stroke="#4f8d45" strokeOpacity="0.8" strokeWidth="1.3" strokeLinejoin="round" />
            ))}
            <path d={ROAD_D} fill="none" stroke="#ffffff" strokeOpacity="0.95" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            {MOUNTS.map(([lo, la], i) => {
              const [x, y] = project(lo, la);
              return <use key={i} href={`#${uid}mount`} transform={`translate(${x} ${y}) scale(1.7)`} />;
            })}
          </g>
          {PALMS.map(([lo, la], i) => {
            const [x, y] = project(lo, la);
            return <use key={i} href={`#${uid}palm`} transform={`translate(${x} ${y}) scale(0.9)`} />;
          })}
          <g fontSize="10.5" fontWeight="700" style={{ pointerEvents: "none" }}>
            {TOWNS.map((t) => {
              const [x, y] = project(t.lon, t.lat);
              const lit = reachedDistricts.has(t.id);
              // push the name clear of a numbered route marker sitting on this town
              const at = g ? g.marks.findIndex((m) => Math.hypot(m[0] - x, m[1] - y) < 20) : -1;
              if (at >= 0 && at === v.active) return null; // its icon and name are shown instead while the plane is here
              const covered = at >= 0;
              const gap = covered ? 19 : 7;
              return (
                <g key={t.id}>
                  <circle cx={x} cy={y} r="2.6" fill="#0a2352" fillOpacity="0.85" stroke="#ffffff" strokeWidth="1.2" />
                  <text
                    x={x + (t.side === "r" ? gap : -gap)}
                    y={y + 3.5}
                    textAnchor={t.side === "r" ? "start" : "end"}
                    fill={lit ? "#8a4a00" : "#12335c"}
                    stroke="#ffffff"
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                    paintOrder="stroke"
                    opacity={lit ? 1 : 0.82}
                  >
                    {t.name}
                  </text>
                </g>
              );
            })}
          </g>
          <path d={LAND_PATH} fill="none" stroke="#9a8650" strokeOpacity="0.55" strokeWidth="1" strokeLinejoin="round" />

          {g && (
            <g key={tour.slug}>
              {/* the planned route, faint */}
              <path d={g.d} fill="none" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="2.2" strokeDasharray="2 8" strokeLinecap="round" />
              {/* white edge under the travelled route so it stands out on green */}
              <path
                ref={glowRef}
                d={g.d}
                fill="none"
                stroke="#ffffff"
                strokeWidth="8.5"
                strokeLinecap="round"
                strokeOpacity="0.92"
                style={{ strokeDasharray: g.total, strokeDashoffset: g.total }}
              />
              <path
                ref={routeRef}
                d={g.d}
                fill="none"
                stroke={`url(#${uid}route)`}
                strokeWidth="4.4"
                strokeLinecap="round"
                style={{ strokeDasharray: g.total, strokeDashoffset: g.total }}
              />

              {/* stops */}
              {g.marks.map((m, i) => {
                const reached = i < v.reached;
                const active = i === v.active;
                return (
                  <g key={i} transform={`translate(${m[0]} ${m[1]})`}>
                    {active && (
                      <motion.circle
                        r={12}
                        fill="none"
                        stroke="#f26a00"
                        strokeWidth={2.2}
                        initial={{ r: 12, opacity: 0.9 }}
                        animate={{ r: 30, opacity: 0 }}
                        transition={{ duration: 1.3, repeat: Infinity, ease: "easeOut" }}
                      />
                    )}
                    <motion.circle
                      initial={false}
                      animate={{ r: reached ? 11.5 : 5, fill: reached ? "#f7941d" : "#ffffff" }}
                      transition={{ type: "spring", stiffness: 320, damping: 18 }}
                      stroke={reached ? "#ffffff" : "#0a2352"}
                      strokeOpacity={reached ? 1 : 0.6}
                      strokeWidth={reached ? 2.4 : 1.5}
                    />
                    {reached && (
                      <text textAnchor="middle" dy="0.35em" fontSize="11" fontWeight="800" fill="#061733">
                        {i + 1}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* plane */}
              <g ref={planeRef} transform={`translate(${route0[0]} ${route0[1]})`}>
                <circle r="17" fill="#ffffff" fillOpacity="0.45" />
                <path d="M15 0 L-9 -9 L-4.5 0 L-9 9 Z" fill="#0a2352" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M15 0 L-4.5 0" stroke="#f7941d" strokeWidth="1.8" strokeLinecap="round" />
              </g>
            </g>
          )}
        </svg>

        {/* a destination's icon and name pop up while the plane is at it, and go when it leaves */}
        <div className="pointer-events-none absolute inset-0 z-10">
          <AnimatePresence>
            {g && v.active >= 0 && callouts[v.active] && !callouts[v.active].hidden && (() => {
              const c = callouts[v.active];
              const nx = clamp(c.px, c.left, c.left + c.w);
              const ny = clamp(c.py, c.top, c.top + c.h);
              const len = Math.hypot(nx - c.px, ny - c.py);
              const k = len > 0 ? 11 / len : 0; // start just outside the stop marker
              return (
                <motion.div
                  key={`${tour.slug}-${v.active}`}
                  className="absolute"
                  style={{ left: c.left, top: c.top, width: c.w, transformOrigin: `${c.px - c.left}px ${c.py - c.top}px` }}
                  initial={{ opacity: 0, scale: 0.25 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.4, transition: { duration: 0.25 } }}
                  transition={{ type: "spring", stiffness: 230, damping: 17 }}
                >
                  {len > 16 && (
                    <svg className="absolute overflow-visible" width="1" height="1" style={{ left: 0, top: 0 }}>
                      <line
                        x1={c.px - c.left + (nx - c.px) * k}
                        y1={c.py - c.top + (ny - c.py) * k}
                        x2={nx - c.left}
                        y2={ny - c.top}
                        stroke="#0a2352"
                        strokeOpacity="0.5"
                        strokeWidth="1.4"
                        strokeDasharray="3 3"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                  {c.icon && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={`/destinations/${c.icon}.webp`}
                      alt=""
                      width={c.s}
                      height={c.s}
                      decoding="async"
                      className="mx-auto block drop-shadow-[0_6px_7px_rgba(10,35,82,0.35)]"
                      style={{ width: c.s, height: c.s }}
                    />
                  )}
                  {c.compact && (
                    <b className="absolute top-0 z-10 grid h-[17px] w-[17px] place-items-center rounded-full bg-sun text-[10px] font-extrabold text-navy-950 ring-2 ring-white" style={{ left: (c.w - c.s) / 2 - 3 }}>
                      {v.active + 1}
                    </b>
                  )}
                  <span
                    className={`mx-auto mt-0.5 flex w-max items-center rounded-full bg-white/90 font-bold leading-tight text-navy-900 shadow-md ring-1 ring-navy-900/10 ${
                      c.compact ? "px-2 py-px text-[9.5px]" : "gap-1.5 py-0.5 pl-0.5 pr-2.5 text-[11px]"
                    }`}
                  >
                    {!c.compact && <b className="grid h-[18px] w-[18px] place-items-center rounded-full bg-sun text-[10px] font-extrabold text-navy-950">{v.active + 1}</b>}
                    {c.name}
                  </span>
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>
      </div>

      {/* what is happening on the route right now */}
      <div className="relative z-10 mx-auto -mt-4 max-w-[700px] px-3 sm:px-6">
        <div className="relative min-h-[8.25rem] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-navy-900/90 via-navy-950/85 to-navy-900/80 py-4 pl-7 pr-5 shadow-[0_26px_55px_-24px_rgba(6,23,51,0.75),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
          {/* brand accent rail + soft glow */}
          <span className="pointer-events-none absolute inset-y-4 left-0 w-1 rounded-r-full bg-gradient-to-b from-sun via-sun-light to-ocean" />
          <span className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-ocean/20 blur-3xl" />
          <span className="pointer-events-none absolute -bottom-16 left-10 h-32 w-48 rounded-full bg-sun/10 blur-3xl" />

          <div className="relative flex items-start justify-between gap-4">
            <p className="flex items-center gap-2 text-[0.64rem] font-bold uppercase tracking-[0.26em] text-sun-light">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-sun" />
              {v.done ? "Route complete" : moving ? "On the road" : stop ? "Now arriving" : "Route preview"}
            </p>
            <p className="font-display text-sm font-semibold tabular-nums text-white/90">
              {String(Math.min(shown + 1, n)).padStart(2, "0")}
              <span className="text-white/35"> / {String(n).padStart(2, "0")}</span>
            </p>
          </div>

          <div className="relative mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <p className="font-display text-2xl font-semibold leading-tight text-white">
              {stop && place ? place.name : "Getting ready to fly…"}
            </p>
            {stop && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ocean/40 bg-ocean/15 px-2.5 py-0.5 text-[0.68rem] font-semibold tracking-wide text-[#7fe0dc]">
                <svg viewBox="0 0 16 16" className="h-3 w-3" fill="currentColor" aria-hidden>
                  <path d="M8 1.5a4.5 4.5 0 0 0-4.5 4.5c0 3.2 4.5 8.5 4.5 8.5S12.5 9.2 12.5 6A4.5 4.5 0 0 0 8 1.5Zm0 6.2A1.7 1.7 0 1 1 8 4.3a1.7 1.7 0 0 1 0 3.4Z" />
                </svg>
                {DISTRICT_NAME[PLACE_DISTRICT[stop.id]]} District
              </span>
            )}
          </div>

          <p className="relative mt-2 text-[0.92rem] leading-snug text-white/75">{stop ? stop.note : tour.subtitle}</p>

          {/* journey progress */}
          <div className="relative mt-3.5 h-1 overflow-hidden rounded-full bg-white/10">
            <span
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-ocean via-sun-light to-sun transition-[width] duration-700 ease-out"
              style={{ width: `${Math.round((v.done ? 1 : Math.min(1, v.reached / n)) * 100)}%` }}
            />
          </div>
        </div>

        <ol className="mt-3 flex flex-wrap gap-1.5">
          {tour.stops.map((s, i) => {
            const reached = i < v.reached;
            return (
              <li
                key={i}
                className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.68rem] font-semibold transition-all duration-500 ${
                  i === v.active
                    ? "scale-105 border-sun bg-sun text-navy-950 shadow-[0_6px_16px_-6px_rgba(247,148,29,0.7)]"
                    : reached
                      ? "border-navy-900/15 bg-navy-900 text-white"
                      : "border-navy-900/10 bg-navy-900/[0.04] text-navy-900/60"
                }`}
              >
                <span className="tabular-nums opacity-70">{i + 1}</span>
                {PLACES[s.id].name}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
