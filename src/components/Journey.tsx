"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { SectionLabel, SplitWords } from "./ui";

const STOPS = [
  { name: "Kandy", note: "Temples and Kandyan dance", t: 0.04 },
  { name: "Ella", note: "Trains, tea and hill walks", t: 0.36 },
  { name: "Yala", note: "Dawn safari", t: 0.66 },
  { name: "South Coast", note: "Beaches and whales", t: 0.97 },
];

const PATH = "M 80 60 C 420 40, 520 200, 300 280 S 80 420, 380 500 S 640 640, 520 760";

export default function Journey() {
  const ref = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.55"] });
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [pts, setPts] = useState<{ name: string; x: number; y: number; dx: number; dy: number }[]>([]);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    setPts(
      STOPS.map((s, i) => {
        const pt = path.getPointAtLength(s.t * len);
        return { name: s.name, x: pt.x, y: pt.y, dx: i === STOPS.length - 1 ? -185 : 24, dy: 8 };
      }),
    );
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const path = pathRef.current;
    const plane = planeRef.current;
    if (!path || !plane) return;
    const len = path.getTotalLength();
    const at = Math.max(0, Math.min(1, p)) * len;
    const pt = path.getPointAtLength(at);
    const ahead = path.getPointAtLength(Math.min(len, at + 4));
    const angle = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
    plane.setAttribute("transform", `translate(${pt.x} ${pt.y}) rotate(${angle})`);
  });

  return (
    <section id="journey" ref={ref} className="relative overflow-hidden bg-navy-900 py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionLabel>Your journey</SectionLabel>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
            <SplitWords text="One island, a thousand routes" italic={["routes"]} />
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-white/75">
            Here is one way a trip can flow, from the hills of Kandy to the southern shore. Yours will be different,
            because every Rozena itinerary is built around you.
          </p>
          <ol className="mt-10 space-y-5">
            {STOPS.map((s, i) => (
              <motion.li
                key={s.name}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="flex items-baseline gap-4"
              >
                <span className="font-display text-3xl font-semibold text-sun">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block text-xl font-bold">{s.name}</span>
                  <span className="text-sm text-white/60">{s.note}</span>
                </span>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <svg viewBox="0 0 700 820" className="h-auto w-full" role="img" aria-label="Illustrated route from Kandy to the south coast">
            <defs>
              <linearGradient id="route" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f7941d" />
                <stop offset="1" stopColor="#3fc4c0" />
              </linearGradient>
            </defs>
            <path d={PATH} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
            <motion.path
              ref={pathRef}
              d={PATH}
              fill="none"
              stroke="url(#route)"
              strokeWidth="6"
              strokeLinecap="round"
              style={{ pathLength: draw }}
            />
            {pts.map((p) => (
              <g key={p.name}>
                <circle cx={p.x} cy={p.y} r="12" fill="#061733" stroke="#fff" strokeWidth="3" />
                <circle cx={p.x} cy={p.y} r="4" fill="#3fc4c0" />
                <text x={p.x + p.dx} y={p.y + p.dy} fill="#fff" fontSize="24" fontWeight="700" fontFamily="var(--font-sans)">
                  {p.name}
                </text>
              </g>
            ))}
            <g ref={planeRef} transform="translate(80 60)">
              <circle r="26" fill="#f7941d" opacity="0.2" />
              <path d="M18 0 -14 -12 -8 0 -14 12Z" fill="#f7941d" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}

