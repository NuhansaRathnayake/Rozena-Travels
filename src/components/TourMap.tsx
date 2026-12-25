"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LAND_PATH, project } from "@/lib/map";
import { PLACES, type Tour } from "@/lib/tours";
import Illustration from "./Illustrations";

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

  // Keep bubble placement in sync with the rendered map size.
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

  // Bubble with the destination illustration, kept inside the map frame.
  let bubble: { left: number; top: number; bw: number; side: "left" | "right" } | null = null;
  if (g && v.active >= 0) {
    const [bx, by] = g.pts[v.active];
    const px = ((bx - VB.x) / VB.w) * size.w;
    const py = ((by - VB.y) / VB.h) * size.h;
    const bw = size.w < 420 ? 96 : 118;
    const bh = bw * 0.75 + 30;
    let side: "left" | "right" = px < size.w * 0.5 ? "left" : "right";
    // flip to the other side when there is no room, so the bubble never covers its own marker
    if (side === "left" && px - bw - 20 < 8) side = "right";
    else if (side === "right" && px + 20 + bw > size.w - 8) side = "left";
    const left = clamp(side === "left" ? px - bw - 20 : px + 20, 8, size.w - bw - 8);
    const top = clamp(py - bh / 2, 8, size.h - bh - 8);
    bubble = { left, top, bw, side };
  }

  const lons = [80, 81, 82];
  const lats = [6, 7, 8, 9];
  const hl = project(80.75, 7.0);

  return (
    <div>
      <div
        ref={wrapRef}
        className="relative mx-auto w-full max-w-[560px] overflow-hidden rounded-[2rem] border border-white/10 bg-navy-900 shadow-2xl shadow-black/50"
        style={{ aspectRatio: `${VB.w} / ${VB.h}` }}
      >
        <svg
          viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label={`Route map for ${tour.name}`}
        >
          <defs>
            <radialGradient id={`${uid}sea`} cx="42%" cy="46%" r="75%">
              <stop offset="0" stopColor="#12336f" />
              <stop offset="0.55" stopColor="#0a2352" />
              <stop offset="1" stopColor="#061733" />
            </radialGradient>
            <linearGradient id={`${uid}land`} x1="0.1" y1="0" x2="0.9" y2="1">
              <stop offset="0" stopColor="#1d7f86" />
              <stop offset="0.5" stopColor="#176a78" />
              <stop offset="1" stopColor="#14506a" />
            </linearGradient>
            <linearGradient id={`${uid}route`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffd08a" />
              <stop offset="1" stopColor="#f7941d" />
            </linearGradient>
            <radialGradient id={`${uid}hl`} cx={hl[0]} cy={hl[1]} r="105" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.3" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <pattern id={`${uid}dots`} width="9" height="9" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#ffffff" fillOpacity="0.14" />
            </pattern>
            <clipPath id={`${uid}clip`}>
              <path d={LAND_PATH} />
            </clipPath>
            <filter id={`${uid}blur`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
            <filter id={`${uid}blurs`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" />
            </filter>
          </defs>

          <rect x={VB.x} y={VB.y} width={VB.w} height={VB.h} fill={`url(#${uid}sea)`} />

          {/* graticule */}
          <g stroke="#ffffff" strokeOpacity="0.07" strokeDasharray="3 7" fontSize="11" fill="#ffffff" fillOpacity="0.28">
            {lons.map((lo) => {
              const x = project(lo, 7)[0];
              return (
                <g key={lo}>
                  <line x1={x} y1={VB.y} x2={x} y2={VB.y + VB.h} />
                  <text x={x + 5} y={VB.y + VB.h - 8} stroke="none">{`${lo}°E`}</text>
                </g>
              );
            })}
            {lats.map((la) => {
              const y = project(80, la)[1];
              return (
                <g key={la}>
                  <line x1={VB.x} y1={y} x2={VB.x + VB.w} y2={y} />
                  <text x={VB.x + 8} y={y - 5} stroke="none">{`${la}°N`}</text>
                </g>
              );
            })}
          </g>

          {/* sea names */}
          <g fill="#ffffff" fillOpacity="0.3" fontStyle="italic" fontSize="15" letterSpacing="3" className="font-display">
            <text x="86" y="360" transform="rotate(-90 86 360)" textAnchor="middle">Gulf of Mannar</text>
            <text x="684" y="470" transform="rotate(90 684 470)" textAnchor="middle">Bay of Bengal</text>
            <text x="590" y="772" textAnchor="middle">Indian Ocean</text>
          </g>

          {/* compass */}
          <g transform="translate(655 92)" fill="none" stroke="#ffffff" strokeOpacity="0.4">
            <circle r="24" strokeOpacity="0.18" />
            <path d="M0 -22 L5 0 L0 22 L-5 0 Z" fill="#ffffff" fillOpacity="0.14" />
            <path d="M0 -22 L5 0 L-5 0 Z" fill="#f7941d" fillOpacity="0.9" stroke="none" />
            <text y="-30" textAnchor="middle" fill="#ffffff" fillOpacity="0.6" stroke="none" fontSize="12" fontWeight="700">N</text>
          </g>

          {/* land */}
          <path d={LAND_PATH} fill="#2bb3b3" opacity="0.5" filter={`url(#${uid}blur)`} />
          <path d={LAND_PATH} fill={`url(#${uid}land)`} />
          <g clipPath={`url(#${uid}clip)`}>
            <rect x={VB.x} y={VB.y} width={VB.w} height={VB.h} fill={`url(#${uid}dots)`} />
            <rect x={VB.x} y={VB.y} width={VB.w} height={VB.h} fill={`url(#${uid}hl)`} />
          </g>
          <path d={LAND_PATH} fill="none" stroke="#9be7e7" strokeOpacity="0.7" strokeWidth="1.4" strokeLinejoin="round" />

          {g && (
            <g key={tour.slug}>
              {/* the planned route, faint */}
              <path d={g.d} fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" />
              {/* travelled route, glowing */}
              <path
                ref={glowRef}
                d={g.d}
                fill="none"
                stroke="#f7941d"
                strokeWidth="9"
                strokeLinecap="round"
                strokeOpacity="0.55"
                filter={`url(#${uid}blurs)`}
                style={{ strokeDasharray: g.total, strokeDashoffset: g.total }}
              />
              <path
                ref={routeRef}
                d={g.d}
                fill="none"
                stroke={`url(#${uid}route)`}
                strokeWidth="4"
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
                        stroke="#f7941d"
                        strokeWidth={2}
                        initial={{ r: 12, opacity: 0.9 }}
                        animate={{ r: 30, opacity: 0 }}
                        transition={{ duration: 1.3, repeat: Infinity, ease: "easeOut" }}
                      />
                    )}
                    <motion.circle
                      initial={false}
                      animate={{ r: reached ? 11.5 : 5, fill: reached ? "#f7941d" : "#061733" }}
                      transition={{ type: "spring", stiffness: 320, damping: 18 }}
                      stroke={reached ? "#fff3df" : "#ffffff"}
                      strokeOpacity={reached ? 1 : 0.55}
                      strokeWidth={reached ? 2 : 1.5}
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
              <g ref={planeRef} transform={`translate(${g.pts[0][0]} ${g.pts[0][1]})`}>
                <circle r="17" fill="#f7941d" fillOpacity="0.22" />
                <path d="M15 0 L-9 -9 L-4.5 0 L-9 9 Z" fill="#ffffff" stroke="#061733" strokeWidth="1.3" strokeLinejoin="round" />
                <path d="M15 0 L-4.5 0" stroke="#f7941d" strokeWidth="1.6" strokeLinecap="round" />
              </g>
            </g>
          )}
        </svg>

        {/* destination picture that pops up when the route reaches a stop */}
        <AnimatePresence mode="wait">
          {bubble && g && (
            <motion.div
              key={`${tour.slug}-${v.active}`}
              className="pointer-events-none absolute z-10"
              style={{
                left: bubble.left,
                top: bubble.top,
                width: bubble.bw,
                transformOrigin: bubble.side === "left" ? "right center" : "left center",
              }}
              initial={{ opacity: 0, scale: 0.55, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <div className="overflow-hidden rounded-2xl border border-white/30 bg-navy-950/85 shadow-2xl shadow-black/60 backdrop-blur-md">
                <Illustration kind={PLACES[tour.stops[v.active].id].kind} className="block w-full" />
                <p className="truncate px-2.5 py-1.5 text-center text-[0.68rem] font-bold tracking-wide text-white">
                  {PLACES[tour.stops[v.active].id].name}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* what is happening on the route right now */}
      <div className="mx-auto mt-4 max-w-[560px]">
        <div className="min-h-[5.25rem] rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 backdrop-blur">
          <p className="flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.24em] text-sun">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-sun" />
            {v.done ? "Route complete" : moving ? "On the road" : stop ? `Stop ${shown + 1} of ${n}` : "Route preview"}
          </p>
          <p className="mt-1.5 font-display text-xl font-semibold leading-tight text-white">
            {stop && place ? place.name : "Getting ready to fly…"}
          </p>
          <p className="mt-1 text-sm leading-snug text-white/70">{stop ? stop.note : tour.subtitle}</p>
        </div>

        <ol className="mt-3 flex flex-wrap gap-1.5">
          {tour.stops.map((s, i) => {
            const reached = i < v.reached;
            return (
              <li
                key={i}
                className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.68rem] font-semibold transition-all duration-500 ${
                  i === v.active
                    ? "scale-105 border-sun bg-sun text-navy-950"
                    : reached
                      ? "border-sun/40 bg-sun/15 text-sun-light"
                      : "border-white/10 bg-white/[0.04] text-white/45"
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
