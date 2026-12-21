"use client";

import { motion } from "motion/react";
import { REVIEWERS, TRAVELER_PRAISE } from "@/lib/data";
import { Reveal, SectionLabel, SplitWords } from "./ui";

export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-sand py-28 text-navy-900 md:py-40">
      <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
        <div className="flex justify-center">
          <SectionLabel>Traveler reviews</SectionLabel>
        </div>
        <h2 className="font-display text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
          <SplitWords text="Guests keep mentioning their guide" italic={["guide"]} />
        </h2>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-navy-900/75">
            Verified Tripadvisor reviewers praise Roshan, our guide and driver, for his knowledge, careful planning,
            punctuality and friendliness.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {TRAVELER_PRAISE.map((t, i) => (
            <motion.span
              key={t}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 * i, type: "spring", stiffness: 220, damping: 16 }}
              className="rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white shadow-lg"
            >
              ★ {t}
            </motion.span>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {REVIEWERS.map((n, i) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 40, rotate: i % 2 ? 3 : -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.5 : -1.5 }}
              whileHover={{ rotate: 0, y: -6 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, duration: 0.7 }}
              className="rounded-3xl border border-navy-900/10 bg-white p-6 text-left shadow-xl shadow-navy-900/10"
            >
              <div className="text-sun">★★★★★</div>
              <p className="mt-4 font-display text-xl font-semibold">{n}</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ocean">
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden>
                  <path d="M10 0 12.4 2l3.1-.2 1.2 2.9 2.9 1.2-.2 3.1L20 11l-2 2.4.2 3.1-2.9 1.2-1.2 2.9-3.1-.2L10 22l-2.4-2-3.1.2-1.2-2.9L-.6 16l.2-3.1L-2 10.5l2-2.4-.2-3.1 2.9-1.2L3.9.9 7 1.1 10 0Zm-1.3 13.6L14.7 7.5l-1.1-1.1-4.9 4.9-2-2-1.1 1.1 3.1 3.2Z" transform="translate(1 -1) scale(.9)" />
                </svg>
                Verified on Tripadvisor
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
