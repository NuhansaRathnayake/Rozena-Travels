"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { MOODS } from "@/lib/data";
import { Magnetic, SplitWords } from "./ui";

export default function Hero() {
  const [active, setActive] = useState(0);
  const mood = MOODS[active];
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative isolate h-[100svh] min-h-[640px] overflow-hidden grain">
      {/* media layer */}
      <motion.div style={{ scale }} className="absolute inset-0 -z-20 bg-gradient-to-br from-navy-900 via-navy-950 to-ocean/40">
        <AnimatePresence mode="sync">
          <motion.div
            key={mood.id}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mood.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <video
              key={mood.video}
              className="absolute inset-0 h-full w-full object-cover"
              src={mood.video}
              poster={mood.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/40 to-navy-950/55" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/70 via-transparent to-transparent" />

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-24 pt-28 md:px-8 md:pb-24 md:pt-32"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-6 hidden items-center gap-3 text-xs sm:flex font-semibold uppercase tracking-[0.32em] text-sun-light"
        >
          <span className="h-px w-10 bg-sun" /> Tours from Kandy, Sri Lanka
        </motion.p>

        <h1 className="font-display text-[2.35rem] font-semibold leading-[1] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[5.75rem]">
          <SplitWords text="Explore Sri Lanka," delay={0.4} italic={["Sri", "Lanka"]} />
          <br />
          <SplitWords text="Create Unforgettable Memories" delay={0.75} italic={["Memories"]} />
        </h1>

        <div className="mt-7 grid items-end gap-7 md:mt-10 md:gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="mb-3 text-sm font-semibold text-white/70">How do you want to feel?</p>
            <div className="flex flex-wrap gap-2.5">
              {MOODS.map((m, i) => (
                <button
                  key={m.id}
                  onClick={() => setActive(i)}
                  className={`relative rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                    i === active ? "border-transparent text-navy-950" : "border-white/30 text-white hover:border-white"
                  }`}
                >
                  {i === active && (
                    <motion.span layoutId="mood-pill" className="absolute inset-0 rounded-full bg-sun" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                  )}
                  <span className="relative">{m.label}</span>
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={mood.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="mt-4 max-w-xl text-base leading-relaxed text-white/85 md:text-lg"
              >
                {mood.line}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center gap-4 lg:justify-end">
            <Magnetic>
              <a href="#plan" className="inline-flex items-center gap-2 rounded-full bg-sun px-8 py-4 font-bold text-navy-950 shadow-xl shadow-sun/30 transition hover:bg-sun-light">
                Plan my trip <span aria-hidden>→</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#reels" className="inline-flex items-center gap-3 rounded-full border border-white/40 px-7 py-4 font-semibold text-white backdrop-blur transition hover:bg-white/10">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-[0.6rem] text-navy-950">▶</span>
                Watch the island
              </a>
            </Magnetic>
          </div>
        </div>
      </motion.div>

      <motion.div style={{ opacity: fade }} className="absolute bottom-6 left-5 right-5 flex items-center justify-between text-[0.7rem] uppercase tracking-[0.25em] text-white/60 md:left-8 md:right-8">
        <AnimatePresence mode="wait">
          <motion.span key={mood.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            ● {mood.caption}
          </motion.span>
        </AnimatePresence>
        <span className="hidden items-center gap-3 sm:flex">
          Scroll
          <span className="relative block h-10 w-px overflow-hidden bg-white/25">
            <span className="absolute inset-0 bg-sun" style={{ animation: "scrollcue 1.8s ease-in-out infinite" }} />
          </span>
        </span>
      </motion.div>
    </section>
  );
}
