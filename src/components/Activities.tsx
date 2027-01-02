"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ACTIVITIES } from "@/lib/activities";
import { ICONS } from "./ActivityIcons";
import { Reveal } from "./ui";

const N = ACTIVITIES.length;
const pad = (n: number) => String(n).padStart(2, "0");
const SECONDS = 5.5;

const Arrow = ({ dir }: { dir: 1 | -1 }) => (
  <svg viewBox="0 0 24 24" className={`h-5 w-5 ${dir < 0 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/** An editorial showcase: one large, clear photo beside a numbered index of every activity.
    On phones the index becomes a strip of thumbnails. A thin bar along the photo shows the time
    left before the next activity. */
export default function Activities() {
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const swipe = useRef(0);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const go = useCallback((i: number) => setActive(Math.max(0, Math.min(N - 1, i))), []);
  const next = () => setActive((i) => (i >= N - 1 ? 0 : i + 1));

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

  /* keep the chosen thumbnail centred on the phone strip (scrolls the strip only, never the page) */
  useEffect(() => {
    const r = rail.current;
    const t = thumbs.current[active];
    if (!r || !t) return;
    r.scrollTo({ left: t.offsetLeft - (r.clientWidth - t.offsetWidth) / 2, behavior: reduced ? "auto" : "smooth" });
  }, [active, reduced]);

  const autoplay = playing && !reduced;
  const running = autoplay && inView && !hovered && !focused;

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      go(active + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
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
        className="pointer-events-none absolute inset-x-0 top-[8%] h-[70%] opacity-[0.16] transition-[background] duration-700"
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

      {/* the showcase */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Activities"
        tabIndex={0}
        onKeyDown={onKey}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onTouchStart={(e) => {
          swipe.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - swipe.current;
          if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
        }}
        className="relative mx-auto mt-8 grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-6 px-5 outline-none md:px-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-10"
      >
        {/* photo */}
        <div className="min-w-0">
          <div className="relative h-[340px] overflow-hidden rounded-[2rem] bg-navy-950 shadow-[0_34px_64px_-30px_rgba(6,23,51,0.6)] sm:h-[440px] lg:h-[640px]" style={{ background: `linear-gradient(160deg, ${a.tone[0]}, ${a.tone[1]})` }}>
            <AnimatePresence initial={false}>
              <motion.div
                key={a.id}
                aria-roledescription="slide"
                aria-label={`${active + 1} of ${N}`}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.8, ease: "easeOut" }}
              >
                {a.photo ? (
                  <motion.img
                    // eslint-disable-next-line @next/next/no-img-element
                    src={a.photo}
                    alt={a.title}
                    decoding="async"
                    initial={{ scale: reduced ? 1 : 1.07 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: reduced ? 0 : SECONDS + 1, ease: "easeOut" }}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: a.pos }}
                  />
                ) : (
                  <Icon className="absolute left-1/2 top-[40%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 text-white/90" />
                )}
              </motion.div>
            </AnimatePresence>

            {/* a light fade only behind the caption, so the rest of the picture is untouched */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-navy-950/90 via-navy-950/45 to-transparent lg:h-[42%]" aria-hidden />

            <div className="absolute inset-x-0 bottom-0 flex items-end gap-4 p-5 md:p-8">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sun text-navy-950 shadow-[0_10px_22px_-8px_rgba(247,148,29,0.95)] md:h-16 md:w-16">
                <Icon className="h-7 w-7 md:h-9 md:w-9" />
              </span>
              <div className="min-w-0">
                <p className="text-[0.76rem] font-bold uppercase tracking-[0.32em] text-sun [text-shadow:0_1px_8px_rgba(0,0,0,0.75)]">Activity {pad(active + 1)}</p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold leading-tight text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.5)] md:text-4xl">{a.title}</h3>
              </div>
            </div>

            {/* time until the next activity */}
            {autoplay && (
              <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20" aria-hidden>
                <i
                  key={active}
                  onAnimationEnd={next}
                  className="block h-full origin-left bg-sun"
                  style={{ animation: `act-fill ${SECONDS}s linear forwards`, animationPlayState: running ? "running" : "paused" }}
                />
              </div>
            )}
          </div>

          {/* phone and tablet: thumbnail strip */}
          <div ref={rail} className="mt-4 flex gap-3 overflow-x-auto pb-2 pt-1 [scrollbar-width:none] lg:hidden" role="tablist" aria-label="Choose an activity">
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
                  onClick={() => go(i)}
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
                  <span className="absolute bottom-1 left-1.5 text-[0.72rem] font-bold tracking-[0.18em] text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">{pad(i + 1)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* desktop: numbered index of every activity */}
        <ol className="hidden h-[640px] flex-col gap-1 lg:flex" role="tablist" aria-label="Choose an activity" aria-orientation="vertical">
          {ACTIVITIES.map((x, i) => {
            const on = i === active;
            const RIcon = ICONS[x.icon];
            return (
              <li key={x.id} className="min-h-0 flex-1">
                <button
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => go(i)}
                  className={`group relative flex h-full w-full items-center gap-4 rounded-2xl px-4 text-left transition duration-300 ${
                    on ? "bg-white shadow-[0_18px_34px_-22px_rgba(6,23,51,0.55)]" : "hover:bg-white/60"
                  }`}
                >
                  <span className={`w-7 text-xs font-bold tracking-[0.18em] transition-colors ${on ? "text-sun" : "text-navy-900/35 group-hover:text-navy-900/60"}`}>{pad(i + 1)}</span>
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition duration-300 ${on ? "text-white" : "bg-navy-900/[0.06] text-navy-900/55 group-hover:text-navy-900"}`}
                    style={on ? { background: `linear-gradient(160deg, ${x.tone[0]}, ${x.tone[1]})` } : undefined}
                  >
                    <RIcon className="h-5 w-5" />
                  </span>
                  <span className={`min-w-0 flex-1 truncate font-display text-[1.02rem] leading-none transition-colors ${on ? "font-semibold text-navy-950" : "text-navy-900/65 group-hover:text-navy-950"}`}>{x.title}</span>
                  <span className={`h-5 w-1 rounded-full bg-sun transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`} aria-hidden />
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* every activity, in detail, on its own page */}
      <Reveal y={24}>
        <div className="mt-14 flex justify-center px-5 md:mt-20">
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
