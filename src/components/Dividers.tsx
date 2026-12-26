"use client";

import { useEffect, useId, useRef } from "react";
import { animate, motion, useInView } from "motion/react";

/**
 * One separator, used between every pair of sections: a dotted flight path that draws itself
 * while a plane flies along it, with the next section's name set on the left.
 * The strip blends smoothly from the colour of the section above to the one below.
 */

const W = 1440;
const H = 200;
const ROUTE = "M-20,150 C150,52 330,184 560,122 S930,40 1130,118 S1360,162 1470,92";
const STOPS = [0.2, 0.42, 0.66, 0.86];
const END = 0.93; // the plane parks just inside the right edge

export const TONES = {
  white: "#ffffff",
  sand: "#fbf6ec",
  navy900: "#0a2352",
  navy950: "#061733",
} as const;
type Tone = keyof typeof TONES;

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function SectionDivider({ from, to, title }: { from: Tone; to: Tone; title: string }) {
  const uid = useId().replace(/:/g, "");
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { once: true, margin: "0px 0px -15% 0px" });
  const path = useRef<SVGPathElement>(null);
  const reveal = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);
  const dots = useRef<(SVGCircleElement | null)[]>([]);

  // place the stop markers on the route once it is in the DOM
  useEffect(() => {
    const p = path.current;
    if (!p) return;
    const L = p.getTotalLength();
    dots.current.forEach((d, i) => {
      if (!d) return;
      const q = p.getPointAtLength(L * STOPS[i]);
      d.setAttribute("cx", q.x.toFixed(1));
      d.setAttribute("cy", q.y.toFixed(1));
    });
  }, []);

  // draw the route, fly the plane, light the stops it passes
  useEffect(() => {
    const p = path.current, rv = reveal.current, pl = plane.current;
    if (!p || !rv || !pl) return;
    const step = (t: number) => {
      rv.style.strokeDashoffset = String(1 - t);
      const L = p.getTotalLength();
      const a = p.getPointAtLength(t * L);
      const b = p.getPointAtLength(Math.min(L, t * L + 1));
      const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      pl.setAttribute("transform", `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
      dots.current.forEach((d, i) => d && (d.style.opacity = t >= STOPS[i] ? "1" : "0.3"));
    };
    if (!inView) return step(0);
    if (reduced()) return step(END);
    const c = animate(0, END, { duration: 3.6, ease: "easeInOut", onUpdate: step });
    return () => c.stop();
  }, [inView]);

  const darkTop = from === "navy900" || from === "navy950";

  return (
    <div
      aria-hidden={false}
      className="relative z-10 -mb-px -mt-8 overflow-hidden sm:-mt-12"
      style={{ background: `linear-gradient(to bottom, ${TONES[from]} 0%, ${TONES[from]} 45%, ${TONES[to]} 100%)` }}
    >
      <div ref={box} className="relative aspect-[1440/200] min-h-[150px] w-full">
        <svg
          aria-hidden
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 block h-full w-full"
          focusable="false"
        >
          <defs>
            <mask id={`m${uid}`}>
              <path ref={reveal} d={ROUTE} pathLength={1} fill="none" stroke="#fff" strokeWidth="16" strokeDasharray="1" strokeDashoffset="1" />
            </mask>
          </defs>
          {/* the planned route, faint */}
          <path d={ROUTE} fill="none" stroke="#7f8ea8" strokeOpacity="0.4" strokeWidth="2.5" strokeDasharray="2 11" strokeLinecap="round" />
          {/* the flown part, orange */}
          <g mask={`url(#m${uid})`}>
            <path ref={path} d={ROUTE} fill="none" stroke="#f7941d" strokeWidth="3" strokeDasharray="2 11" strokeLinecap="round" />
          </g>
          {STOPS.map((_, i) => (
            <circle
              key={i}
              ref={(el) => {
                dots.current[i] = el;
              }}
              r="6.5"
              fill="#fff"
              stroke="#f7941d"
              strokeWidth="3"
              style={{ opacity: 0.3, transition: "opacity .5s" }}
            />
          ))}
          <g ref={plane}>
            <g transform="scale(1.4)">
              <path d="M16,0 L-2,-10 L1,0 L-2,10 Z" fill="#fff" stroke="#0a2352" strokeWidth="1.4" strokeLinejoin="round" />
              <path d="M-4,-4 L-12,-8 L-9,0 L-12,8 L-4,4 Z" fill="#139c9c" />
            </g>
          </g>
        </svg>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-none absolute left-5 top-[12%] font-display text-[1.65rem] font-semibold uppercase leading-none tracking-[0.2em] sm:text-4xl md:left-8 lg:left-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:text-5xl ${
            darkTop ? "text-white" : "text-navy-900"
          }`}
        >
          {title}
        </motion.p>
      </div>
    </div>
  );
}
