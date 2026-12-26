"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { img } from "@/lib/data";
import { PLACES, TOURS, nightsOf, type Tour } from "@/lib/tours";
import { Photo, Reveal, SectionLabel, SplitWords } from "./ui";
import TourMap from "./TourMap";
import TourDrawer from "./TourDrawer";

const GAP = 20;
const HOLD_MS = 3200; // pause after the route finishes, before the next card slides in

/** Round stamp with the length of the trip, its ring of text turning slowly. */
/** Minimal day/night badge: a glass capsule with a sun and a moon, split by a hairline. */
function Stamp({ tour }: { tour: Tour }) {
  const nights = nightsOf(tour);
  return (
    <div
      className="flex shrink-0 items-stretch rounded-full border border-white/25 bg-navy-950/45 px-1 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-md"
      aria-label={`${tour.days} days, ${nights} nights`}
    >
      <div className="flex items-center gap-1.5 py-1.5 pl-2 pr-3 sm:gap-2 sm:py-2 sm:pl-2.5 sm:pr-3.5">
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 sm:h-6 sm:w-6 animate-[spin_24s_linear_infinite] text-sun" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
          <circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none" />
          <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3 7 7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7" />
        </svg>
        <div className="leading-none">
          <span className="font-display text-2xl font-semibold text-white sm:text-3xl">{tour.days}</span>
          <span className="mt-1 block text-[0.55rem] font-bold uppercase tracking-[0.24em] text-sun-light">Days</span>
        </div>
      </div>
      <span className="my-2.5 w-px bg-gradient-to-b from-transparent via-white/35 to-transparent" />
      <div className="flex items-center gap-1.5 py-1.5 pl-3 pr-2.5 sm:gap-2 sm:py-2 sm:pl-3.5 sm:pr-3">
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 sm:h-6 sm:w-6 text-white/90" fill="currentColor" aria-hidden>
          <path d="M20.5 14.4A8.5 8.5 0 0 1 9.6 3.5a8.5 8.5 0 1 0 10.9 10.9Z" />
        </svg>
        <div className="leading-none">
          <span className="font-display text-2xl font-semibold text-white sm:text-3xl">{nights}</span>
          <span className="mt-1 block text-[0.55rem] font-bold uppercase tracking-[0.24em] text-white/60">Nights</span>
        </div>
      </div>
    </div>
  );
}

function Card({
  tour,
  i,
  offset,
  cardW,
  active,
  onSelect,
  onDetails,
}: {
  tour: Tour;
  i: number;
  offset: number;
  cardW: number;
  active: boolean;
  onSelect: () => void;
  onDetails: () => void;
}) {
  const near = Math.abs(offset) <= 1;
  const first = PLACES[tour.stops[0].id].name;
  const last = PLACES[tour.stops[tour.stops.length - 1].id].name;
  return (
    <motion.article
      aria-hidden={!active}
      onClick={() => !active && onSelect()}
      className="absolute top-0 h-full overflow-hidden rounded-[2rem] bg-navy-900 shadow-2xl shadow-navy-900/30 ring-1 ring-navy-900/10"
      style={{ width: cardW, left: "50%", marginLeft: -cardW / 2, cursor: active ? "default" : "pointer", pointerEvents: near ? "auto" : "none" }}
      initial={false}
      animate={{
        x: offset * (cardW + GAP),
        scale: active ? 1 : 0.9,
        opacity: active ? 1 : near ? 0.5 : 0,
      }}
      transition={{ duration: 1.15, ease: [0.65, 0, 0.35, 1] }}
    >
      {/* photo, drifting slowly */}
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ scale: active ? 1.16 : 1.04 }}
        transition={{ duration: active ? 22 : 1.2, ease: "linear" }}
      >
        <Photo src={img(tour.photo, 1200)} alt={tour.name} className="h-full w-full" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/10" />
      <div className="absolute inset-0 bg-gradient-to-br from-ocean/25 via-transparent to-sun/15 mix-blend-soft-light" />

      <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <p className="whitespace-nowrap font-display text-xs font-semibold tracking-widest text-white/80 sm:text-sm">
            <span className="text-xl text-white sm:text-2xl">{String(i + 1).padStart(2, "0")}</span> / {String(TOURS.length).padStart(2, "0")}
          </p>
          <Stamp tour={tour} />
        </div>

        <div>
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.28em] text-sun">{tour.subtitle}</p>
          <h3 className="mt-3 font-display text-3xl font-semibold leading-[1.05] text-white sm:text-[2.6rem]">{tour.name}</h3>
          <div className="mt-5 flex flex-wrap gap-2">
            {tour.highlights.map((h) => (
              <span key={h} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[0.7rem] font-semibold text-white/90 backdrop-blur-md">
                {h}
              </span>
            ))}
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-white/70">
            <span className="font-semibold text-white">{first}</span>
            <span className="h-px flex-1 bg-gradient-to-r from-sun to-transparent" />
            <span className="font-semibold text-white">{last}</span>
          </p>
          <button
            tabIndex={active ? 0 : -1}
            onClick={(e) => {
              e.stopPropagation();
              onDetails();
            }}
            className="group mt-6 inline-flex items-center gap-3 rounded-full bg-sun py-3 pl-7 pr-3 text-sm font-extrabold text-navy-950 shadow-lg shadow-sun/30 transition hover:bg-sun-light"
          >
            More Details
            <span className="grid h-8 w-8 place-items-center rounded-full bg-navy-950 text-sun transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Packages() {
  const N = TOURS.length;
  const [index, setIndex] = useState(0);
  const [mapDone, setMapDone] = useState(false);
  const [hover, setHover] = useState(false);
  const [details, setDetails] = useState<Tour | null>(null);
  const [width, setWidth] = useState(640);
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { amount: 0.25 });

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const go = useCallback(
    (to: number) => {
      setMapDone(false);
      setIndex(((to % N) + N) % N);
    },
    [N],
  );

  const holding = hover || details !== null;

  // Move on a few seconds after the route has been drawn.
  useEffect(() => {
    if (!mapDone || holding || !inView) return;
    const t = setTimeout(() => go(index + 1), HOLD_MS);
    return () => clearTimeout(t);
  }, [mapDone, holding, inView, index, go]);

  const handleDone = useCallback(() => setMapDone(true), []);
  const cardW = width < 560 ? width * 0.9 : width * 0.8;
  const tour = TOURS[index];

  return (
    <section id="tours" className="relative overflow-x-clip bg-white py-28 text-navy-950 md:py-36">
      <div ref={sectionRef} className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel>Tour packages</SectionLabel>
            <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.05] text-navy-950 sm:text-5xl lg:text-6xl">
              <SplitWords text="Nine ways to meet the island" italic={["island"]} />
            </h2>
          </div>
          <Reveal>
            <p className="max-w-sm text-navy-900/70">
              Watch each journey unfold across the island, then open the one that fits. Every itinerary can be customised to your dates and interests.
            </p>
          </Reveal>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <TourMap tour={tour} play={inView} paused={details !== null} onDone={handleDone} />
          </div>

          <div
            className="lg:sticky lg:top-24 lg:col-span-6"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            <motion.div
              ref={trackRef}
              className="relative h-[34rem] touch-pan-y select-none overflow-hidden sm:h-[40rem] lg:h-[44rem]"
              onPanEnd={(_, info) => {
                if (info.offset.x < -50) go(index + 1);
                else if (info.offset.x > 50) go(index - 1);
              }}
            >
              {TOURS.map((t, i) => {
                const raw = (((i - index) % N) + N) % N;
                const offset = raw > N / 2 ? raw - N : raw;
                return (
                  <Card
                    key={t.slug}
                    tour={t}
                    i={i}
                    offset={offset}
                    cardW={cardW}
                    active={i === index}
                    onSelect={() => go(i)}
                    onDetails={() => setDetails(t)}
                  />
                );
              })}
            </motion.div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2" role="tablist" aria-label="Choose a package">
                {TOURS.map((t, i) => (
                  <button
                    key={t.slug}
                    role="tab"
                    aria-selected={i === index}
                    aria-label={t.name}
                    onClick={() => go(i)}
                    className={`h-2 rounded-full transition-all duration-500 ${i === index ? "w-9 bg-sun" : "w-2 bg-navy-900/20 hover:bg-navy-900/40"}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => go(index - 1)}
                  aria-label="Previous package"
                  className="grid h-11 w-11 place-items-center rounded-full border border-navy-900/20 text-lg text-navy-900 transition hover:border-sun hover:bg-sun hover:text-navy-950"
                >
                  ←
                </button>
                <button
                  onClick={() => go(index + 1)}
                  aria-label="Next package"
                  className="grid h-11 w-11 place-items-center rounded-full border border-navy-900/20 text-lg text-navy-900 transition hover:border-sun hover:bg-sun hover:text-navy-950"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>{details && <TourDrawer key={details.slug} tour={details} onClose={() => {
              setDetails(null);
              setHover(false);
            }} />}</AnimatePresence>
    </section>
  );
}
