"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ACTIVITIES } from "@/lib/activities";
import { ICONS } from "./ActivityIcons";
import { Reveal } from "./ui";

const N = ACTIVITIES.length;
const pad = (n: number) => String(n).padStart(2, "0");

const Arrow = ({ dir }: { dir: 1 | -1 }) => (
  <svg viewBox="0 0 24 24" className={`h-5 w-5 ${dir < 0 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/** A gallery stage and a film rail: the picture in focus is shown whole (never cropped or stretched),
    on a blurred copy of itself, and every activity is one tap away on the rail underneath. */
export default function Activities() {
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);

  /* slow autoplay: one activity every few seconds, looping; it backs off whenever the visitor takes over */
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const activeRef = useRef(0);
  const hover = useRef(false);
  const resumeAt = useRef(0);
  const swipe = useRef(0);
  const bump = () => {
    resumeAt.current = Date.now() + 7000;
  };

  const go = useCallback((i: number) => {
    const n = Math.max(0, Math.min(N - 1, i));
    activeRef.current = n;
    setActive(n);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    if (root.current) io.observe(root.current);
    return () => {
      mq.removeEventListener("change", on);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!playing || !inView || reduced) return;
    const id = window.setInterval(() => {
      if (hover.current || document.hidden || Date.now() < resumeAt.current) return;
      go(activeRef.current >= N - 1 ? 0 : activeRef.current + 1);
    }, 5000);
    return () => window.clearInterval(id);
  }, [playing, inView, reduced, go]);

  /* keep the chosen thumbnail in the middle of the rail (scrolls the rail only, never the page) */
  useEffect(() => {
    const r = rail.current;
    const t = thumbs.current[active];
    if (!r || !t) return;
    r.scrollTo({ left: t.offsetLeft - (r.clientWidth - t.offsetWidth) / 2, behavior: reduced ? "auto" : "smooth" });
  }, [active, reduced]);

  const onKey = (e: React.KeyboardEvent) => {
    bump();
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1);
    }
  };

  const a = ACTIVITIES[active];
  const Icon = ICONS[a.icon];

  return (
    <section ref={root} id="activities" className="relative overflow-hidden bg-sand pb-24 pt-6 text-navy-900 md:pb-32">
      {/* soft colour wash that follows the activity in focus */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[8%] h-[70%] opacity-[0.18] transition-[background] duration-700"
        style={{
          background: `radial-gradient(60% 70% at 50% 40%, ${a.tone[1]}, transparent 70%)`,
          maskImage: "linear-gradient(to bottom, transparent, #000 30%, #000 65%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 30%, #000 65%, transparent)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal y={24}>
          <div className="flex items-end justify-between gap-6">
            <div className="min-w-0">
              <p className="font-display text-5xl font-semibold leading-none text-navy-950 md:text-6xl">
                {pad(active + 1)}
                <span className="ml-2 text-2xl text-navy-900/30 md:text-3xl">/ {pad(N)}</span>
              </p>
              <p className="mt-3 truncate text-xs font-bold uppercase tracking-[0.22em] text-ocean md:text-sm" aria-live="polite">
                {a.title}
              </p>
            </div>
            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                aria-label={playing ? "Pause automatic scrolling" : "Play automatic scrolling"}
                aria-pressed={!playing}
                onClick={() => setPlaying((p) => !p)}
                className="grid h-12 w-12 place-items-center rounded-full border border-navy-900/20 bg-white text-navy-950 shadow-sm transition hover:-translate-y-0.5 hover:border-sun hover:bg-sun"
              >
                {playing ? (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
                  </svg>
                )}
              </button>
              {([-1, 1] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-label={d < 0 ? "Previous activity" : "Next activity"}
                  disabled={d < 0 ? active === 0 : active === N - 1}
                  onClick={() => {
                    bump();
                    go(active + d);
                  }}
                  className="grid h-12 w-12 place-items-center rounded-full border border-navy-900/20 bg-white text-navy-950 shadow-sm transition hover:-translate-y-0.5 hover:border-sun hover:bg-sun disabled:pointer-events-none disabled:opacity-35"
                >
                  <Arrow dir={d} />
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6 h-1 overflow-hidden rounded-full bg-navy-900/10" aria-hidden>
            <div className="h-full rounded-full bg-gradient-to-r from-ocean to-sun transition-[width] duration-500" style={{ width: `${((active + 1) / N) * 100}%` }} />
          </div>
        </Reveal>
      </div>

      {/* the gallery */}
      <div className="relative mx-auto mt-8 max-w-7xl px-5 md:px-8">
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Activities"
          tabIndex={0}
          onKeyDown={onKey}
          onMouseEnter={() => (hover.current = true)}
          onMouseLeave={() => (hover.current = false)}
          onFocus={bump}
          onTouchStart={(e) => {
            bump();
            swipe.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - swipe.current;
            if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
          }}
          className="relative h-[430px] overflow-hidden rounded-[2rem] bg-navy-950 shadow-[0_30px_60px_-28px_rgba(6,23,51,0.55)] outline-none ring-1 ring-navy-900/10 focus-visible:ring-2 focus-visible:ring-sun sm:h-[500px] md:h-[560px]"
          style={{ background: `linear-gradient(160deg, ${a.tone[0]}, ${a.tone[1]})` }}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={a.id}
              aria-roledescription="slide"
              aria-label={`${active + 1} of ${N}`}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.9, ease: "easeOut" }}
            >
              {a.photo ? (
                <>
                  {/* a soft, blurred copy of the photo fills the stage behind the sharp one */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={a.photo} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-[1.45] object-cover blur-2xl brightness-[0.7] saturate-125" />
                  <div className="absolute inset-x-4 bottom-[8rem] top-4 flex items-center justify-center md:inset-x-8 md:top-8 md:bottom-[8rem]">
                    <motion.img
                      // eslint-disable-next-line @next/next/no-img-element
                      src={a.photo}
                      alt={a.title}
                      decoding="async"
                      initial={{ scale: reduced ? 1 : 1.05 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: reduced ? 0 : 5, ease: "easeOut" }}
                      className="max-h-full max-w-full rounded-2xl object-contain shadow-[0_24px_50px_-18px_rgba(0,0,0,0.7)] ring-1 ring-white/40"
                    />
                  </div>
                </>
              ) : (
                <Icon className="absolute left-1/2 top-[40%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 text-white/90" />
              )}
            </motion.div>
          </AnimatePresence>

          {/* caption plate */}
          <div className="absolute inset-x-3 bottom-3 flex items-center gap-4 rounded-[1.5rem] border border-white/25 bg-navy-950/50 p-3 pr-5 backdrop-blur-xl md:inset-x-5 md:bottom-5 md:p-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sun text-navy-950 shadow-[0_8px_18px_-8px_rgba(247,148,29,0.9)] md:h-14 md:w-14">
              <Icon className="h-7 w-7 md:h-8 md:w-8" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-sun">No. {pad(active + 1)}</p>
              <h3 className="mt-1 font-display text-xl font-semibold leading-snug text-white md:text-2xl">{a.title}</h3>
            </div>
          </div>
        </div>

        {/* film rail */}
        <div ref={rail} className="relative mt-4 flex gap-3 overflow-x-auto pb-3 pt-1 [scrollbar-width:none]" role="tablist" aria-label="Choose an activity">
          {ACTIVITIES.map((x, i) => {
            const on = i === active;
            const TIcon = ICONS[x.icon];
            return (
              <button
                key={x.id}
                ref={(el) => {
                  thumbs.current[i] = el;
                }}
                type="button"
                role="tab"
                aria-selected={on}
                aria-label={x.title}
                onClick={() => {
                  bump();
                  go(i);
                }}
                className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-xl transition duration-300 md:h-20 md:w-32 ${
                  on ? "scale-105 opacity-100 ring-2 ring-sun ring-offset-2 ring-offset-sand" : "opacity-60 hover:opacity-100"
                }`}
                style={{ background: `linear-gradient(160deg, ${x.tone[0]}, ${x.tone[1]})` }}
              >
                {x.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={x.photo} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" style={{ objectPosition: x.pos }} />
                ) : (
                  <TIcon className="mx-auto h-9 w-9 text-white/90" />
                )}
                <span className="absolute bottom-1 left-1.5 text-[0.6rem] font-bold tracking-[0.18em] text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">{pad(i + 1)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* every activity, in detail, on its own page */}
      <Reveal y={24}>
        <div className="flex justify-center px-5">
          <Link
            href="/activities"
            className="group inline-flex items-center gap-4 rounded-full bg-navy-900 py-2 pl-8 pr-2 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-[0_20px_40px_-18px_rgba(10,35,82,0.8)] transition-colors duration-300 hover:bg-sun hover:text-navy-950"
          >
            See all activities
            <span className="grid h-11 w-11 place-items-center rounded-full bg-sun text-navy-950 transition-colors duration-300 group-hover:bg-navy-900 group-hover:text-sun">
              <svg viewBox="0 0 16 16" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
