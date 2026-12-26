"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate, motion, useInView } from "motion/react";

/**
 * Section separators. Each one is drawn from the topic of the section it leads into:
 *  Route    – a plane draws a dotted flight path   (into Tour Packages)
 *  Skyline  – Sri Lanka's landmarks                (into Destinations)
 *  Hills    – tea-country ridges with a train      (into Journey)
 *  Film     – a rolling film strip                 (into Reels)
 *  Waves    – the coast with an outrigger boat     (into Reviews)
 * They share one frame: a strip in the colour of the section above, with the shape in the colour below.
 */

const W = 1440;
const H = 160;

function Frame({ bg, children, className = "" }: { bg: string; children: ReactNode; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none relative z-10 -mb-px -mt-8 overflow-hidden sm:-mt-12 ${bg} ${className}`}>
      <div className="aspect-[1440/160] min-h-[112px] w-full">{children}</div>
    </div>
  );
}

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="block h-full w-full" focusable="false">
      {children}
    </svg>
  );
}

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Place `node` on `path` at progress p (0..1), pointing along the path. */
function ride(path: SVGPathElement, node: SVGGElement, p: number) {
  const L = path.getTotalLength();
  const a = path.getPointAtLength(p * L);
  const b = path.getPointAtLength(Math.min(L, p * L + 1));
  const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  node.setAttribute("transform", `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
}

/* ───────────────────────── 1 · Route (About → Tour Packages) ───────────────────────── */

const ROUTE = "M-20,118 C150,18 330,150 560,86 S930,6 1130,84 S1360,128 1470,56";
const STOPS = [0.2, 0.42, 0.66, 0.86];

export function RouteDivider() {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { once: true, margin: "0px 0px -15% 0px" });
  const path = useRef<SVGPathElement>(null);
  const reveal = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);
  const dots = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const p0 = path.current, rv = reveal.current, pl = plane.current;
    if (!p0 || !rv || !pl) return;
    const step = (p: number) => {
      rv.style.strokeDashoffset = String(1 - p);
      ride(p0, pl, p);
      dots.current.forEach((d, i) => d && (d.style.opacity = p >= STOPS[i] ? "1" : "0.25"));
    };
    if (!inView) return step(0);
    if (reduced()) return step(0.93);
    const c = animate(0, 0.93, { duration: 3.6, ease: "easeInOut", onUpdate: step });
    return () => c.stop();
  }, [inView]);

  return (
    <Frame bg="bg-white">
      <div ref={box} className="h-full w-full">
        <Svg>
          <defs>
            <mask id="route-mask">
              <path ref={reveal} d={ROUTE} pathLength={1} fill="none" stroke="#fff" strokeWidth="14" strokeDasharray="1" strokeDashoffset="1" />
            </mask>
          </defs>
          {/* the planned route, faint */}
          <path d={ROUTE} fill="none" stroke="#0a2352" strokeOpacity="0.12" strokeWidth="2.5" strokeDasharray="2 11" strokeLinecap="round" />
          {/* the flown part, orange */}
          <g mask="url(#route-mask)">
            <path ref={path} d={ROUTE} fill="none" stroke="#f7941d" strokeWidth="3" strokeDasharray="2 11" strokeLinecap="round" />
          </g>
          {STOPS.map((t, i) => (
            <PointAt key={i} d={ROUTE} t={t} setRef={(el) => (dots.current[i] = el)} />
          ))}
          <g ref={plane}>
            <g transform="scale(1.35)">
              <path d="M16,0 L-2,-10 L1,0 L-2,10 Z" fill="#0a2352" />
              <path d="M-4,-4 L-12,-8 L-9,0 L-12,8 L-4,4 Z" fill="#139c9c" />
            </g>
          </g>
        </Svg>
      </div>
    </Frame>
  );
}

function PointAt({ d, t, setRef }: { d: string; t: number; setRef: (el: SVGCircleElement | null) => void }) {
  const pos = useRef<[number, number] | null>(null);
  const ref = useRef<SVGCircleElement | null>(null);
  useEffect(() => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
    el.setAttribute("d", d);
    pos.current = (() => {
      const L = el.getTotalLength();
      const q = el.getPointAtLength(L * t);
      return [q.x, q.y] as [number, number];
    })();
    if (ref.current && pos.current) {
      ref.current.setAttribute("cx", String(pos.current[0]));
      ref.current.setAttribute("cy", String(pos.current[1]));
    }
  }, [d, t]);
  return (
    <circle
      ref={(el) => {
        ref.current = el;
        setRef(el);
      }}
      r="6"
      fill="#fff"
      stroke="#f7941d"
      strokeWidth="3"
      style={{ opacity: 0.25, transition: "opacity .5s" }}
    />
  );
}

/* ───────────────────────── 2 · Skyline (Tour Packages → Destinations) ───────────────────────── */

const palm = (x: number, h = 92) => {
  const y = H - h;
  const leaf = (dx: number, dy: number) =>
    `M${x + 3},${y} Q${x + dx * 0.5},${y + dy - 20} ${x + dx},${y + dy} Q${x + dx * 0.5},${y + dy - 4} ${x + 3},${y + 6}Z`;
  return [
    `M${x - 2},${H} Q${x + 9},${H - h * 0.5} ${x + 1},${y} L${x + 6},${y} Q${x + 15},${H - h * 0.5} ${x + 6},${H}Z`,
    leaf(46, 18), leaf(-44, 18), leaf(30, 36), leaf(-28, 36), leaf(14, -4), leaf(-12, -4),
  ].join(" ");
};
const dagoba = (x: number) =>
  `M${x - 48},${H} V${H - 14} H${x - 40} V${H - 22} H${x - 35} A35 35 0 0 1 ${x + 35},${H - 22} H${x + 40} V${H - 14} H${x + 48} V${H}Z ` +
  `M${x - 8},${H - 58} H${x + 8} V${H - 68} H${x - 8}Z M${x - 3},${H - 68} L${x},${H - 98} L${x + 3},${H - 68}Z`;
const sigiriya = (x: number) =>
  `M${x - 84},${H} L${x - 70},${H - 52} Q${x - 66},${H - 74} ${x - 46},${H - 76} L${x - 22},${H - 82} Q${x},${H - 90} ${x + 26},${H - 82} L${x + 50},${H - 78} Q${x + 68},${H - 72} ${x + 72},${H - 52} L${x + 92},${H}Z ` +
  `M${x - 30},${H - 82} q6,-14 16,-8 q6,-12 18,-4 q10,-8 16,6 q8,-4 8,6Z`;
const temple = (x: number) =>
  `M${x - 30},${H} V${H - 48} H${x + 30} V${H}Z M${x - 40},${H - 48} L${x},${H - 86} L${x + 40},${H - 48}Z M${x - 3},${H - 86} L${x},${H - 100} L${x + 3},${H - 86}Z ` +
  `M${x + 30},${H} V${H - 34} H${x + 84} V${H}Z M${x + 24},${H - 34} L${x + 57},${H - 62} L${x + 90},${H - 34}Z`;
const lighthouse = (x: number) =>
  `M${x - 11},${H} L${x - 7},${H - 74} H${x + 7} L${x + 11},${H}Z M${x - 11},${H - 74} H${x + 11} V${H - 80} H${x - 11}Z ` +
  `M${x - 7},${H - 80} V${H - 96} H${x + 7} V${H - 80}Z M${x - 10},${H - 96} L${x},${H - 110} L${x + 10},${H - 96}Z`;

const SKY = [
  { d: palm(70, 84) }, { d: dagoba(172) }, { d: palm(270, 100) }, { d: sigiriya(404) },
  { d: palm(520, 80) }, { d: temple(600) }, { d: lighthouse(742) },
].flatMap((o, i) => [
  { ...o, k: `a${i}`, dx: 0 },
  { ...o, k: `b${i}`, dx: 720 },
]);

export function SkylineDivider() {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { once: true, margin: "0px 0px -10% 0px" });
  return (
    <Frame bg="bg-white">
      <div ref={box} className="h-full w-full">
        <Svg>
          <g className="text-sand-dark" fill="currentColor">
            {SKY.map((s, i) => (
              <g key={s.k} transform={`translate(${s.dx} 0)`}>
                <motion.path
                  d={s.d}
                  initial={{ opacity: 0, y: 36 }}
                  animate={inView ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.9, delay: (i % 8) * 0.09, ease: [0.22, 1, 0.36, 1] }}
                />
              </g>
            ))}
          </g>
          <rect x="0" y={H - 12} width={W} height="13" className="text-sand" fill="currentColor" />
        </Svg>
      </div>
    </Frame>
  );
}

/* ───────────────────────── 3 · Hills (Destinations → Journey) ───────────────────────── */

const MID = "M-10,84 C120,58 230,100 350,76 S570,38 710,70 S990,104 1130,64 S1350,42 1450,72";
const FRONT = "M-10,118 C150,96 260,132 420,110 S700,86 860,114 S1180,140 1300,112 S1420,100 1450,106";

export function HillsDivider() {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { margin: "0px 0px -5% 0px" });
  const rail = useRef<SVGPathElement>(null);
  const train = useRef<SVGGElement>(null);

  useEffect(() => {
    const r = rail.current, t = train.current;
    if (!r || !t) return;
    ride(r, t, 0.18);
    if (!inView || reduced()) return;
    const c = animate(0.04, 0.96, { duration: 26, ease: "linear", repeat: Infinity, repeatType: "reverse", onUpdate: (p) => ride(r, t, p) });
    return () => c.stop();
  }, [inView]);

  return (
    <Frame bg="bg-sand">
      <div ref={box} className="h-full w-full">
        <Svg>
          <g className="text-navy-900" fill="currentColor">
            <path d={`M-10,60 C140,30 300,70 470,46 S800,18 980,52 S1300,22 1450,48 V${H} H-10Z`} opacity="0.28" />
            <path d={`${MID} V${H} H-10Z`} opacity="0.6" />
            {/* tea terraces on the middle ridge */}
            <g stroke="#3fc4c0" strokeOpacity="0.35" strokeWidth="1.4" fill="none">
              <path d="M300,92 q55,-14 110,0 M290,100 q65,-16 130,0" />
              <path d="M1010,92 q60,-16 120,0 M1000,100 q70,-18 140,0" />
            </g>
            <path d={`${FRONT} V${H} H-10Z`} />
          </g>
          {/* the hill-country railway */}
          <path ref={rail} d={MID} fill="none" stroke="#fbf6ec" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="1 5" />
          <g ref={train}>
            <g transform="translate(0 -4) scale(1.7)">
              <rect x="-46" y="-8" width="14" height="8" rx="1.5" fill="#139c9c" />
              <rect x="-30" y="-8" width="14" height="8" rx="1.5" fill="#139c9c" />
              <rect x="-14" y="-8" width="14" height="8" rx="1.5" fill="#139c9c" />
              <rect x="2" y="-10" width="16" height="10" rx="2" fill="#f7941d" />
              <circle cx="-38" cy="1" r="1.8" fill="#fbf6ec" />
              <circle cx="-22" cy="1" r="1.8" fill="#fbf6ec" />
              <circle cx="-6" cy="1" r="1.8" fill="#fbf6ec" />
              <circle cx="10" cy="1" r="1.8" fill="#fbf6ec" />
            </g>
          </g>
        </Svg>
      </div>
    </Frame>
  );
}

/* ───────────────────────── 4 · Film (Journey → Reels) ───────────────────────── */

export function FilmDivider() {
  const holes = Array.from({ length: 36 }, (_, i) => i * 48 - 48);
  return (
    <Frame bg="bg-navy-900">
      <Svg>
        <g className="text-navy-950" fill="currentColor">
          <path d={`M0,46 H${W} V${H} H0Z`} />
          {/* film edge hairlines */}
          <path d={`M0,46 H${W}`} stroke="#fff" strokeOpacity="0.14" />
        </g>
        {/* sprocket holes that roll along the strip */}
        <g className="film-roll" fill="#1b3f86">
          {holes.map((x) => (
            <rect key={x} x={x} y="62" width="26" height="18" rx="4" />
          ))}
        </g>
        <g className="film-roll-rev" fill="#1b3f86">
          {holes.map((x) => (
            <rect key={x} x={x} y="118" width="26" height="18" rx="4" />
          ))}
        </g>
        {/* play button on the edge of the strip */}
        <g transform={`translate(${W / 2} 46)`}>
          <circle r="26" fill="#f7941d" />
          <circle r="34" fill="none" stroke="#f7941d" strokeOpacity="0.35" strokeWidth="2" />
          <path d="M-7,-11 L12,0 L-7,11Z" fill="#061733" />
        </g>
      </Svg>
    </Frame>
  );
}

/* ───────────────────────── 5 · Waves (Reels → Reviews) ───────────────────────── */

const wave = (y: number, amp: number, half: number, n: number) =>
  `M0,${y} q${half / 2},${-amp} ${half},0 ` + `t${half},0 `.repeat(n) + `V${H} H0Z`;

export function WaveDivider() {
  return (
    <Frame bg="bg-navy-950">
      <Svg>
        <g className="text-sand" fill="currentColor">
          <g opacity="0.22"><path className="wave-slow" d={wave(86, 22, 240, 16)} /></g>
          <g opacity="0.5"><path className="wave-mid" d={wave(104, 18, 180, 22)} /></g>
          {/* an outrigger boat riding the coast */}
          <g transform="translate(1040 98) scale(1.6)">
            <g className="boat-bob">
              <path d="M-34,0 H34 L26,10 H-26Z" fill="#fbf6ec" />
              <path d="M-20,3 H20" stroke="#f7941d" strokeWidth="2.5" />
              <path d="M-2,0 V-52 L26,-6Z" fill="#f7941d" />
              <path d="M-2,-46 L-22,-6 H-2Z" fill="#ffb457" />
              <path d="M-40,12 H44" stroke="#fbf6ec" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
          <path className="wave-fast" d={wave(124, 14, 150, 26)} />
        </g>
      </Svg>
    </Frame>
  );
}
