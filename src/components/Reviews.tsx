"use client";

import { motion } from "motion/react";
import { TESTIMONIALS, TRAVELER_PRAISE } from "@/lib/data";
import { SOCIAL_PATHS } from "@/lib/social-icons";
import { PlanTrigger } from "./PlanModal";
import { Reveal, SectionLabel, SplitWords } from "./ui";

const initials = (n: string) => n.replace(/[^A-Za-z ]/g, "").split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
const TONES: [string, string][] = [
  ["#0a2352", "#139c9c"],
  ["#5a1230", "#f7941d"],
  ["#0b3d2e", "#3aa87a"],
  ["#1a1446", "#8a6fd1"],
];

const Trip = () => (
  <svg viewBox="0 0 24 24" className="h-[1.15em] w-[1.15em]" fill="currentColor" aria-hidden>
    <path d={SOCIAL_PATHS.tripadvisor} />
  </svg>
);

export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-sand py-24 text-navy-900 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] lg:gap-16">
        {/* intro */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionLabel>Traveler reviews</SectionLabel>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] sm:text-5xl">
            <SplitWords text="Guests keep mentioning their guide" italic={["guide"]} />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-navy-900/75">
              Verified Tripadvisor reviewers praise Roshan, our guide and driver, for his knowledge, careful planning,
              punctuality and friendliness.
            </p>

            <div className="mt-8 flex items-center gap-4 rounded-2xl bg-navy-950 p-5 text-white shadow-[0_24px_44px_-24px_rgba(6,23,51,0.7)]">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-sun text-navy-950 text-2xl">
                <Trip />
              </span>
              <div>
                <p className="font-display text-xl font-semibold leading-tight">{TESTIMONIALS.length} verified reviews</p>
                <p className="mt-1 text-sm text-white/65">Posted on Tripadvisor by travellers who toured with Roshan</p>
              </div>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2.5">
              {TRAVELER_PRAISE.map((t) => (
                <li key={t} className="rounded-full border border-navy-900/15 bg-white px-4 py-2 text-sm font-semibold text-navy-900">
                  {t}
                </li>
              ))}
            </ul>

            <PlanTrigger className="mt-9 inline-flex items-center gap-3 rounded-full bg-navy-900 py-2 pl-7 pr-2 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-[0_20px_40px_-18px_rgba(10,35,82,0.8)] transition-colors duration-300 hover:bg-sun hover:text-navy-950">
              Plan my trip
              <span className="grid h-10 w-10 place-items-center rounded-full bg-sun text-navy-950">
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </PlanTrigger>
          </Reveal>
        </div>

        {/* testimonials */}
        <ul className="grid gap-5 sm:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <motion.li
              key={t.name}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: 0.08 * i, duration: 0.7, ease: "easeOut" }}
              className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-navy-900/10 bg-white p-7 shadow-[0_26px_50px_-32px_rgba(6,23,51,0.45)] transition-transform duration-500 hover:-translate-y-1.5`}
            >
              <span className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[9rem] leading-none text-sun/20" aria-hidden>
                &rdquo;
              </span>
              <span className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${TONES[i][0]}, ${TONES[i][1]})` }} aria-hidden />

              <p className="relative text-xs font-bold uppercase tracking-[0.22em] text-ocean">{t.title}</p>
              <blockquote className="relative mt-4 font-display text-xl font-medium leading-snug text-navy-950 md:text-[1.35rem]">
                &ldquo;{t.quote}&rdquo;
                {t.extra && <span className="mt-3 block text-lg italic text-navy-900/65">&ldquo;{t.extra}&rdquo;</span>}
              </blockquote>

              <footer className="relative mt-auto flex items-center gap-4 pt-7">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-sm font-bold text-white" style={{ background: `linear-gradient(160deg, ${TONES[i][0]}, ${TONES[i][1]})` }}>
                  {initials(t.name)}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-lg font-semibold leading-tight">{t.name}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ocean">
                    <Trip />
                    Verified on Tripadvisor
                  </p>
                  {t.trip && <p className="mt-1 text-xs font-medium text-navy-900/60">{t.trip}</p>}
                </div>
              </footer>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
