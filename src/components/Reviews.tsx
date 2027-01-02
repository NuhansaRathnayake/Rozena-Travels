"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { TESTIMONIALS } from "@/lib/data";
import type { Guest } from "@/lib/testimonial-shared";
import { SOCIAL_PATHS } from "@/lib/social-icons";
import ReviewDialog from "./ReviewDialog";
import { Reveal, SectionLabel, SplitWords } from "./ui";

type Card = { key: string; name: string; quote: string; extra?: string; title?: string; trip?: string; rating?: number; country?: string; at?: string };

const fromTripadvisor: Card[] = TESTIMONIALS.map((t) => ({ key: `ta-${t.name}`, name: t.name, quote: t.quote, extra: t.extra, title: t.title, trip: t.trip }));
const fromGuest = (g: Guest): Card => ({ key: g.id, name: g.name, quote: g.message, rating: g.rating, country: g.country, at: g.createdAt });

const ago = (iso: string, now: number) => {
  const m = Math.max(0, Math.round((now - new Date(iso).getTime()) / 60000));
  if (m < 1) return "Just now";
  if (m < 60) return `${m} min ago`;
  if (m < 1440) return `${Math.round(m / 60)} h ago`;
  if (m < 43200) return `${Math.round(m / 1440)} d ago`;
  return new Date(iso).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
};

const Stars = ({ n }: { n: number }) => (
  <div className="flex gap-0.5 text-sun" role="img" aria-label={`${n} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <svg key={i} viewBox="0 0 24 24" className="h-4 w-4" fill={i <= n ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden>
        <path d="M12 3.2l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.5l6-.8z" />
      </svg>
    ))}
  </div>
);

const SHOWN = 6;

export default function Reviews() {
  const root = useRef<HTMLElement>(null);
  const [guests, setGuests] = useState<Guest[]>([]);
  const [open, setOpen] = useState(false);
  const [all, setAll] = useState(false);
  const [inView, setInView] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/testimonials", { cache: "no-store" });
      if (!r.ok) return;
      const j = (await r.json()) as { items: Guest[] };
      setGuests((cur) => (JSON.stringify(cur.map((g) => g.id)) === JSON.stringify(j.items.map((g) => g.id)) ? cur : j.items));
    } catch {
      /* keep what is on the page */
    }
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "200px" });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  /* new reviews show up by themselves: check on arrival, then every few seconds while the section is on screen */
  useEffect(() => {
    if (!inView) return;
    load();
    const id = window.setInterval(() => {
      if (!document.hidden) {
        load();
        setNow(Date.now());
      }
    }, 8000);
    return () => window.clearInterval(id);
  }, [inView, load]);

  /* a guest who has just signed in with Google or Facebook comes back here: reopen the form for them */
  useEffect(() => {
    try {
      if (sessionStorage.getItem("rozena-open-review")) {
        sessionStorage.removeItem("rozena-open-review");
        setOpen(true);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const posted = (g: Guest) => setGuests((cur) => (cur.some((x) => x.id === g.id) ? cur : [g, ...cur]));

  const cards = [...guests.map(fromGuest), ...fromTripadvisor];
  const visible = all ? cards : cards.slice(0, SHOWN);

  return (
    <section ref={root} id="reviews" className="relative overflow-hidden bg-sand py-24 text-navy-900 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <SectionLabel>Traveler reviews</SectionLabel>
          </div>
          <h2 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">
            <SplitWords text="Guests keep mentioning their guide" italic={["guide"]} />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-navy-900/70">
              Travellers praise Roshan, our guide and driver, for his knowledge, careful planning, punctuality and friendliness.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 gap-6 [column-fill:_balance] md:columns-2 lg:columns-3">
          {visible.map((c, i) => (
            <motion.li
              key={c.key}
              layout="position"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: Math.min(i, 5) * 0.06, duration: 0.6, ease: "easeOut" }}
              className="mb-6 break-inside-avoid rounded-2xl border border-navy-900/[0.08] bg-white p-7 shadow-[0_18px_40px_-30px_rgba(6,23,51,0.35)]"
            >
              {c.rating ? <Stars n={c.rating} /> : c.title && <p className="text-[0.78rem] font-bold uppercase tracking-[0.2em] text-ocean">{c.title}</p>}
              <blockquote className="mt-4 font-display text-[1.2rem] leading-relaxed text-navy-950">
                &ldquo;{c.quote}&rdquo;
                {c.extra && <span className="mt-3 block text-navy-900/60">&ldquo;{c.extra}&rdquo;</span>}
              </blockquote>
              <footer className="mt-6 border-t border-navy-900/10 pt-4">
                <p className="font-semibold text-navy-950">{c.name}</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-sm text-navy-900/55">
                  {c.at ? (
                    <>
                      {c.country && <span>{c.country} · </span>}
                      <span suppressHydrationWarning>{ago(c.at, now)}</span>
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" className="h-4 w-4 text-ocean" fill="currentColor" aria-hidden>
                        <path d={SOCIAL_PATHS.tripadvisor} />
                      </svg>
                      Verified on Tripadvisor{c.trip ? ` · ${c.trip}` : ""}
                    </>
                  )}
                </p>
              </footer>
            </motion.li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col items-center gap-5">
          {cards.length > SHOWN && (
            <button type="button" onClick={() => setAll((v) => !v)} className="text-sm font-semibold uppercase tracking-[0.16em] text-navy-900 underline decoration-sun decoration-2 underline-offset-8 transition hover:text-ocean">
              {all ? "Show fewer reviews" : `Show all ${cards.length} reviews`}
            </button>
          )}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group inline-flex items-center gap-4 rounded-full bg-navy-900 py-2 pl-8 pr-2 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-[0_20px_40px_-18px_rgba(10,35,82,0.8)] transition-colors duration-300 hover:bg-sun hover:text-navy-950"
          >
            Share your experience
            <span className="grid h-11 w-11 place-items-center rounded-full bg-sun text-navy-950 transition-colors duration-300 group-hover:bg-navy-900 group-hover:text-sun">
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M8 3v10M3 8h10" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      {open && <ReviewDialog onClose={() => setOpen(false)} onPosted={posted} />}
    </section>
  );
}
