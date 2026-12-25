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
function Stamp({ tour }: { tour: Tour }) {
  const nights = nightsOf(tour);
  const ring = `${tour.days} DAYS • ${nights} NIGHTS • ${tour.days} DAYS • ${nights} NIGHTS • `;
  return (
    <div className="relative h-[7.75rem] w-[7.75rem] shrink-0 sm:h-36 sm:w-36">
      <div className="absolute inset-0 rounded-full bg-navy-950/55 shadow-xl shadow-black/40 ring-1 ring-white/25 backdrop-blur-md" />
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-[spin_26s_linear_infinite]">
        <defs>
          <path id={`ring-${tour.slug}`} d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
        </defs>
        <text fontSize="8.6" fontWeight="800" letterSpacing="2.1" fill="#f7941d">
          <textPath href={`#ring-${tour.slug}`}>{ring}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-5xl font-semibold leading-none text-white sm:text-6xl">{tour.days}</span>
        <span className="mt-1 text-[0.6rem] font-extrabold uppercase tracking-[0.22em] text-sun">Days</span>
        <span className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-white/75">{nights} Nights</span>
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
      className="absolute top-0 h-full overflow-hidden rounded-[2rem] bg-navy-900 shadow-2xl shadow-black/50 ring-1 ring-white/10"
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
          <p className="font-display text-sm font-semibold tracking-widest text-white/80">
            <span className="text-2xl text-white">{String(i + 1).padStart(2, "0")}</span> / {String(TOURS.length).padStart(2, "0")}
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
    <section id="tours" className="relative overflow-x-clip bg-navy-950 py-28 md:py-36">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-ocean/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-sun/10 blur-[120px]" />
      <div ref={sectionRef} className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel>Tour packages</SectionLabel>
            <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
              <SplitWords text="Nine ways to meet the island" italic={["island"]} />
            </h2>
          </div>
          <Reveal>
            <p className="max-w-sm text-white/70">
              Watch each journey unfold across the island, then open the one that fits. Every itinerary can be customised to your dates and interests.
            </p>
          </Reveal>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <TourMap tour={tour} play={inView} paused={details !== null} onDone={handleDone} />
          </div>

          <div
            className="lg:sticky lg:top-24 lg:col-span-7"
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
                    className={`h-2 rounded-full transition-all duration-500 ${i === index ? "w-9 bg-sun" : "w-2 bg-white/25 hover:bg-white/50"}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => go(index - 1)}
                  aria-label="Previous package"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-lg transition hover:border-sun hover:bg-sun hover:text-navy-950"
                >
                  ←
                </button>
                <button
                  onClick={() => go(index + 1)}
                  aria-label="Next package"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-lg transition hover:border-sun hover:bg-sun hover:text-navy-950"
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
