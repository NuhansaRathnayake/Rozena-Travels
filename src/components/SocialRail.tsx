"use client";

import { motion } from "motion/react";
import { SOCIALS } from "@/lib/data";
import { SOCIAL_PATHS } from "@/lib/social-icons";

/** Vertical stack of social tiles. Each tile is a dark glass rounded square that
 *  floats gently; on hover it turns into a glowing teal circle and slides out. */
export default function SocialRail() {
  return (
    <ul
      aria-label="Social media"
      className="pointer-events-auto absolute right-5 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-4 md:right-8 md:gap-5"
    >
      {SOCIALS.map((s, i) => {
        const tile = (
          <>
            {/* teal wash that fills the tile on hover */}
            <span className="absolute inset-0 rounded-[inherit] bg-gradient-to-br from-[#5ff0d8] via-ocean to-[#0e7f84] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            {/* pulse ring */}
            <span className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-ocean/0 transition group-hover:animate-[socialPulse_1.4s_ease-out_infinite]" />
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className="relative h-6 w-6 fill-white transition-colors duration-300 group-hover:fill-navy-950 md:h-7 md:w-7"
            >
              <path d={SOCIAL_PATHS[s.id]} />
            </svg>
          </>
        );
        const cls =
          "group relative grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-navy-950/55 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.7)] backdrop-blur-md transition-[border-radius,box-shadow,border-color] duration-300 hover:rounded-full hover:border-ocean/60 hover:shadow-[0_0_34px_-2px_rgba(19,156,156,0.75)] md:h-14 md:w-14";
        return (
          <motion.li
            key={s.id}
            initial={{ opacity: 0, x: 40, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 1.1 + i * 0.14, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* idle float, offset per tile so they move like a wave */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
            >
              <motion.div whileHover={{ x: -8, scale: 1.12 }} whileTap={{ scale: 0.94 }} transition={{ type: "spring", stiffness: 320, damping: 18 }}>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`Rozena Travels on ${s.label}`} title={s.label} className={cls}>
                    {tile}
                  </a>
                ) : (
                  <span role="img" aria-label={s.label} title={s.label} className={cls}>
                    {tile}
                  </span>
                )}
              </motion.div>
            </motion.div>
          </motion.li>
        );
      })}
    </ul>
  );
}
