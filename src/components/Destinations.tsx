"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { CATEGORIES, DESTINATIONS, img, type CatId } from "@/lib/data";
import { LAND_PATH, project } from "@/lib/map";
import { PLACES, type PlaceId } from "@/lib/tours";
import { Photo } from "./ui";

/* ---------- decoration helpers (pure maths, so server and browser draw the same thing) ---------- */

type P = [number, number];
const r1 = (n: number) => Math.round(n * 10) / 10;

/** Smooth Catmull-Rom curve through the points, as an SVG path. */
function smooth(pts: P[], closed = false) {
  const n = pts.length;
  const at = (i: number) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${r1(pts[0][0])},${r1(pts[0][1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${r1(c1[0])},${r1(c1[1])} ${r1(c2[0])},${r1(c2[1])} ${r1(p2[0])},${r1(p2[1])}`;
  }
  return closed ? d + "Z" : d;
}

/** A wobbly closed ring, like a contour line on a topographic map. */
function ring(cx: number, cy: number, r: number, seed: number) {
  const pts: P[] = [];
  for (let i = 0; i < 16; i++) {
    const t = (i / 16) * Math.PI * 2;
    const k = 1 + 0.1 * Math.sin(3 * t + seed) + 0.06 * Math.sin(5 * t + seed * 1.7) + 0.035 * Math.sin(8 * t + seed * 0.6);
    pts.push([cx + Math.cos(t) * r * k, cy + Math.sin(t) * r * k]);
  }
  return smooth(pts, true);
}

const CONTOURS = Array.from({ length: 11 }, (_, k) => ring(450, 450, 48 + k * 36, 1.3 + k * 0.17));

const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return r1(x - Math.floor(x));
};

/** Each category gets its own colour mood. `tint` washes the middle of the section, `g1`/`g2` colour the soft clouds,
 *  `ink` colours the line-work. The top and bottom stay sand so the section joins its neighbours. */
const THEME: Record<CatId, { tint: string; g1: string; g2: string; ink: string }> = {
  heritage: { tint: "#f8e8c4", g1: "#f6c66b", g2: "#e8a13c", ink: "#a8741c" },
  wild: { tint: "#e8ebcb", g1: "#b9c97a", g2: "#e0a458", ink: "#5f7226" },
  coastal: { tint: "#d4efec", g1: "#6fd0c8", g2: "#8ec9e8", ink: "#0f8a8a" },
  nature: { tint: "#d5ebd2", g1: "#7cc58a", g2: "#b6d97a", ink: "#2a7443" },
  adventure: { tint: "#fbe2cb", g1: "#f7a35c", g2: "#f26a00", ink: "#c24f12" },
  highland: { tint: "#dae7ee", g1: "#9fc3d8", g2: "#b7d4b0", ink: "#3b6a8a" },
};

const cubic = (p: P[], t: number): P => {
  const u = 1 - t;
  return [
    u ** 3 * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t ** 3 * p[3][0],
    u ** 3 * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t ** 3 * p[3][1],
  ];
};

/** a closed filled wave or ridge, drawn left to right across two screen-widths so it can slide and loop */
const band = (base: number, amp: number, k: number, seed: number, jag = 0) => {
  let d = `M0,900`;
  for (let x = 0; x <= 2880; x += 36) {
    const y = base - amp * (0.5 + 0.5 * Math.sin((x / 1440) * Math.PI * 2 * k + seed)) - jag * rnd(x / 36 + seed * 9);
    d += `L${x},${r1(y)}`;
  }
  return d + "L2880,900Z";
};
const WAVES = [band(560, 70, 3, 0), band(640, 55, 4, 1.7), band(720, 45, 5, 3.1), band(790, 34, 6, 4.4)];
const RIDGES = [band(520, 150, 1, 0.4, 60), band(620, 120, 1, 2.2, 50), band(720, 90, 1, 4.1, 36)];

const PAW_TRAIL: P[] = [[-60, 760], [380, 380], [780, 900], [1500, 330]];
const PAWS = Array.from({ length: 14 }, (_, i) => {
  const t = (i + 0.6) / 14.6;
  const a = cubic(PAW_TRAIL, t - 0.01), b = cubic(PAW_TRAIL, t + 0.01), c = cubic(PAW_TRAIL, t);
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const side = i % 2 ? 1 : -1;
  return { x: r1(c[0] - Math.sin(ang) * 24 * side), y: r1(c[1] + Math.cos(ang) * 24 * side), a: r1((ang * 180) / Math.PI + 90) };
});

const LEAVES = Array.from({ length: 15 }, (_, i) => ({
  x: r1(60 + rnd(i + 1) * 1320), y: r1(120 + rnd(i + 40) * 700), rot: r1(rnd(i + 80) * 360),
  s: r1(1 + rnd(i + 120) * 1.6), dur: r1(6 + rnd(i + 160) * 5),
}));

const TRAIL_D = "M-30,860 C260,830 120,700 420,690 S650,560 520,470 S870,360 990,300 S1250,160 1360,110";
const SUMMIT_RINGS = Array.from({ length: 6 }, (_, k) => ring(1360, 110, 46 + k * 40, 2 + k * 0.3));

function Pattern({ cat }: { cat: CatId }) {
  const ink = THEME[cat].ink;
  const svgBase = "absolute inset-0 h-full w-full";
  switch (cat) {
    case "heritage": // a moonstone: rings, a ring of lotus petals and a ring of beads
      return (
        <div style={{ color: ink }} className="absolute inset-0 opacity-[0.3]">
          {[
            "animate-contour -right-44 -top-40 h-[42rem] w-[42rem]",
            "animate-contour-rev -bottom-52 -left-40 hidden h-[34rem] w-[34rem] md:block",
          ].map((cls, k) => (
            <svg key={k} viewBox="-320 -320 640 640" className={`absolute ${cls}`} fill="none" stroke="currentColor" strokeWidth="1.4">
              {[50, 100, 150].map((r) => <circle key={r} r={r} />)}
              {Array.from({ length: 24 }, (_, i) => <ellipse key={i} cx="0" cy="-205" rx="15" ry="38" transform={`rotate(${i * 15})`} />)}
              {Array.from({ length: 48 }, (_, i) => <circle key={i} cx="0" cy="-262" r="2.2" fill="currentColor" stroke="none" transform={`rotate(${i * 7.5})`} />)}
              <circle r="300" strokeDasharray="2 9" />
            </svg>
          ))}
        </div>
      );
    case "wild": // a trail of paw prints that walk in one by one
      return (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className={svgBase} style={{ color: ink }} fill="currentColor">
          {PAWS.map((p, i) => (
            <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 0.3 }} transition={{ delay: 0.15 + i * 0.13, duration: 0.5 }} transform={`translate(${p.x} ${p.y}) rotate(${p.a}) scale(1.9) translate(-12 -12)`}>
              <circle cx="6.2" cy="11.2" r="1.8" />
              <circle cx="9.8" cy="7.2" r="1.8" />
              <circle cx="14.2" cy="7.2" r="1.8" />
              <circle cx="17.8" cy="11.2" r="1.8" />
              <path d="M12 12.4c-3.1 0-5.2 2.3-5.2 4.3 0 1.5 1.2 2.3 2.7 2.3 1 0 1.6-.5 2.5-.5s1.5.5 2.5.5c1.5 0 2.7-.8 2.7-2.3 0-2-2.1-4.3-5.2-4.3z" />
            </motion.g>
          ))}
        </svg>
      );
    case "coastal": // four layers of water sliding past each other
      return (
        <div style={{ color: ink }} className="absolute inset-x-0 bottom-[6%] h-[46%] overflow-hidden">
          {WAVES.map((d, i) => (
            <svg key={i} viewBox="0 0 2880 900" preserveAspectRatio="none" className={`absolute bottom-0 left-0 h-full w-[200%] ${i % 2 ? "animate-wave-rev" : "animate-wave"}`} style={{ animationDuration: `${34 + i * 14}s`, opacity: 0.1 + i * 0.05 }} fill="currentColor">
              <path d={d} />
            </svg>
          ))}
        </div>
      );
    case "nature": // leaves swaying where they hang
      return (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className={svgBase} style={{ color: ink }}>
          {LEAVES.map((l, i) => (
            <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.rot}) scale(${l.s})`}>
              <motion.g style={{ transformBox: "fill-box", transformOrigin: "0% 50%" }} animate={{ rotate: [-5, 5] }} transition={{ duration: l.dur, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}>
                <path d="M0 0C14-10 34-10 46 0 34 10 14 10 0 0Z" fill="currentColor" fillOpacity="0.2" />
                <path d="M2 0H42" stroke="currentColor" strokeOpacity="0.25" strokeWidth="0.9" />
              </motion.g>
            </g>
          ))}
        </svg>
      );
    case "adventure": // a switchback trail climbing to a summit flag
      return (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className={svgBase} style={{ color: ink }} fill="none">
          <g stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.4">{SUMMIT_RINGS.map((d, i) => <path key={i} d={d} />)}</g>
          <path d={TRAIL_D} className="animate-route" stroke="currentColor" strokeOpacity="0.55" strokeWidth="2.6" strokeDasharray="7 10" strokeLinecap="round" />
          <g transform="translate(1360 110)" stroke="currentColor" strokeOpacity="0.5" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M0 0V-44" />
            <path d="M0 -44L30 -34 0 -24Z" fill="currentColor" fillOpacity="0.45" />
          </g>
        </svg>
      );
    default: // highland: ridges fading into mist
      return (
        <div style={{ color: ink }} className="absolute inset-0">
          {RIDGES.map((d, i) => (
            <svg key={i} viewBox="0 0 2880 900" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[8%] h-[52%] w-[200%] animate-wave" style={{ animationDuration: `${220 + i * 80}s`, opacity: 0.09 + i * 0.06 }} fill="currentColor">
              <path d={d} />
            </svg>
          ))}
          <div className="animate-drift-a absolute bottom-[18%] left-[8%] h-40 w-[36rem] rounded-full bg-white/60 blur-3xl" />
          <div className="animate-drift-b absolute bottom-[30%] right-[6%] h-36 w-[32rem] rounded-full bg-white/50 blur-3xl" />
        </div>
      );
  }
}

export type Dot = { x: number; y: number; on: boolean };

export function Backdrop({ cat, dots, island = true }: { cat: CatId; dots: Dot[]; island?: boolean }) {
  const t = THEME[cat];
  const fade = { maskImage: "linear-gradient(to bottom, transparent 0, #000 16%, #000 84%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 16%, #000 84%, transparent 100%)" } as const;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* sand at the top and bottom to join the neighbours, with the category's tint washing through the middle */}
      <div className="absolute inset-0 bg-[#fbf6ec]" />
      <motion.div initial={false} animate={{ backgroundColor: t.tint }} transition={{ duration: 1.1 }} className="absolute inset-x-0 top-0 h-full" style={fade} />

      {/* soft clouds in the category's colours */}
      <motion.div initial={false} animate={{ backgroundColor: t.g1 }} transition={{ duration: 1.1 }} className="animate-drift-a absolute -left-[12%] top-[8%] h-[34rem] w-[34rem] rounded-full opacity-35 blur-3xl" />
      <motion.div initial={false} animate={{ backgroundColor: t.g2 }} transition={{ duration: 1.1 }} className="animate-drift-b absolute -right-[10%] bottom-[4%] h-[32rem] w-[32rem] rounded-full opacity-30 blur-3xl" />

      {/* the category's own line-work, fading through when you switch */}
      <div className="absolute inset-0" style={fade}>
        <AnimatePresence initial={false}>
          <motion.div key={cat} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
            <Pattern cat={cat} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* the island, dotted, with the places in this category lit up (the open one pulses) */}
      <svg viewBox="0 0 760 860" className={`absolute -right-[9rem] top-[4%] hidden h-[112%] w-auto lg:-right-[5rem] ${island ? "md:block" : ""}`} fill="none">
        <path d={LAND_PATH} stroke="#0a2352" strokeOpacity="0.2" strokeWidth="2.2" strokeDasharray="1 7" strokeLinecap="round" strokeLinejoin="round" />
        {dots.map((q, i) => (
          <g key={i} transform={`translate(${q.x} ${q.y})`}>
            {q.on && (
              <motion.circle r="9" fill={t.ink} fillOpacity="0.25" initial={{ scale: 1 }} animate={{ scale: [1, 2.6], opacity: [0.8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }} />
            )}
            <circle r={q.on ? 6 : 4} fill={t.ink} fillOpacity={q.on ? 0.85 : 0.5} />
            <circle r={q.on ? 2.2 : 1.4} fill="#fff" fillOpacity="0.9" />
          </g>
        ))}
      </svg>

      {/* paper grain */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.06] mix-blend-multiply">
        <filter id="dest-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0.04  0 0 0 0 0.14  0 0 0 0 0.32  0 0 0 0.9 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#dest-grain)" />
      </svg>
    </div>
  );
}

/* ---------- category icons ---------- */

export function CatIcon({ id, className = "h-[1.15rem] w-[1.15rem]" }: { id: CatId; className?: string }) {
  const common = { viewBox: "0 0 24 24", className, fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (id) {
    case "heritage": // a stupa
      return (
        <svg {...common}>
          <path d="M3.5 20h17M6 20v-2.5h12V20M7 17.5a5 5 0 0 1 10 0M12 12.5V8.5M12 8.5l-1.2-3h2.4z" />
        </svg>
      );
    case "wild": // a paw
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <circle cx="6.2" cy="11.2" r="1.8" />
          <circle cx="9.8" cy="7.2" r="1.8" />
          <circle cx="14.2" cy="7.2" r="1.8" />
          <circle cx="17.8" cy="11.2" r="1.8" />
          <path d="M12 12.4c-3.1 0-5.2 2.3-5.2 4.3 0 1.5 1.2 2.3 2.7 2.3 1 0 1.6-.5 2.5-.5s1.5.5 2.5.5c1.5 0 2.7-.8 2.7-2.3 0-2-2.1-4.3-5.2-4.3z" />
        </svg>
      );
    case "coastal": // waves
      return (
        <svg {...common}>
          <path d="M3 8.5c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 13c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 17.5c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
        </svg>
      );
    case "nature": // a leaf
      return (
        <svg {...common}>
          <path d="M5 19C5 10.5 10 5.5 19.5 5 19 14.5 14 19 6 19zM5 19l7.5-7.5" />
        </svg>
      );
    case "adventure": // a compass
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M15.8 8.2l-2.1 5.5-5.5 2.1 2.1-5.5z" />
        </svg>
      );
    default: // highland: mountains and sun
      return (
        <svg {...common}>
          <path d="M3 19.5l6-10 4 6 2-3 6 7z" />
          <circle cx="17.2" cy="6.2" r="1.7" />
        </svg>
      );
  }
}

/* ---------- the section ---------- */

/** The six categories as tiles that are always all on screen (two across on a phone, six across on a desktop) */
export function CategoryTiles({
  active,
  onPick,
  layoutId,
  allCount,
}: {
  active: CatId | "all";
  onPick: (id: CatId | "all") => void;
  layoutId: string;
  allCount?: number;
}) {
  const tile = (on: boolean) =>
    `group relative flex flex-col items-center gap-2 rounded-2xl border px-3 py-4 text-center transition-colors duration-300 ${
      on ? "border-transparent text-white" : "border-navy-900/10 bg-white/60 text-navy-900 backdrop-blur-md hover:border-sun hover:bg-sun/90"
    }`;
  const bg = (on: boolean) =>
    on && (
      <motion.span
        layoutId={layoutId}
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
        className="absolute inset-0 rounded-2xl bg-navy-900 shadow-[0_18px_34px_-14px_rgba(10,35,82,0.75)] ring-1 ring-white/10"
      />
    );
  return (
    <div role="tablist" aria-label="Destination categories">
      {allCount !== undefined && (
        <div className="mb-3 flex justify-center">
          <button role="tab" aria-selected={active === "all"} onClick={() => onPick("all")} className={`${tile(active === "all")} !flex-row !gap-2.5 !rounded-full !px-6 !py-2.5`}>
            {bg(active === "all")}
            <span className="relative text-sm font-semibold">All destinations</span>
            <span className={`relative rounded-full px-1.5 py-0.5 text-[10px] font-bold ${active === "all" ? "bg-white/15 text-white" : "bg-navy-900/10 text-navy-900/60"}`}>{allCount}</span>
          </button>
        </div>
      )}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {CATEGORIES.map((c) => {
          const on = active === c.id;
          const n = DESTINATIONS.filter((d) => d.cats.includes(c.id)).length;
          return (
            <button key={c.id} role="tab" aria-selected={on} onClick={() => onPick(c.id)} className={tile(on)}>
              {bg(on)}
              <span className={`relative grid h-11 w-11 place-items-center rounded-full transition-colors duration-300 ${on ? "bg-white/10 text-sun" : "bg-navy-900/[0.07] text-ocean group-hover:bg-navy-950/10 group-hover:text-navy-950"}`}>
                <CatIcon id={c.id} className="h-5 w-5" />
              </span>
              <span className="relative text-[15px] font-semibold leading-tight">{c.title}</span>
              <span className={`relative text-[11px] font-bold uppercase tracking-[0.14em] ${on ? "text-white/65" : "text-navy-900/50 group-hover:text-navy-950/70"}`}>
                {n} {n === 1 ? "place" : "places"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}


export default function Destinations() {
  const [cat, setCat] = useState<CatId>("heritage");
  const [open, setOpen] = useState(0);

  const list = useMemo(() => DESTINATIONS.filter((d) => d.cats.includes(cat)), [cat]);
  const current = CATEGORIES.find((c) => c.id === cat)!;

  // the places of this category, placed on the dotted island; the open destination's places pulse
  const dots = useMemo<Dot[]>(
    () =>
      list.flatMap((d, i) =>
        d.places.map((id) => {
          const q = project(PLACES[id as PlaceId].lon, PLACES[id as PlaceId].lat) as P;
          return { x: q[0], y: q[1], on: i === open };
        }),
      ),
    [list, open],
  );

  const pickCat = (id: CatId) => {
    setCat(id);
    setOpen(0);
  };

  return (
    <section id="destinations" className="relative overflow-hidden pb-28 pt-14 text-navy-900 md:pb-40 md:pt-20">
      <Backdrop cat={cat} dots={dots} />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        {/* the six categories, all on screen at once */}
        <CategoryTiles active={cat} onPick={(id) => pickCat(id as CatId)} layoutId="dest-cat-tile" />

        <div className="mt-6 flex min-h-[3rem] justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={cat}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="max-w-xl text-balance text-base text-navy-900/70 md:text-lg"
            >
              {current.blurb}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* the carousel */}
        <div key={cat} className="mt-8 flex h-[640px] scroll-mt-24 flex-col gap-3 md:h-[560px] md:flex-row">
          {list.map((d, i) => {
            const active = open === i;
            return (
              <motion.button
                key={d.name}
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                onClick={() => setOpen(i)}
                initial={{ opacity: 0, y: 34, flexGrow: 1 }}
                animate={{ opacity: 1, y: 0, flexGrow: active ? 4.5 : 1 }}
                transition={{
                  flexGrow: { type: "spring", stiffness: 160, damping: 24 },
                  opacity: { duration: 0.45, delay: i * 0.08 },
                  y: { type: "spring", stiffness: 140, damping: 20, delay: i * 0.08 },
                }}
                className="relative min-h-0 min-w-0 flex-1 basis-0 overflow-hidden rounded-[1.75rem] text-left text-white shadow-[0_26px_50px_-28px_rgba(10,35,82,0.55)]"
                aria-expanded={active}
              >
                <Photo src={img(d.photo, 1200)} alt={d.name} position={d.pos} className="absolute inset-0" />
                <div className={`absolute inset-0 transition-colors duration-500 ${active ? "bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" : "bg-navy-950/45"}`} />
                <span className="absolute left-5 top-5 font-display text-4xl font-semibold text-white/40">{String(i + 1).padStart(2, "0")}</span>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <motion.div initial={false} animate={{ opacity: active ? 1 : 0, height: active ? "auto" : 0 }} className="overflow-hidden">
                    <div className="flex flex-wrap gap-1.5 pb-3">
                      {d.cats.map((id) => (
                        <span key={id} className="inline-flex items-center gap-1.5 rounded-full bg-sun px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-navy-950">
                          <CatIcon id={id} className="h-3 w-3" />
                          {CATEGORIES.find((c) => c.id === id)!.title}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                  <h3 className={`font-display font-semibold leading-tight transition-all duration-500 ${active ? "text-3xl md:text-4xl" : "text-xl md:rotate-0 md:text-xl"}`}>{d.name}</h3>
                  <motion.p initial={false} animate={{ opacity: active ? 1 : 0, height: active ? "auto" : 0 }} className="max-w-sm overflow-hidden pt-2 text-white/85">
                    {d.line}
                  </motion.p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* all destinations live on their own page */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/destinations"
            className="group inline-flex items-center gap-4 rounded-full bg-navy-900 py-2 pl-8 pr-2 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-[0_20px_40px_-18px_rgba(10,35,82,0.8)] transition-colors duration-300 hover:bg-sun hover:text-navy-950"
          >
            See all destinations
            <span className="grid h-11 w-11 place-items-center rounded-full bg-sun text-navy-950 transition-colors duration-300 group-hover:bg-navy-900 group-hover:text-sun">
              <svg viewBox="0 0 16 16" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
