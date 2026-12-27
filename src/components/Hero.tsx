"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { MOODS } from "@/lib/data";
import { Magnetic, SplitWords } from "./ui";

const SLIDES = MOODS;
const FILM = "highlights"; // the showreel plays to its end; the other clips run for DWELL
const DWELL = 9000;

export default function Hero() {
  const [active, setActive] = useState(0);
  const slide = SLIDES[active];
  const isFilm = slide.id === FILM;
  const videoRef = useRef<HTMLVideoElement>(null);
  const progress = useMotionValue(0);
  const next = useCallback(() => setActive((i) => (i + 1) % SLIDES.length), []);
  const prev = useCallback(() => setActive((i) => (i - 1 + SLIDES.length) % SLIDES.length), []);

  // advance the carousel: the showreel when it ends, every other clip after DWELL
  useEffect(() => {
    progress.set(0);
    let raf = 0;
    let last = performance.now();
    let elapsed = 0;
    const tick = (now: number) => {
      elapsed += Math.min(now - last, 100); // a hidden tab doesn't skip ahead
      last = now;
      const v = videoRef.current;
      if (isFilm && v && v.duration > 0 && !(v.paused && elapsed > 4000)) {
        progress.set(Math.min(1, v.currentTime / v.duration));
        if (v.ended) return next();
      } else {
        const limit = isFilm ? DWELL + 3000 : DWELL; // a showreel that never loads moves on
        progress.set(Math.min(1, elapsed / limit));
        if (elapsed >= limit) return next();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, isFilm, next, progress]);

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
            key={slide.id}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <video
              key={slide.video}
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover"
              src={slide.video}
              poster={slide.poster}
              autoPlay
              muted
              loop={!isFilm}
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
            <div className="flex items-center gap-5" role="group" aria-label="Hero videos">
              <div className="flex items-center gap-2">
                {SLIDES.map((sl, i) => (
                  <button
                    key={sl.id}
                    onClick={() => setActive(i)}
                    aria-label={`Show video ${i + 1}: ${sl.caption}`}
                    aria-current={i === active}
                    className="group flex h-8 w-10 items-center sm:w-14"
                  >
                    <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-white/30 transition-[height] group-hover:h-[5px]">
                      {i === active ? (
                        <motion.span style={{ scaleX: progress }} className="absolute inset-0 origin-left rounded-full bg-sun" />
                      ) : (
                        <span className={`absolute inset-0 rounded-full bg-sun transition-opacity ${i < active ? "opacity-100" : "opacity-0"}`} />
                      )}
                    </span>
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                {([["Previous video", prev, "M10 3 5 8l5 5"], ["Next video", next, "m6 3 5 5-5 5"]] as const).map(([label, fn, d]) => (
                  <button
                    key={label}
                    onClick={fn}
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white backdrop-blur transition hover:border-white hover:bg-white/10"
                  >
                    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d={d} />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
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
          <motion.span key={slide.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            ● {slide.caption}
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
