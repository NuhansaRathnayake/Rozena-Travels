"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { BUSINESS, CATEGORIES, DESTINATIONS, img, type CatId, type Dest } from "@/lib/data";
import { TOURS } from "@/lib/tours";
import { Backdrop, CatIcon } from "./Destinations";
import { Photo, Reveal, SectionLabel, SplitWords } from "./ui";

/** the packages whose route passes through any of this destination's places */
const toursFor = (d: Dest) => TOURS.filter((t) => t.stops.some((s) => d.places.includes(s.id)));

const BANNER_ICONS = [
  { n: "sigiriya", cls: "right-2 top-[15%] h-28 w-28 md:right-[4%] md:top-[18%] md:h-56 md:w-56", d: 0 },
  { n: "yala", cls: "right-[31%] top-[26%] hidden h-32 w-32 md:block", d: 0.6 },
  { n: "mirissa", cls: "right-[14%] bottom-[8%] hidden h-44 w-44 md:block", d: 1.2 },
  { n: "ella", cls: "right-[36%] bottom-[14%] hidden h-28 w-28 md:block", d: 1.8 },
  { n: "sinharaja", cls: "right-[1%] bottom-[34%] hidden h-28 w-28 lg:block", d: 2.4 },
];

function Card({ d, i }: { d: Dest; i: number }) {
  const tours = toursFor(d);
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
      transition={{ duration: 0.5, delay: Math.min(i, 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <div className="relative">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-[0_26px_50px_-30px_rgba(10,35,82,0.6)]">
          <Photo src={img(d.photo, 900)} alt={d.name} position={d.pos} className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/5 to-transparent" />
          <div className="absolute left-4 top-4 flex flex-wrap gap-1.5 pr-4">
            {d.cats.map((id) => (
              <span key={id} className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-navy-900 backdrop-blur-md">
                <CatIcon id={id} className="h-3 w-3 text-ocean" />
                {CATEGORIES.find((c) => c.id === id)!.title}
              </span>
            ))}
          </div>
        </div>
        {/* the illustration sits on the photo's lower edge */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/destinations/${d.places[0]}.webp`}
          alt=""
          width={96}
          height={96}
          loading="lazy"
          className="pointer-events-none absolute -bottom-5 right-4 h-24 w-24 drop-shadow-[0_10px_10px_rgba(10,35,82,0.35)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-2"
        />
      </div>

      <div className="px-2 pt-6">
        <h3 className="font-display text-2xl font-semibold leading-tight text-navy-900">{d.name}</h3>
        <p className="mt-2 max-w-[28ch] text-[0.95rem] leading-relaxed text-navy-900/70">{d.line}</p>
        <div className="mt-4 border-t border-navy-900/10 pt-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-navy-900/50">
            {tours.length ? `On ${tours.length} ${tours.length === 1 ? "tour" : "tours"}` : "Ask us to add it to your trip"}
          </p>
          {tours.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {tours.slice(0, 3).map((t) => (
                <li key={t.slug}>
                  <Link href="/#tours" className="inline-block rounded-full bg-navy-900/[0.06] px-2.5 py-1 text-xs font-semibold text-navy-900/80 transition-colors hover:bg-sun hover:text-navy-950">
                    {t.name}
                  </Link>
                </li>
              ))}
              {tours.length > 3 && <li className="px-1 py-1 text-xs font-semibold text-navy-900/50">+{tours.length - 3} more</li>}
            </ul>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function DestinationsPage() {
  const [filter, setFilter] = useState<CatId | "all">("all");
  const [auto, setAuto] = useState(0);

  // with "All" selected the background walks through the six moods, so the page is never still
  useEffect(() => {
    if (filter !== "all") return;
    const t = setInterval(() => setAuto((a) => (a + 1) % CATEGORIES.length), 9000);
    return () => clearInterval(t);
  }, [filter]);

  const list = useMemo(() => (filter === "all" ? DESTINATIONS : DESTINATIONS.filter((d) => d.cats.includes(filter))), [filter]);
  const mood: CatId = filter === "all" ? CATEGORIES[auto].id : filter;
  const current = filter === "all" ? null : CATEGORIES.find((c) => c.id === filter)!;
  const count = (id: CatId) => DESTINATIONS.filter((d) => d.cats.includes(id)).length;

  const chip = (active: boolean) =>
    `group relative inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors duration-300 ${
      active ? "border-transparent text-white" : "border-navy-900/10 bg-white/60 text-navy-900/80 backdrop-blur-md hover:border-sun hover:bg-sun hover:text-navy-950"
    }`;

  return (
    <>
      {/* banner */}
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_30%,rgba(19,156,156,0.35),transparent_60%),radial-gradient(ellipse_at_10%_90%,rgba(247,148,29,0.18),transparent_55%)]" />
        <svg aria-hidden viewBox="0 0 900 900" className="animate-contour absolute -right-56 -top-56 -z-10 h-[56rem] w-[56rem] text-white opacity-[0.07]" fill="none" stroke="currentColor" strokeWidth="1.4">
          {Array.from({ length: 11 }, (_, k) => <circle key={k} cx="450" cy="450" r={60 + k * 38} strokeDasharray={k % 2 ? "2 8" : undefined} />)}
        </svg>
        {BANNER_ICONS.map((b) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={b.n} src={`/destinations/${b.n}.webp`} alt="" aria-hidden width={224} height={224} className={`pointer-events-none absolute -z-[5] animate-float drop-shadow-[0_18px_22px_rgba(0,0,0,0.45)] ${b.cls}`} style={{ animationDelay: `${b.d}s` }} />
        ))}
        <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-40 md:px-8 md:pb-28 md:pt-48">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
            <Link href="/" className="hover:text-sun">Home</Link>
            <span className="text-sun">/</span>
            <span className="text-white">Destinations</span>
          </nav>
          <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1] sm:text-6xl md:text-7xl">
            <SplitWords text="Every place worth the journey" delay={0.2} italic={["journey"]} />
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }} className="mt-6 max-w-xl text-lg text-white/80">
            Sixteen destinations across six kinds of trip, from ancient capitals to cloud forest. See where each one fits in our tours.
          </motion.p>
        </div>
      </section>

      {/* the list, over a background that changes with the category */}
      <section id="all-destinations" className="relative text-navy-900">
        <div aria-hidden className="pointer-events-none sticky top-0 -mb-[100svh] h-[100svh]">
          <Backdrop cat={mood} dots={[]} island={false} />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pb-28 pt-14 md:px-8 md:pb-40 md:pt-20">
          <div role="tablist" aria-label="Destination categories" className="no-scrollbar -mx-5 flex snap-x gap-2.5 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-0">
            {[{ id: "all" as const, title: "All destinations", n: DESTINATIONS.length }, ...CATEGORIES.map((c) => ({ id: c.id, title: c.title, n: count(c.id) }))].map((c) => {
              const active = filter === c.id;
              return (
                <button key={c.id} role="tab" aria-selected={active} onClick={() => setFilter(c.id)} className={chip(active)}>
                  {active && <motion.span layoutId="all-dest-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} className="absolute inset-0 rounded-full bg-navy-900 shadow-[0_14px_30px_-12px_rgba(10,35,82,0.7)] ring-1 ring-white/10" />}
                  {c.id !== "all" && <span className={`relative transition-colors ${active ? "text-sun" : ""}`}><CatIcon id={c.id} /></span>}
                  <span className="relative whitespace-nowrap">{c.title}</span>
                  <span className={`relative rounded-full px-1.5 py-0.5 text-[10px] font-bold ${active ? "bg-white/15 text-white" : "bg-navy-900/10 text-navy-900/60 group-hover:bg-navy-950/10 group-hover:text-navy-950"}`}>{c.n}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex min-h-[3rem] justify-center text-center">
            <AnimatePresence mode="wait">
              <motion.p key={filter} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="max-w-xl text-balance text-base text-navy-900/70 md:text-lg">
                {current ? current.blurb : "Pick a kind of trip, or browse them all."}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.div layout className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((d, i) => <Card key={d.name} d={d} i={i} />)}
            </AnimatePresence>
          </motion.div>

          {/* closing call to action */}
          <Reveal>
            <div className="relative mt-28 overflow-hidden rounded-[2rem] bg-navy-900 px-8 py-14 text-center text-white md:px-16 md:py-20">
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(247,148,29,0.28),transparent_55%),radial-gradient(ellipse_at_0%_100%,rgba(19,156,156,0.3),transparent_55%)]" />
              <div className="relative">
                <SectionLabel>Plan your trip</SectionLabel>
                <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold leading-tight sm:text-4xl">Found a place you love? We will build the trip around it.</h2>
                <p className="mx-auto mt-4 max-w-lg text-white/75">Tell us which destinations you have in mind and we will tailor the days, the pace and the stays.</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent("Hello Rozena Travels, I would like to plan a trip that includes some of your destinations.")}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full bg-sun px-7 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-navy-950 transition-colors hover:bg-white">
                    Plan on WhatsApp
                  </a>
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
