"use client";

import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BUSINESS, EXPERIENCES } from "@/lib/data";
import { TOURS } from "@/lib/tours";

/* ------------------------------------------------------------------ */
/*  Context: any "Plan my trip" button on the site calls open().       */
/* ------------------------------------------------------------------ */

const PlanCtx = createContext<{ open: () => void }>({ open: () => {} });
export const usePlan = () => useContext(PlanCtx);

export function PlanTrigger({ className, children }: { className?: string; children: React.ReactNode }) {
  const { open } = usePlan();
  return (
    <button type="button" onClick={open} className={className} aria-haspopup="dialog">
      {children}
    </button>
  );
}

export function PlanProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const returnTo = useRef<HTMLElement | null>(null);

  const open = useCallback(() => {
    returnTo.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);
  const close = useCallback(() => {
    setOpen(false);
    returnTo.current?.focus?.();
  }, []);

  // Old "#plan" links and bookmarks open the same pass.
  useEffect(() => {
    const check = () => {
      if (window.location.hash === "#plan") {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
        open();
      }
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, [open]);

  const value = useMemo(() => ({ open }), [open]);
  return (
    <PlanCtx.Provider value={value}>
      {children}
      <AnimatePresence>{isOpen && <PlanDialog onClose={close} />}</AnimatePresence>
    </PlanCtx.Provider>
  );
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const KINDS = ["Solo", "Couple", "Family", "Friends"];
const STEPS = ["Passenger", "Journey", "Experiences"];

const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const fmtDay = (s: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" }).format(parse(s));
const fmtDayYear = (s: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(parse(s));
const fmtMonth = (s: string) => new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(parse(`${s}-01`));

/** A barcode that changes as the traveller fills the pass in. */
function bars(seed: string, n = 36) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h ^= h >>> 13;
    out.push(1 + ((h >>> 0) % 4));
  }
  return out;
}

const Plane = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" transform="rotate(90 12 12)" />
  </svg>
);

const field =
  "w-full rounded-2xl border border-navy-900/15 bg-white px-5 py-3.5 text-navy-950 placeholder:text-navy-900/35 outline-none transition focus:border-sun focus:ring-4 focus:ring-sun/20";
const label = "mb-2 block text-[0.7rem] font-bold uppercase tracking-[0.2em] text-navy-900/60";
const chip = (on: boolean) =>
  `rounded-full border px-4 py-2 text-sm font-semibold transition ${
    on ? "border-sun bg-sun text-navy-950 shadow-md shadow-sun/30" : "border-navy-900/15 bg-white text-navy-900/80 hover:border-navy-900/40"
  }`;

/* ------------------------------------------------------------------ */
/*  The boarding-pass dialog                                           */
/* ------------------------------------------------------------------ */

function PlanDialog({ onClose }: { onClose: () => void }) {
  const titleId = useId();
  const card = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [sent, setSent] = useState(false);

  const [name, setName] = useState("");
  const [people, setPeople] = useState(2);
  const [kind, setKind] = useState("");
  const [flexible, setFlexible] = useState(false);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [month, setMonth] = useState("");
  const [pickup, setPickup] = useState(true);
  const [tour, setTour] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [note, setNote] = useState("");

  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const months = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 12 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    });
  }, []);

  const nights = from && to ? Math.round((parse(to).getTime() - parse(from).getTime()) / 864e5) : 0;
  const toggle = (e: string) => setPicked((p) => (p.includes(e) ? p.filter((x) => x !== e) : [...p, e]));

  // keyboard, scroll lock, focus
  useEffect(() => {
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    card.current?.focus();
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, []);
  // Escape works wherever focus is, even after the focused button has been replaced.
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Tab" && card.current) {
      const els = [...card.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex='-1'])")].filter(
        (el) => el.offsetParent !== null,
      );
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === card.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const message = () =>
    [
      `Hello Rozena Travels! I'd like to plan a trip to Sri Lanka.`,
      name.trim() && `Name: ${name.trim()}`,
      `Travellers: ${people}${kind ? ` (${kind})` : ""}`,
      flexible
        ? month
          ? `Dates: flexible, around ${fmtMonth(month)}`
          : `Dates: flexible`
        : from && to
          ? `Dates: ${fmtDayYear(from)} to ${fmtDayYear(to)}${nights > 0 ? ` (${nights} nights)` : ""}`
          : from
            ? `Arrival: ${fmtDayYear(from)}`
            : "",
      pickup && `Airport pickup: yes (Bandaranaike International Airport)`,
      tour && `Package of interest: ${tour}`,
      picked.length > 0 && `Interested in: ${picked.join(", ")}`,
      note.trim() && `Notes: ${note.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
  const waUrl = () => `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message())}`;

  const go = (n: number) => {
    setDir(n > step ? 1 : -1);
    setStep(n);
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) return go(step + 1);
    window.open(waUrl(), "_blank", "noopener");
    setSent(true);
    requestAnimationFrame(() => card.current?.focus());
  };

  /* live pass values */
  const progress = sent ? 100 : [8, 50, 92][step];
  const barSeed = `${name}|${people}|${kind}|${from}|${to}|${month}|${picked.join(",")}|${tour}`;
  const dateLabel = flexible ? (month ? fmtMonth(month) : "Flexible") : from ? fmtDay(from) : "—";
  const returnLabel = flexible ? "—" : to ? fmtDay(to) : "—";

  return (
    <motion.div
      className="fixed inset-0 z-[200] grid place-items-center p-3 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      data-lenis-prevent
    >
      {/* backdrop */}
      <div className="absolute inset-0 bg-navy-950/85 backdrop-blur-md" onClick={onClose} aria-hidden />
      <div className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-ocean/25 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sun/20 blur-3xl" aria-hidden />

      <motion.div
        initial={{ opacity: 0, y: 70, scale: 0.94, rotate: -1.5 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
        exit={{ opacity: 0, y: 40, scale: 0.96, transition: { duration: 0.22 } }}
        transition={{ type: "spring", stiffness: 240, damping: 26 }}
        className="relative w-full max-w-5xl drop-shadow-[0_40px_80px_rgba(0,0,0,0.55)]"
      >
        <div
          ref={card}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          tabIndex={-1}
          onKeyDown={onKey}
          data-lenis-prevent
          className="ticket-notch relative flex max-h-[94dvh] flex-col overflow-y-auto rounded-[1.75rem] bg-sand outline-none [--nx:42%] lg:h-[640px] lg:flex-row lg:overflow-hidden"
        >
          {/* ---------------- the pass (live preview) ---------------- */}
          <aside className="relative shrink-0 overflow-hidden bg-navy-950 px-6 pb-6 pt-6 text-white lg:w-[42%] lg:px-8 lg:pb-8 lg:pt-8">
            <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_0%_0%,rgba(19,156,156,0.35),transparent_55%),radial-gradient(90%_70%_at_100%_100%,rgba(247,148,29,0.28),transparent_55%)]" aria-hidden />
            <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:18px_18px]" aria-hidden />

            <div className="relative flex h-full flex-col">
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-semibold tracking-wide">
                  ROZENA <span className="text-sun">TRAVELS</span>
                </span>
                <span className="rounded-full border border-white/25 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.25em] text-white/80">Boarding pass</span>
              </div>

              {/* route */}
              <div className="mt-6 flex items-end justify-between lg:mt-10">
                <div>
                  <p className="font-display text-4xl font-semibold leading-none lg:text-5xl">CMB</p>
                  <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/55">Bandaranaike</p>
                </div>
                <div className="relative mx-3 mb-3 h-6 flex-1 lg:mx-5">
                  <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-white/30" />
                  <motion.div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-sun" animate={{ left: `${progress}%` }} transition={{ type: "spring", stiffness: 90, damping: 16 }}>
                    <Plane className="h-6 w-6 drop-shadow-[0_0_8px_rgba(247,148,29,0.8)]" />
                  </motion.div>
                </div>
                <div className="text-right">
                  <p className="font-display text-4xl font-semibold leading-none lg:text-5xl">LKA</p>
                  <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/55">Sri Lanka</p>
                </div>
              </div>

              {/* details */}
              <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 text-sm lg:mt-10">
                {[
                  ["Passenger", name.trim() || "Your name", true],
                  ["Travellers", `${people}${kind ? ` · ${kind}` : ""}`, false],
                  [flexible ? "Month" : "Depart", dateLabel, false],
                  ["Return", returnLabel, false],
                ].map(([k, v, wide]) => (
                  <div key={k as string} className={`${wide ? "col-span-2" : ""} ${k === "Return" || k === "Depart" || k === "Month" ? "max-lg:hidden" : ""}`}>
                    <dt className="text-[0.6rem] font-bold uppercase tracking-[0.25em] text-white/45">{k}</dt>
                    <dd className="mt-0.5 truncate font-display text-lg font-semibold text-white">{v}</dd>
                  </div>
                ))}
                {!flexible && nights > 0 && (
                  <div className="max-lg:hidden">
                    <dt className="text-[0.6rem] font-bold uppercase tracking-[0.25em] text-white/45">Nights</dt>
                    <dd className="mt-0.5 font-display text-lg font-semibold text-sun">{nights}</dd>
                  </div>
                )}
                {tour && (
                  <div className="col-span-2 max-lg:hidden">
                    <dt className="text-[0.6rem] font-bold uppercase tracking-[0.25em] text-white/45">Package</dt>
                    <dd className="mt-0.5 truncate text-sm font-semibold text-white/90">{tour}</dd>
                  </div>
                )}
              </dl>

              {picked.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-1.5 max-lg:hidden">
                  {picked.slice(0, 4).map((p) => (
                    <span key={p} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/85 ring-1 ring-white/15">
                      {p}
                    </span>
                  ))}
                  {picked.length > 4 && <span className="rounded-full bg-sun/90 px-3 py-1 text-xs font-bold text-navy-950">+{picked.length - 4}</span>}
                </div>
              )}

              {/* barcode + stamp */}
              <div className="relative mt-auto pt-6 max-lg:hidden">
                <div className="flex h-11 items-end gap-[2px]" aria-hidden>
                  {bars(barSeed).map((w, i) => (
                    <span key={i} style={{ width: w * 1.4 }} className="h-full rounded-[1px] bg-white/75 transition-all duration-500" />
                  ))}
                </div>
                <p className="mt-2 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Kandy · Sri Lanka</p>
                <AnimatePresence>
                  {(step === 2 || sent) && (
                    <motion.span
                      key={sent ? "sent" : "ready"}
                      initial={{ opacity: 0, scale: 2.2, rotate: -30 }}
                      animate={{ opacity: 1, scale: 1, rotate: -12 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 18 }}
                      className="absolute bottom-3 right-0 rounded-md border-2 border-sun px-3 py-1 text-sm font-extrabold uppercase tracking-[0.25em] text-sun"
                    >
                      {sent ? "Sent" : "Ready"}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </aside>

          {/* perforation */}
          <div className="pointer-events-none absolute bottom-5 top-5 hidden border-l-2 border-dashed border-navy-900/20 lg:block" style={{ left: "42%" }} aria-hidden />

          {/* ---------------- the form ---------------- */}
          <section className="relative flex min-h-0 flex-1 flex-col max-lg:flex-none px-6 pb-6 pt-7 text-navy-950 lg:px-10 lg:pb-8 lg:pt-9">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-navy-900/8 text-navy-900 transition hover:rotate-90 hover:bg-navy-900 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            {!sent ? (
              <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col max-lg:flex-none">
                {/* stepper */}
                <ol className="flex items-center gap-2 pr-12" aria-label="Progress">
                  {STEPS.map((s, i) => (
                    <li key={s} className="flex flex-1 flex-col gap-1.5">
                      <button
                        type="button"
                        disabled={i > step}
                        onClick={() => go(i)}
                        className={`text-left text-[0.65rem] font-bold uppercase tracking-[0.2em] transition ${i === step ? "text-sun" : i < step ? "text-navy-900/70 hover:text-navy-950" : "text-navy-900/30"}`}
                      >
                        {String(i + 1).padStart(2, "0")} {s}
                      </button>
                      <span className="h-1 overflow-hidden rounded-full bg-navy-900/10">
                        <motion.span className="block h-full rounded-full bg-gradient-to-r from-ocean to-sun" initial={false} animate={{ width: i <= step ? "100%" : "0%" }} transition={{ duration: 0.5 }} />
                      </span>
                    </li>
                  ))}
                </ol>

                <div className="mt-6 min-h-0 flex-1 max-lg:flex-none lg:overflow-y-auto lg:pr-2" data-lenis-prevent>
                  <AnimatePresence mode="wait" custom={dir} initial={false}>
                    <motion.div
                      key={step}
                      custom={dir}
                      variants={{
                        enter: (d: number) => ({ opacity: 0, x: 36 * d }),
                        center: { opacity: 1, x: 0 },
                        leave: (d: number) => ({ opacity: 0, x: -36 * d }),
                      }}
                      initial="enter"
                      animate="center"
                      exit="leave"
                      transition={{ duration: 0.28, ease: "easeOut" }}
                      className="space-y-5"
                    >
                      {step === 0 && (
                        <>
                          <header>
                            <h2 id={titleId} className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
                              Who is <span className="italic text-sun">flying</span> with us?
                            </h2>
                            <p className="mt-2 text-sm text-navy-900/65">We will plan around your group.</p>
                          </header>
                          <label className="block">
                            <span className={label}>Passenger name</span>
                            <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" autoComplete="name" />
                          </label>
                          <div>
                            <span className={label}>Travellers</span>
                            <div className="inline-flex items-center gap-1 rounded-full border border-navy-900/15 bg-white p-1.5">
                              <button type="button" aria-label="Fewer travellers" onClick={() => setPeople((p) => Math.max(1, p - 1))} className="grid h-10 w-10 place-items-center rounded-full bg-navy-900/8 text-xl font-bold transition hover:bg-navy-900 hover:text-white">
                                −
                              </button>
                              <motion.span key={people} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-14 text-center font-display text-2xl font-semibold" aria-live="polite">
                                {people}
                              </motion.span>
                              <button type="button" aria-label="More travellers" onClick={() => setPeople((p) => Math.min(30, p + 1))} className="grid h-10 w-10 place-items-center rounded-full bg-navy-900/8 text-xl font-bold transition hover:bg-navy-900 hover:text-white">
                                +
                              </button>
                            </div>
                          </div>
                          <div>
                            <span className={label}>Travelling as</span>
                            <div className="flex flex-wrap gap-2">
                              {KINDS.map((k) => (
                                <button type="button" key={k} aria-pressed={kind === k} onClick={() => setKind(kind === k ? "" : k)} className={chip(kind === k)}>
                                  {k}
                                </button>
                              ))}
                            </div>
                          </div>
                        </>
                      )}

                      {step === 1 && (
                        <>
                          <header>
                            <h2 id={titleId} className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
                              When do you <span className="italic text-sun">land</span>?
                            </h2>
                            <p className="mt-2 text-sm text-navy-900/65">Exact dates or just a rough month, both are fine.</p>
                          </header>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={flexible}
                            onClick={() => setFlexible((f) => !f)}
                            className="flex w-full items-center justify-between rounded-2xl border border-navy-900/15 bg-white px-5 py-3.5 text-left transition hover:border-navy-900/40"
                          >
                            <span className="font-semibold">My dates are flexible</span>
                            <span className={`relative h-7 w-12 rounded-full transition ${flexible ? "bg-ocean" : "bg-navy-900/20"}`}>
                              <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${flexible ? "left-6" : "left-1"}`} />
                            </span>
                          </button>
                          {flexible ? (
                            <label className="block">
                              <span className={label}>Roughly when?</span>
                              <select className={field} value={month} onChange={(e) => setMonth(e.target.value)}>
                                <option value="">Not sure yet</option>
                                {months.map((m) => (
                                  <option key={m} value={m}>
                                    {fmtMonth(m)}
                                  </option>
                                ))}
                              </select>
                            </label>
                          ) : (
                            <div className="grid gap-4 sm:grid-cols-2">
                              <label className="block">
                                <span className={label}>Arrival</span>
                                <input
                                  type="date"
                                  className={field}
                                  min={today}
                                  value={from}
                                  onChange={(e) => {
                                    setFrom(e.target.value);
                                    if (to && e.target.value && to < e.target.value) setTo("");
                                  }}
                                />
                              </label>
                              <label className="block">
                                <span className={label}>Departure</span>
                                <input type="date" className={field} min={from || today} value={to} onChange={(e) => setTo(e.target.value)} />
                              </label>
                            </div>
                          )}
                          {!flexible && nights > 0 && (
                            <p className="inline-flex items-center gap-2 rounded-full bg-ocean/12 px-4 py-1.5 text-sm font-bold text-ocean">
                              <span aria-hidden>☾</span> {nights} {nights === 1 ? "night" : "nights"} in Sri Lanka
                            </p>
                          )}
                          <button
                            type="button"
                            role="switch"
                            aria-checked={pickup}
                            onClick={() => setPickup((p) => !p)}
                            className="flex w-full items-center justify-between rounded-2xl border border-navy-900/15 bg-white px-5 py-3.5 text-left transition hover:border-navy-900/40"
                          >
                            <span>
                              <span className="block font-semibold">Meet me at the airport</span>
                              <span className="block text-xs text-navy-900/60">Pickup at Bandaranaike International</span>
                            </span>
                            <span className={`relative h-7 w-12 shrink-0 rounded-full transition ${pickup ? "bg-ocean" : "bg-navy-900/20"}`}>
                              <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${pickup ? "left-6" : "left-1"}`} />
                            </span>
                          </button>
                        </>
                      )}

                      {step === 2 && (
                        <>
                          <header>
                            <h2 id={titleId} className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
                              What should we <span className="italic text-sun">plan</span>?
                            </h2>
                            <p className="mt-2 text-sm text-navy-900/65">Pick a package, some experiences, or both. All optional.</p>
                          </header>
                          <label className="block">
                            <span className={label}>Start from a package</span>
                            <select className={field} value={tour} onChange={(e) => setTour(e.target.value)}>
                              <option value="">Not sure yet, surprise me</option>
                              {TOURS.map((t) => (
                                <option key={t.slug} value={t.name}>
                                  {t.name} · {t.days} days
                                </option>
                              ))}
                            </select>
                          </label>
                          <div>
                            <span className={label}>What excites you?</span>
                            <div className="flex flex-wrap gap-2">
                              {EXPERIENCES.map((e) => (
                                <button type="button" key={e} aria-pressed={picked.includes(e)} onClick={() => toggle(e)} className={chip(picked.includes(e))}>
                                  {e}
                                </button>
                              ))}
                            </div>
                          </div>
                          <label className="block">
                            <span className={label}>Anything else?</span>
                            <textarea className={`${field} min-h-20 resize-y`} rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Honeymoon, kids' ages, dietary needs..." />
                          </label>
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-navy-900/10 pt-5">
                  <button
                    type="button"
                    onClick={() => go(step - 1)}
                    className={`rounded-full px-5 py-3 font-semibold text-navy-900/70 transition hover:bg-navy-900/8 hover:text-navy-950 ${step === 0 ? "invisible" : ""}`}
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-sun px-8 py-3.5 font-bold text-navy-950 shadow-xl shadow-sun/30 transition hover:-translate-y-0.5 hover:bg-sun-light"
                  >
                    {step < 2 ? (
                      <>Continue <span aria-hidden>→</span></>
                    ) : (
                      <>
                        <Plane className="h-5 w-5 -rotate-45" /> Send on WhatsApp
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-1 flex-col items-center justify-center py-8 text-center">
                <motion.span
                  initial={{ scale: 0, rotate: -40 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
                  className="grid h-20 w-20 place-items-center rounded-full bg-ocean text-white shadow-xl shadow-ocean/30"
                >
                  <Plane className="h-9 w-9 -rotate-45" />
                </motion.span>
                <h2 id={titleId} className="mt-6 font-display text-3xl font-semibold sm:text-4xl">
                  Your pass is <span className="italic text-sun">on its way</span>
                </h2>
                <p className="mt-3 max-w-sm text-navy-900/70">
                  WhatsApp should have opened with your details filled in. Press send there and our team in Kandy will reply to you.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <a href={waUrl()} target="_blank" rel="noopener" className="rounded-full bg-sun px-7 py-3 font-bold text-navy-950 shadow-lg shadow-sun/30 transition hover:bg-sun-light">
                    Open WhatsApp again
                  </a>
                  <button type="button" onClick={onClose} className="rounded-full border border-navy-900/20 px-7 py-3 font-semibold transition hover:bg-navy-900/8">
                    Close
                  </button>
                </div>
                <p className="mt-6 text-sm text-navy-900/60">
                  Prefer to call? <a href={`tel:${BUSINESS.phoneTel}`} className="font-bold text-navy-950 hover:text-sun">{BUSINESS.phoneDisplay}</a>
                </p>
              </motion.div>
            )}
          </section>
        </div>
      </motion.div>
    </motion.div>
  );
}
