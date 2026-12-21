"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import { REELS, type Reel } from "@/lib/data";
import { SectionLabel, SplitWords } from "./ui";

function ReelCard({ r, i }: { r: Reel; i: number }) {
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  const play = () => {
    v.current?.play().then(() => setPlaying(true)).catch(() => {});
  };
  const stop = () => {
    v.current?.pause();
    setPlaying(false);
  };

  return (
    <motion.article
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={play}
      onMouseLeave={stop}
      onTouchStart={() => (playing ? stop() : play())}
      className="group relative aspect-[9/14] w-[72vw] shrink-0 snap-center overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-navy-800 to-ocean/50 sm:w-[340px]"
    >
      {!failed && (
        <video
          ref={v}
          src={r.src}
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/30" />
      <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-black/35 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-widest backdrop-blur">
        <span className={`h-2 w-2 rounded-full ${playing ? "animate-pulse bg-sun" : "bg-white/60"}`} />
        {playing ? "Playing" : "Hover to play"}
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-ocean-light">{r.place}</p>
        <h3 className="mt-1 font-display text-2xl font-semibold leading-tight">{r.title}</h3>
      </div>
    </motion.article>
  );
}

export default function Reels() {
  return (
    <section id="reels" className="relative overflow-hidden bg-navy-950 py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionLabel>The island in motion</SectionLabel>
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
            <SplitWords text="Moments waiting for you" italic={["waiting"]} />
          </h2>
          <p className="max-w-xs text-sm text-white/60">Swipe or scroll sideways. Hover or tap a clip to bring it to life.</p>
        </div>
      </div>
      <div className="no-scrollbar flex snap-x gap-5 overflow-x-auto px-5 pb-4 md:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        {REELS.map((r, i) => (
          <ReelCard key={r.title} r={r} i={i} />
        ))}
      </div>
    </section>
  );
}
