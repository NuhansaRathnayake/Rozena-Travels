"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { PACKAGES, img, type Pkg } from "@/lib/data";
import { Photo, Reveal, SectionLabel, SplitWords } from "./ui";

function Card({ p, i }: { p: Pkg; i: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const my = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const rotY = useTransform(mx, [-0.5, 0.5], [-9, 9]);
  const rotX = useTransform(my, [-0.5, 0.5], [9, -9]);

  return (
    <motion.a
      ref={ref}
      href="#plan"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="group relative block aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-navy-900 shadow-2xl shadow-black/40"
    >
      <Photo
        src={img(p.photo, 900)}
        alt={p.name}
        className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />
      <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] backdrop-blur-md">
        {p.tag}
      </span>
      <span className="absolute right-5 top-5 font-display text-5xl font-semibold text-white/25">
        {String(i + 1).padStart(2, "0")}
      </span>
      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="font-display text-2xl font-semibold leading-tight text-white md:text-[1.7rem]">{p.name}</h3>
        <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <p className="pt-3 text-sm leading-relaxed text-white/80">{p.blurb}</p>
          </div>
        </div>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-sun">
          Ask about this tour
          <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
        </span>
      </div>
    </motion.a>
  );
}

export default function Packages() {
  return (
    <section id="tours" className="relative bg-navy-950 py-28 md:py-40">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-ocean/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-sun/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel>Tour packages</SectionLabel>
            <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
              <SplitWords text="Nine ways to meet the island" italic={["island"]} />
            </h2>
          </div>
          <Reveal>
            <p className="max-w-sm text-white/70">
              Every itinerary can be customised. Tell us your dates and interests and we will shape the tour around you.
            </p>
          </Reveal>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PACKAGES.map((p, i) => (
            <Card key={p.name} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
