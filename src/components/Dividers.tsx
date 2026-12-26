"use client";

import { useEffect, useId, useRef, useState } from "react";
import { animate, motion, useInView } from "motion/react";

/**
 * One separator, used between every pair of sections: a dotted flight path that draws itself
 * while a plane flies along it, with the next section's name set on the left.
 * The strip blends smoothly from the colour of the section above to the one below.
 */

const AMP = 11; // how far the route sways above and below the text line
const STOPS = [0.2, 0.42, 0.66, 0.86];
const END = 0.94; // the plane parks just inside the right edge

/** A gentle wave that runs level with the title, as long as the space beside it. */
const routePath = (w: number, h: number) => {
  const seg = Math.max(120, Math.min(220, w / 3));
  const n = Math.ceil((w + seg) / seg);
  const cy = h / 2;
  return `M-10,${cy} q${seg / 2},${-AMP * 2} ${seg},0 ` + `t${seg},0 `.repeat(n);
};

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
  const lane = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { once: true, margin: "0px 0px -15% 0px" });
  const path = useRef<SVGPathElement>(null);
  const reveal = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);
  const dots = useRef<(SVGCircleElement | null)[]>([]);
  const [size, setSize] = useState({ w: 640, h: 56 });

  // the route is drawn in real pixels so the plane and markers never stretch
  useEffect(() => {
    const el = lane.current;
    if (!el) return;
    const read = () => setSize({ w: Math.round(el.clientWidth), h: Math.round(el.clientHeight) });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const d = routePath(size.w, size.h);
  // place the stop markers on the route
  useEffect(() => {
    const p = path.current;
    if (!p) return;
    const L = p.getTotalLength();
    const visible = Math.min(1, (size.w + 10) / L);
    dots.current.forEach((dot, i) => {
      if (!dot) return;
      const q = p.getPointAtLength(L * visible * STOPS[i]);
      dot.setAttribute("cx", q.x.toFixed(1));
      dot.setAttribute("cy", q.y.toFixed(1));
    });
  }, [d, size.w]);

  // draw the route, fly the plane, light the stops it passes
  useEffect(() => {
    const p = path.current, rv = reveal.current, pl = plane.current;
    if (!p || !rv || !pl) return;
    const L = p.getTotalLength();
    const visible = Math.min(1, (size.w + 10) / L);
    const step = (t: number) => {
      rv.style.strokeDashoffset = String(1 - t * visible);
      const a = p.getPointAtLength(t * visible * L);
      const b = p.getPointAtLength(Math.min(L, t * visible * L + 1));
      const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      pl.setAttribute("transform", `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
      dots.current.forEach((dot, i) => dot && (dot.style.opacity = t >= STOPS[i] ? "1" : "0.3"));
    };
    if (!inView) return step(0);
    if (reduced()) return step(END);
    const c = animate(0, END, { duration: 3.6, ease: "easeInOut", onUpdate: step });
    return () => c.stop();
  }, [inView, d, size.w]);

  const darkTop = from === "navy900" || from === "navy950";

  return (
    <div
      className="relative z-10 -mb-px -mt-8 overflow-hidden [--fade:2rem] sm:-mt-12 sm:[--fade:3rem]"
      style={{
        background: `linear-gradient(to bottom, ${TONES[from]} 0%, ${TONES[from]} 62%, ${TONES[to]} 100%)`,
        // the strip overlaps the section above, so its top edge dissolves into it instead of cutting across
        maskImage: "linear-gradient(to bottom, transparent 0, #000 var(--fade))",
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 var(--fade))",
      }}
    >
      <div ref={box} className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:pb-20 sm:pt-12 md:px-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-7">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className={`shrink-0 font-display text-[1.65rem] font-semibold uppercase leading-none tracking-[0.2em] sm:text-4xl lg:text-5xl ${
              darkTop ? "text-white" : "text-navy-900"
            }`}
          >
            {title}
          </motion.p>

          {/* the route runs level with the title */}
          <div ref={lane} className="relative h-12 w-full sm:h-14 sm:flex-1">
            <svg aria-hidden width={size.w} height={size.h} viewBox={`0 0 ${size.w} ${size.h}`} className="absolute inset-0 block overflow-visible" focusable="false">
              <defs>
                <mask id={`m${uid}`}>
                  <path ref={reveal} d={d} pathLength={1} fill="none" stroke="#fff" strokeWidth="16" strokeDasharray="1" strokeDashoffset="1" />
                </mask>
              </defs>
              <path d={d} fill="none" stroke="#7f8ea8" strokeOpacity="0.4" strokeWidth="2.5" strokeDasharray="2 11" strokeLinecap="round" />
              <g mask={`url(#m${uid})`}>
                <path ref={path} d={d} fill="none" stroke="#f7941d" strokeWidth="3" strokeDasharray="2 11" strokeLinecap="round" />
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
          </div>
        </div>
      </div>
    </div>
  );
}
