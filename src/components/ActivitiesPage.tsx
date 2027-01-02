"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ACTIVITIES, ACTIVITY_GROUPS, type Activity, type ActivityGroup } from "@/lib/activities";
import { ICONS } from "./ActivityIcons";
import { PlanTrigger } from "./PlanModal";
import { Photo, Reveal, SectionLabel, SplitWords } from "./ui";

const BANNER_ICONS = [
  { k: "safari", cls: "right-2 top-[15%] h-28 w-28 md:right-[5%] md:top-[18%] md:h-52 md:w-52", d: 0 },
  { k: "whale", cls: "right-[31%] top-[24%] hidden h-28 w-28 md:block", d: 0.6 },
  { k: "train", cls: "right-[15%] bottom-[8%] hidden h-36 w-36 md:block", d: 1.2 },
  { k: "tea", cls: "right-[37%] bottom-[14%] hidden h-24 w-24 md:block", d: 1.8 },
  { k: "boat", cls: "right-[1%] bottom-[34%] hidden h-24 w-24 lg:block", d: 2.4 },
];

const pad = (n: number) => String(n).padStart(2, "0");

function DetailCard({ a, n, i }: { a: Activity; n: number; i: number }) {
  const Icon = ICONS[a.icon];
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_30px_60px_-36px_rgba(10,35,82,0.55)] md:flex-row"
    >
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden md:aspect-auto md:min-h-[18rem] md:w-[38%]" style={{ background: `linear-gradient(160deg, ${a.tone[0]}, ${a.tone[1]})` }}>
        <div aria-hidden className="absolute inset-0 opacity-[0.13] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        {a.photo ? (
          <>
            <Photo src={a.photo} alt={a.title} position={a.pos} className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${a.tone[0]}cc 0%, transparent 55%)` }} />
            <span className="absolute bottom-4 left-4 grid h-14 w-14 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/45 backdrop-blur-md">
              <Icon className="h-8 w-8" />
            </span>
          </>
        ) : (
          <>
            <div aria-hidden className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20" />
            <div aria-hidden className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25" />
            <Icon className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 text-white/90 transition-transform duration-700 group-hover:scale-110" />
          </>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-[12.5px] font-bold uppercase tracking-[0.2em] text-navy-900 backdrop-blur-md">No. {pad(n)}</span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center p-6 md:p-8 lg:p-10">
        <h3 className="font-display text-2xl font-semibold leading-tight text-navy-900 md:text-3xl">{a.title}</h3>
        <p className="mt-3 flex items-center gap-2 text-[0.8rem] font-bold uppercase tracking-[0.16em] text-ocean">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          {a.where}
        </p>
        <p className="mt-4 text-[1rem] leading-relaxed text-navy-900/75">{a.text}</p>
        <div className="mt-6 h-1 w-24 rounded-full" style={{ background: `linear-gradient(90deg, ${a.tone[0]}, ${a.tone[1]})` }} aria-hidden />
      </div>
    </motion.article>
  );
}

export default function ActivitiesPage() {
  const [group, setGroup] = useState<"all" | ActivityGroup>("all");
  const members = ACTIVITIES.filter((a) => group === "all" || a.group === group);
  const tabs = [{ id: "all" as const, title: "All activities", count: ACTIVITIES.length }, ...ACTIVITY_GROUPS.map((g) => ({ ...g, count: ACTIVITIES.filter((a) => a.group === g.id).length }))];

  return (
    <>
      {/* banner */}
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_30%,rgba(19,156,156,0.35),transparent_60%),radial-gradient(ellipse_at_10%_90%,rgba(247,148,29,0.18),transparent_55%)]" />
        <svg aria-hidden viewBox="0 0 900 900" className="animate-contour absolute -right-56 -top-56 -z-10 h-[56rem] w-[56rem] text-white opacity-[0.07]" fill="none" stroke="currentColor" strokeWidth="1.4">
          {Array.from({ length: 11 }, (_, k) => <circle key={k} cx="450" cy="450" r={60 + k * 38} strokeDasharray={k % 2 ? "2 8" : undefined} />)}
        </svg>
        {BANNER_ICONS.map((b) => {
          const Icon = ICONS[b.k];
          return (
            <span key={b.k} aria-hidden className={`pointer-events-none absolute -z-[5] animate-float text-white/25 ${b.cls}`} style={{ animationDelay: `${b.d}s` }}>
              <Icon className="h-full w-full" />
            </span>
          );
        })}
        <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-40 md:px-8 md:pb-28 md:pt-48">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
            <Link href="/" className="hover:text-sun">Home</Link>
            <span className="text-sun">/</span>
            <span className="text-white">Activities</span>
          </nav>
          <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1] sm:text-6xl md:text-7xl">
            <SplitWords text="Do more than just visit" delay={0.2} italic={["more"]} />
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }} className="mt-6 max-w-xl text-lg text-white/80">
            {ACTIVITIES.length} experiences that combine a rich cultural heritage, breathtaking natural beauty, exciting adventures and beautiful tropical beaches. Pick a kind of experience to see it in detail.
          </motion.p>
        </div>
      </section>

      <section id="all-activities" className="relative bg-sand text-navy-900">
        <div className="relative mx-auto max-w-7xl px-5 pb-28 pt-14 md:px-8 md:pb-40 md:pt-20">
          <div role="tablist" aria-label="Kinds of activity" className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
            {tabs.map((t) => {
              const on = group === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setGroup(t.id)}
                  className={`inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border px-5 py-3 text-sm font-semibold transition ${
                    on ? "border-navy-900 bg-navy-900 text-white shadow-lg shadow-navy-900/20" : "border-navy-900/15 bg-white text-navy-900 hover:border-navy-900/40"
                  }`}
                >
                  {t.title}
                  <span className={`grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-xs font-bold ${on ? "bg-sun text-navy-950" : "bg-navy-900/[0.07] text-navy-900/70"}`}>{t.count}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 md:mt-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={group}
                role="tabpanel"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-6 md:gap-8"
              >
                {members.map((a, i) => (
                  <DetailCard key={a.id} a={a} n={ACTIVITIES.indexOf(a) + 1} i={i} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* closing call to action */}
          <Reveal>
            <div className="relative mt-28 overflow-hidden rounded-[2rem] bg-navy-900 px-8 py-14 text-center text-white md:px-16 md:py-20">
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(247,148,29,0.28),transparent_55%),radial-gradient(ellipse_at_0%_100%,rgba(19,156,156,0.3),transparent_55%)]" />
              <div className="relative">
                <SectionLabel>Plan your trip</SectionLabel>
                <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold leading-tight sm:text-4xl">Found an experience you love? We will build the trip around it.</h2>
                <p className="mx-auto mt-4 max-w-lg text-white/75">At ROZENA TRAVELS, we invite you to explore the island, experience its unique charm and create unforgettable memories along the way.</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <PlanTrigger className="inline-flex items-center rounded-full bg-sun px-7 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-navy-950 transition-colors hover:bg-sun-light">Plan my trip</PlanTrigger>
                  <Link href="/#tours" className="inline-flex items-center rounded-full border border-white/30 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-sun hover:text-sun">
                    View tour packages
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
