"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { HERO } from "@/lib/data";
import { Magnetic, SplitWords } from "./ui";
import { Logo } from "./Navbar";

const CHOICE = "rozena-sound"; // remembered for the visit: "on" or "off"
const remembered = () => {
  try {
    return sessionStorage.getItem(CHOICE);
  } catch {
    return null;
  }
};
const remember = (v: string) => {
  try {
    sessionStorage.setItem(CHOICE, v);
  } catch {}
};

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [needsTap, setNeedsTap] = useState(false);
  const [gate, setGate] = useState(false);
  const enterBtn = useRef<HTMLButtonElement>(null);
  const declined = useRef(false); // "continue without sound" must not be undone by the very click that chose it

  // Start with sound. Browsers only allow that after a click or tap on the page, so if the
  // first attempt is refused we play silently and switch the sound on at the first interaction.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    let cancelled = false;
    v.muted = false;
    v.volume = 0.8;
    v.play().then(
      () => !cancelled && setMuted(false),
      () => {
        if (cancelled) return;
        v.muted = true;
        v.play().catch(() => {});
        setMuted(true);
        const choice = remembered();
        if (choice === "off") return; // they already chose silence this visit
        setNeedsTap(true);
        if (!choice) setGate(true); // first time here: ask once, with a real click
      },
    );
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!needsTap) return;
    // only gestures that browsers count as "activation" can switch sound on, so listen for those
    const unlock = () => {
      const v = videoRef.current;
      if (!v || declined.current) return;
      v.muted = false;
      v.play().then(
        () => {
          setMuted(false);
          setNeedsTap(false);
        },
        () => {
          v.muted = true; // not a real activation: keep waiting for the next one
          v.play().catch(() => {});
        },
      );
    };
    const evs = ["click", "touchend", "keydown", "pointerup"] as const;
    evs.forEach((e) => window.addEventListener(e, unlock, { passive: true }));
    return () => evs.forEach((e) => window.removeEventListener(e, unlock));
  }, [needsTap]);

  // the film (and its sound) only plays while the hero is on screen and the tab is open
  useEffect(() => {
    const v = videoRef.current;
    const el = v?.parentElement;
    if (!v || !el) return;
    let visible = true;
    const sync = () => (visible && !document.hidden ? v.play().catch(() => {}) : v.pause());
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    }, { threshold: 0.15 });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  // while the welcome screen is up the page stays put and Esc means "no sound"
  useEffect(() => {
    if (!gate) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    enterBtn.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && skipSound();
    window.addEventListener("keydown", esc);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", esc);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gate]);

  const enterWithSound = () => {
    const v = videoRef.current;
    if (!v) return setGate(false);
    v.muted = false;
    v.currentTime = 0;
    v.play().then(
      () => {
        setMuted(false);
        setNeedsTap(false);
        setGate(false);
        remember("on");
      },
      () => {
        v.muted = true;
        v.play().catch(() => {});
        setGate(false);
      },
    );
  };
  const skipSound = () => {
    declined.current = true;
    setNeedsTap(false);
    setGate(false);
    remember("off");
  };

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    setNeedsTap(false);
    remember(v.muted ? "off" : "on");
    if (v.paused) v.play().catch(() => {});
  };

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative isolate h-[100svh] min-h-[640px] overflow-hidden grain">
      {/* media layer */}
      <motion.div style={{ scale }} className="absolute inset-0 -z-20 bg-gradient-to-br from-navy-900 via-navy-950 to-ocean/40">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={HERO.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={HERO.video}
          poster={HERO.poster}
          autoPlay
          loop
          playsInline
          preload="auto"
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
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
            <button
              onClick={toggleSound}
              aria-pressed={!muted}
              aria-label={muted ? "Turn the sound on" : "Turn the sound off"}
              className={`group inline-flex items-center gap-3 rounded-full border py-2.5 pl-3 pr-5 text-sm font-semibold backdrop-blur transition ${
                muted ? "border-white/35 bg-white/10 text-white hover:bg-white/20" : "border-sun/60 bg-sun/15 text-white hover:bg-sun/25"
              } ${needsTap ? "animate-pulse" : ""}`}
            >
              <span className={`grid h-8 w-8 place-items-center rounded-full ${muted ? "bg-white/15" : "bg-sun text-navy-950"}`}>
                {muted ? (
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M3 8v4h3l4 3.5v-11L6 8H3Z" fill="currentColor" stroke="none" />
                    <path d="m13.5 7.5 4 5m0-5-4 5" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M3 8v4h3l4 3.5v-11L6 8H3Z" fill="currentColor" stroke="none" />
                    <path d="M13 7.2a4 4 0 0 1 0 5.6M15.3 5a7 7 0 0 1 0 10" />
                  </svg>
                )}
              </span>
              {muted ? (needsTap ? "Tap for sound" : "Unmute") : "Mute"}
            </button>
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
        <span>● {HERO.caption}</span>
        <span className="hidden items-center gap-3 sm:flex">
          Scroll
          <span className="relative block h-10 w-px overflow-hidden bg-white/25">
            <span className="absolute inset-0 bg-sun" style={{ animation: "scrollcue 1.8s ease-in-out infinite" }} />
          </span>
        </span>
      </motion.div>

      {/* portalled to <body> so it sits above the navbar */}
      {typeof document !== "undefined" &&
        createPortal(
      <AnimatePresence>
        {gate && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.7 } }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[70] grid place-items-center bg-navy-950/60 px-6 backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16, transition: { duration: 0.5 } }}
              transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex max-w-2xl flex-col items-center text-center"
            >
              <Logo large />
              <p className="mt-10 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-sun-light">
                <span className="h-px w-8 bg-sun" /> Welcome to Sri Lanka <span className="h-px w-8 bg-sun" />
              </p>
              <h2 className="mt-5 text-balance font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
                See the island, <span className="italic text-sun">hear</span> it too
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/75">Our welcome film is best with the sound on.</p>
              <button
                ref={enterBtn}
                onClick={enterWithSound}
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-sun px-9 py-4 text-base font-bold text-navy-950 shadow-xl shadow-sun/30 transition hover:bg-sun-light"
              >
                <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M3 8v4h3l4 3.5v-11L6 8H3Z" fill="currentColor" stroke="none" />
                  <path d="M13 7.2a4 4 0 0 1 0 5.6M15.3 5a7 7 0 0 1 0 10" />
                </svg>
                Enter with sound
              </button>
              <button onClick={skipSound} className="mt-5 text-sm font-semibold text-white/60 underline-offset-4 transition hover:text-white hover:underline">
                Continue without sound
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
