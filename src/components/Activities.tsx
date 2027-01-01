"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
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

export default function Activities() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ x: 0, left: 0, moved: 0 });
  const raf = useRef(0);

  /* slow autoplay: one card every few seconds, looping; it backs off whenever the visitor takes over */
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const activeRef = useRef(0);
  const hover = useRef(false);
  const resumeAt = useRef(0);
  const bump = () => {
    resumeAt.current = Date.now() + 7000;
  };

  const centreOf = (el: HTMLElement) => el.offsetLeft + el.offsetWidth / 2;
  /** where the card in focus sits: the middle of the screen on phones, the first slot on wider screens */
  const focusX = () => {
    const t = track.current;
    const c0 = cards.current[0];
    return t && c0 ? parseFloat(getComputedStyle(t).paddingLeft) + c0.offsetWidth / 2 : 0;
  };

  const update = useCallback(() => {
    const t = track.current;
    if (!t) return;
    const mid = t.scrollLeft + focusX();
    let best = 0;
    let dist = Infinity;
    cards.current.forEach((c, i) => {
      if (!c) return;
      const d = Math.abs(centreOf(c) - mid);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    activeRef.current = best;
    setActive(best);
  }, []);

  const go = useCallback((i: number, smooth = true) => {
    const t = track.current;
    const c = cards.current[Math.max(0, Math.min(N - 1, i))];
    if (!t || !c) return;
    t.scrollTo({ left: centreOf(c) - focusX(), behavior: smooth ? "smooth" : "auto" });
  }, []);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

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

  /* mouse drag; touch and trackpads already scroll natively */
  const onMouseDown = (e: React.MouseEvent) => {
    bump();
    const t = track.current;
    if (!t || e.button !== 0) return;
    drag.current = { x: e.clientX, left: t.scrollLeft, moved: 0 };
    const move = (ev: MouseEvent) => {
      const dx = ev.clientX - drag.current.x;
      drag.current.moved = Math.max(drag.current.moved, Math.abs(dx));
      if (drag.current.moved > 5) {
        setDragging(true);
        t.scrollLeft = drag.current.left - dx;
      }
    };
    const up = () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      if (drag.current.moved > 5) {
        setDragging(false);
        requestAnimationFrame(() => {
          const mid = t.scrollLeft + focusX();
          let best = 0;
          let dist = Infinity;
          cards.current.forEach((c, i) => {
            if (c && Math.abs(centreOf(c) - mid) < dist) {
              dist = Math.abs(centreOf(c) - mid);
              best = i;
            }
          });
          go(best);
        });
      }
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };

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

  return (
    <section ref={root} id="activities" className="relative overflow-hidden bg-sand pb-24 pt-6 text-navy-900 md:pb-32">
      {/* soft colour wash that follows the card in focus */}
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

      {/* the carousel */}
      <div
        ref={track}
        role="region"
        aria-roledescription="carousel"
        aria-label="Activities"
        tabIndex={0}
        onKeyDown={onKey}
        onMouseEnter={() => (hover.current = true)}
        onMouseLeave={() => (hover.current = false)}
        onTouchStart={bump}
        onFocus={bump}
        onMouseDown={onMouseDown}
        onScroll={() => {
          cancelAnimationFrame(raf.current);
          raf.current = requestAnimationFrame(update);
        }}
        data-lenis-prevent-wheel
        className={`relative mt-8 flex items-start gap-5 overflow-x-auto pb-10 pt-4 outline-none [--cw:min(80vw,360px)] [--pl:calc(50%_-_var(--cw)/2)] [scroll-padding-inline-start:var(--pl)] [scrollbar-width:none] pl-[var(--pl)] pr-[calc(50%_-_var(--cw)/2)] md:gap-7 md:[--pl:max(2rem,calc((100%_-_80rem)/2_+_2rem))] md:pr-[calc(100%_-_var(--pl)_-_var(--cw))] [&::-webkit-scrollbar]:hidden ${
          dragging ? "cursor-grabbing select-none" : "cursor-grab snap-x snap-mandatory scroll-smooth"
        }`}
      >
        {ACTIVITIES.map((x, i) => {
          const on = i === active;
          const Icon = ICONS[x.icon];
          return (
            <article
              key={x.title}
              ref={(el) => {
                cards.current[i] = el;
              }}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${N}`}
              onClick={() => {
                if (on || drag.current.moved > 5) return;
                bump();
                go(i);
              }}
              className={`w-[var(--cw)] shrink-0 snap-center origin-top transition duration-500 md:snap-start [filter:drop-shadow(0_26px_34px_rgba(6,23,51,0.16))] ${
                on ? "scale-100 opacity-100" : "scale-[0.94] opacity-70"
              }`}
            >
              {/* arch window */}
              <div className="relative h-[310px] overflow-hidden rounded-t-[999px]" style={{ background: `linear-gradient(160deg, ${x.tone[0]}, ${x.tone[1]})` }}>
                <div className="absolute inset-0 opacity-[0.13] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" aria-hidden />
                <div className="absolute left-1/2 top-[58%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20" aria-hidden />
                <div className="absolute left-1/2 top-[58%] h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25" aria-hidden />
                {x.photo && (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={x.photo}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover"
                      style={{ objectPosition: x.pos }}
                      onError={(e) => (e.currentTarget.style.opacity = "0")}
                    />
                    <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${x.tone[0]}b3 0%, transparent 34%), linear-gradient(to top, ${x.tone[0]}f2 0%, ${x.tone[0]}55 42%, transparent 75%)` }} aria-hidden />
                  </>
                )}
                <span className="absolute left-1/2 top-7 -translate-x-1/2 text-[0.65rem] font-bold uppercase tracking-[0.32em] text-white/80">No. {pad(i + 1)}</span>
                {x.photo ? (
                  <span className="absolute bottom-5 left-1/2 grid h-16 w-16 -translate-x-1/2 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/45 backdrop-blur-md">
                    <Icon className="h-9 w-9" />
                  </span>
                ) : (
                  <Icon className={`absolute left-1/2 top-[58%] h-36 w-36 -translate-x-1/2 -translate-y-1/2 text-white/90 ${on ? "motion-safe:animate-[act-bob_6s_ease-in-out_infinite]" : ""}`} />
                )}
              </div>

              {/* body: just the name, the details live on the activities page */}
              <div className="rounded-b-[1.75rem] bg-white px-6 pb-6 pt-6">
                <h3 className="font-display text-[1.6rem] font-semibold leading-tight text-navy-950">{x.title}</h3>
                <div className="mt-5 h-1 rounded-full" style={{ background: `linear-gradient(90deg, ${x.tone[0]}, ${x.tone[1]})` }} aria-hidden />
              </div>
            </article>
          );
        })}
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
