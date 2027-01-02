"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { BUSINESS, img } from "@/lib/data";
import { PLACES, nightsOf, type Tour } from "@/lib/tours";
import { Photo } from "./ui";

const ICON = {
  pin: "M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  spark: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Zm7 12 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z",
  bed: "M3 18v-6.5A2.5 2.5 0 0 1 5.5 9H11a3 3 0 0 1 3 3v1h5a2 2 0 0 1 2 2v3M3 15h18M3 18v2M21 18v2M7 9.5a1.5 1.5 0 1 0 0-.01",
};

function Label({ icon, text, tone }: { icon: string; text: string; tone: string }) {
  return (
    <p className={`flex shrink-0 items-center gap-2 text-[0.74rem] font-bold uppercase tracking-[0.22em] ${tone}`}>
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={icon} />
      </svg>
      {text}
    </p>
  );
}

/** Side sheet with the full day-by-day programme of one package. */
export default function TourDrawer({ tour, onClose }: { tour: Tour; onClose: () => void }) {
  const [host, setHost] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setHost(document.body);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  if (!host) return null;

  const nights = nightsOf(tour);
  const wa = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
    `Hello Rozena Travels, I would like details and a quote for the "${tour.name}" package (${tour.days} days / ${nights} nights).`,
  )}`;

  return createPortal(
    <div data-lenis-prevent className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label={tour.name}>
      <motion.button
        aria-label="Close details"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-navy-950/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
      <motion.aside
        className="absolute inset-y-0 right-0 flex w-full max-w-[540px] flex-col bg-navy-950 text-white shadow-2xl shadow-black"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "tween", duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="relative h-64 shrink-0 overflow-hidden">
            <Photo src={img(tour.photo, 1100)} alt={tour.name} className="absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-navy-950/20" />
            <button
              onClick={onClose}
              autoFocus
              aria-label="Close"
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-black/40 text-xl backdrop-blur-md transition hover:bg-sun hover:text-navy-950"
            >
              ✕
            </button>
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-[0.76rem] font-bold uppercase tracking-[0.26em] text-sun">
                {tour.days} days · {nights} nights
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold leading-tight">{tour.name}</h3>
              <p className="mt-1 text-white/70">{tour.subtitle}</p>
            </div>
          </div>

          <div className="space-y-10 px-6 pb-10 pt-6">
            <div className="flex flex-wrap gap-2">
              {tour.highlights.map((h) => (
                <span key={h} className="rounded-full border border-sun/40 bg-sun/10 px-3.5 py-1.5 text-xs font-bold text-sun-light">
                  {h}
                </span>
              ))}
            </div>

            <section>
              <h4 className="mb-4 text-[0.78rem] font-bold uppercase tracking-[0.28em] text-ocean-light">Route at a glance</h4>
              <ol className="space-y-3">
                {tour.stops.filter((s) => s.id !== "airport").map((s, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sun text-[0.78rem] font-extrabold text-navy-950">
                      {i + 1}
                    </span>
                    <p className="text-sm leading-snug text-white/75">
                      <b className="text-white">{PLACES[s.id].name}</b> · {s.note}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h4 className="mb-5 text-[0.78rem] font-bold uppercase tracking-[0.28em] text-ocean-light">Day by day</h4>
              <ol className="relative space-y-5 border-l border-white/15 pl-6">
                {tour.itinerary.map((d, i) => (
                  <li key={i} className="relative">
                    <span className="absolute -left-[2.07rem] top-1 grid h-[1.65rem] min-w-[1.65rem] place-items-center rounded-full border border-sun bg-navy-950 px-1 text-[0.74rem] font-extrabold text-sun">
                      {d.d}
                    </span>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                      <p className="font-display text-lg font-semibold leading-snug">{d.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-white/65">{d.text}</p>

                      {d.visit.length > 0 && (
                        <div className="mt-4">
                          <Label icon={ICON.pin} text="Places to visit" tone="text-ocean-light" />
                          <ul className="mt-2 flex flex-wrap gap-1.5">
                            {d.visit.map((v) => (
                              <li key={v} className="rounded-full border border-ocean/30 bg-ocean/10 px-3 py-1 text-xs font-medium leading-snug text-white/90">
                                {v}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {d.do.length > 0 && (
                        <div className="mt-4">
                          <Label icon={ICON.spark} text="Activities" tone="text-sun" />
                          <ul className="mt-2 space-y-1.5">
                            {d.do.map((a) => (
                              <li key={a} className="flex gap-2.5 text-sm leading-snug text-white/80">
                                <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                                {a}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {d.stay && (
                        <div className="mt-4 flex items-center gap-2.5 rounded-xl bg-navy-900/80 px-3.5 py-2.5">
                          <Label icon={ICON.bed} text="Stay" tone="text-white/55" />
                          <p className="text-sm font-semibold text-white">Overnight in {d.stay}</p>
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <p className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-white/65">
              Every itinerary can be adjusted to your dates, pace and interests. Message us and we will shape it around you.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 gap-3 border-t border-white/10 bg-navy-950/95 p-4 backdrop-blur">
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-full bg-sun px-6 py-3.5 text-center text-sm font-extrabold text-navy-950 transition hover:bg-sun-light"
          >
            Enquire on WhatsApp
          </a>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold transition hover:bg-white/10"
          >
            Call
          </a>
        </div>
      </motion.aside>
    </div>,
    host,
  );
}
