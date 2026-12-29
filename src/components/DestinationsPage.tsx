"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { BUSINESS, CATEGORIES, DESTINATIONS, img, type CatId, type Dest } from "@/lib/data";
import { DEST_DETAILS } from "@/lib/destination-details";
import { DISTRICTS, PLACE_DISTRICT } from "@/lib/districts";
import { TOURS } from "@/lib/tours";
import { Backdrop, CatIcon, CategoryTiles } from "./Destinations";
import { Photo, Reveal, SectionLabel, SplitWords } from "./ui";

const DISTRICT_NAME: Record<string, string> = Object.fromEntries(DISTRICTS.map((x) => [x.id, x.name]));

/** the packages whose route passes through any of this destination's places */
const toursFor = (d: Dest) => TOURS.filter((t) => t.stops.some((s) => d.places.includes(s.id)));

const BANNER_ICONS = [
  { n: "sigiriya", cls: "right-2 top-[15%] h-28 w-28 md:right-[4%] md:top-[18%] md:h-56 md:w-56", d: 0 },
  { n: "yala", cls: "right-[31%] top-[26%] hidden h-32 w-32 md:block", d: 0.6 },
  { n: "mirissa", cls: "right-[14%] bottom-[8%] hidden h-44 w-44 md:block", d: 1.2 },
  { n: "ella", cls: "right-[36%] bottom-[14%] hidden h-28 w-28 md:block", d: 1.8 },
  { n: "sinharaja", cls: "right-[1%] bottom-[34%] hidden h-28 w-28 lg:block", d: 2.4 },
];

function DetailCard({ d, i }: { d: Dest; i: number }) {
  const tours = toursFor(d);
  const info = DEST_DETAILS[d.name];
  const districts = [...new Set(d.places.map((id) => DISTRICT_NAME[PLACE_DISTRICT[id]]).filter(Boolean))];
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_30px_60px_-36px_rgba(10,35,82,0.55)] md:flex-row"
    >
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden md:aspect-auto md:min-h-[22rem] md:w-[38%]">
        {d.photo2 ? (
          <div className="absolute inset-0 grid grid-cols-2 gap-1 md:grid-cols-1 md:grid-rows-2">
            <Photo src={img(d.photo, 1000)} alt={d.name.split(" & ")[0]} position={d.pos} className="relative h-full overflow-hidden" />
            <Photo src={img(d.photo2, 1000)} alt={d.name.split(" & ")[1] ?? d.name} position={d.pos2} className="relative h-full overflow-hidden" />
          </div>
        ) : (
          <Photo src={img(d.photo, 1000)} alt={d.name} position={d.pos} className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
        {districts.length > 0 && (
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-navy-900 backdrop-blur-md">
            <svg viewBox="0 0 16 16" className="h-3 w-3 text-ocean" fill="currentColor" aria-hidden><path d="M8 0a5 5 0 0 0-5 5c0 3.6 5 11 5 11s5-7.4 5-11a5 5 0 0 0-5-5zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" /></svg>
            {districts.join(" · ")} {districts.length > 1 ? "Districts" : "District"}
          </span>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/destinations/${d.places[0]}.webp`}
          alt=""
          width={104}
          height={104}
          loading="lazy"
          className="pointer-events-none absolute bottom-2 right-3 h-24 w-24 drop-shadow-[0_10px_10px_rgba(10,35,82,0.45)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-2"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-6 md:p-8 lg:p-9">
        <h3 className="font-display text-2xl font-semibold leading-tight text-navy-900 md:text-3xl">{d.name}</h3>
        <p className="mt-2 text-[0.98rem] leading-relaxed text-navy-900/70">{info.about}</p>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl bg-ocean/[0.08] p-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-ocean">Places to see</h4>
            <ul className="mt-2.5 space-y-1.5">
              {info.see.map((x) => (
                <li key={x} className="flex gap-2.5 text-[0.92rem] leading-snug text-navy-900/85">
                  <span aria-hidden className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-ocean" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-sun/[0.12] p-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-700">Things to do</h4>
            <ul className="mt-2.5 space-y-1.5">
              {info.do.map((x) => (
                <li key={x} className="flex gap-2.5 text-[0.92rem] leading-snug text-navy-900/85">
                  <span aria-hidden className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          {info.note && (
            <div className="rounded-2xl bg-navy-900/[0.05] p-4 text-sm leading-snug text-navy-900/85 md:col-span-2">
              <h4 className="mb-1 text-[11px] font-bold uppercase tracking-[0.2em] text-navy-900/60">Good to know</h4>
              {info.note}
            </div>
          )}
        </div>

        <div className="mt-auto mt-6 border-t border-navy-900/10 pt-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-navy-900/50">
            {tours.length ? `On ${tours.length} ${tours.length === 1 ? "tour" : "tours"}` : "Ask us to add it to your trip"}
          </p>
          {tours.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {tours.map((t) => (
                <li key={t.slug}>
                  <Link href="/#tours" className="inline-block rounded-full bg-navy-900/[0.06] px-2.5 py-1 text-xs font-semibold text-navy-900/80 transition-colors hover:bg-sun hover:text-navy-950">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function DestinationsPage() {
  // the first category is open when the page loads; a link such as /destinations#coastal opens that one instead
  const [active, setActive] = useState<CatId>(CATEGORIES[0].id);

  useEffect(() => {
    const fromHash = (scroll: boolean) => {
      const id = window.location.hash.slice(1) as CatId;
      if (!CATEGORIES.some((c) => c.id === id)) return;
      setActive(id);
      if (scroll) requestAnimationFrame(() => document.getElementById("categories")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    };
    fromHash(true);
    const onHash = () => fromHash(false);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const pick = (id: CatId) => {
    setActive(id);
    history.replaceState(null, "", `#${id}`);
  };
  const cat = CATEGORIES.find((c) => c.id === active)!;
  const ci = CATEGORIES.indexOf(cat);
  const members = DESTINATIONS.filter((d) => d.cats.includes(active));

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
            {DESTINATIONS.length} destinations across six kinds of trip, from ancient capitals to cloud forest. Choose a kind of trip to see its places in detail, and where each fits in our tours.
          </motion.p>
        </div>
      </section>

      {/* the destinations, grouped by category, over a background that follows the category you are reading */}
      <section id="all-destinations" className="relative text-navy-900">
        <div aria-hidden className="pointer-events-none sticky top-0 -mb-[100svh] h-[100svh]">
          <Backdrop cat={active} dots={[]} island={false} />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pb-28 pt-14 md:px-8 md:pb-40 md:pt-20">
          <div id="categories" className="scroll-mt-28">
            <CategoryTiles active={active} onPick={pick} layoutId="all-dest-tile" />
          </div>

          {/* only the chosen category's places are shown; the others stay hidden until their tile is clicked */}
          <div className="mt-10 md:mt-14">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                role="tabpanel"
                aria-labelledby={`${active}-title`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <header className="rounded-[1.75rem] border border-white/60 bg-white/55 p-6 shadow-[0_30px_60px_-40px_rgba(10,35,82,0.5)] backdrop-blur-xl md:flex md:items-center md:gap-6 md:p-8">
                  <div className="flex items-center gap-4 md:gap-6">
                    <span className="font-display text-5xl font-semibold text-navy-900/20 md:text-6xl">{String(ci + 1).padStart(2, "0")}</span>
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-navy-900 text-sun">
                      <CatIcon id={cat.id} className="h-6 w-6" />
                    </span>
                    <span className="ml-auto rounded-full bg-navy-900/[0.07] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-navy-900/70 md:hidden">
                      {members.length} {members.length === 1 ? "place" : "places"}
                    </span>
                  </div>
                  <div className="mt-4 min-w-0 flex-1 md:mt-0">
                    <h2 id={`${cat.id}-title`} className="font-display text-3xl font-semibold leading-tight md:text-4xl">{cat.title}</h2>
                    <p className="mt-1 max-w-2xl text-navy-900/70">{cat.blurb}</p>
                  </div>
                  <span className="hidden shrink-0 rounded-full bg-navy-900/[0.07] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-navy-900/70 md:inline-block">
                    {members.length} {members.length === 1 ? "place" : "places"}
                  </span>
                </header>

                {/* one detail card for each destination */}
                <div className="mt-6 grid gap-6 md:mt-8 md:gap-8">
                  {members.map((d, i) => <DetailCard key={d.name} d={d} i={i} />)}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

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
