"use client";

import { motion } from "motion/react";
import { SOCIALS } from "@/lib/data";
import { SOCIAL_PATHS } from "@/lib/social-icons";

const SPRING = "ease-[cubic-bezier(0.34,1.56,0.64,1)]"; // soft overshoot

/** Vertical stack of social tiles. On hover the tile stays put as an empty glowing
 *  socket while a golden disc pops out of it toward the page; leaving sinks it back. */
export default function SocialRail() {
  return (
    <ul
      aria-label="Social media"
      className="pointer-events-auto absolute right-5 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-4 md:right-8 md:gap-5"
    >
      {SOCIALS.map((s, i) => {
        const inner = (
          <>
            {/* the socket: dark glass tile, lights up golden on hover */}
            <span className="absolute inset-0 rounded-2xl border border-white/20 bg-white/10 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl transition-all duration-500 group-hover:border-sun/60 group-hover:bg-gradient-to-l group-hover:from-sun/35 group-hover:via-sun/10 group-hover:to-transparent group-hover:shadow-[0_0_30px_-4px_rgba(247,148,29,0.65)] group-focus-visible:border-sun/60" />
            {/* resting icon, fades as the disc leaves */}
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className="relative h-6 w-6 fill-white transition duration-300 group-hover:scale-75 group-hover:opacity-0 group-focus-visible:opacity-0 md:h-7 md:w-7"
            >
              <path d={SOCIAL_PATHS[s.id]} />
            </svg>
            {/* the disc that pops out */}
            <span
              className={`pointer-events-none absolute inset-0 grid scale-75 place-items-center rounded-full bg-gradient-to-br from-sun-light via-sun to-[#e07f0c] opacity-0 shadow-[0_0_34px_2px_rgba(247,148,29,0.7)] transition duration-500 ${SPRING} group-hover:-translate-x-9 group-hover:scale-110 group-hover:opacity-100 group-focus-visible:-translate-x-9 group-focus-visible:scale-110 group-focus-visible:opacity-100 md:group-hover:-translate-x-11 md:group-focus-visible:-translate-x-11`}
            >
              <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6 fill-navy-950 md:h-7 md:w-7">
                <path d={SOCIAL_PATHS[s.id]} />
              </svg>
            </span>
          </>
        );
        const cls = "group relative grid h-12 w-12 cursor-pointer place-items-center outline-none md:h-14 md:w-14";
        return (
          <motion.li
            key={s.id}
            initial={{ opacity: 0, x: 40, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 1.1 + i * 0.14, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {s.url ? (
              <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`Rozena Travels on ${s.label}`} title={s.label} className={cls}>
                {inner}
              </a>
            ) : (
              <span role="img" aria-label={s.label} title={s.label} className={cls}>
                {inner}
              </span>
            )}
          </motion.li>
        );
      })}
    </ul>
  );
}
