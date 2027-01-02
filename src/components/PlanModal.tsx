"use client";

import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BUSINESS, CATEGORIES, DESTINATIONS, EXPERIENCES } from "@/lib/data";
import { COUNTRIES } from "@/lib/countries";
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
const localToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

type Mode = "package" | "custom";
type Key = "name" | "email" | "nationality" | "from" | "to" | "tour" | "custom";
type Errs = Partial<Record<Key, string>>;
/** which step each field lives on, so Continue only complains about the current step */
const FIELD_STEP: Record<Key, number> = { name: 0, email: 0, nationality: 0, from: 1, to: 1, tour: 2, custom: 2 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PACE = ["Relaxed", "Balanced", "Action-packed"];

/** every destination once, grouped under the first category it belongs to */
const PLACE_GROUPS = CATEGORIES.map((c) => ({
  id: c.id,
  title: c.title,
  items: DESTINATIONS.filter((d) => d.cats[0] === c.id).map((d) => d.name),
})).filter((g) => g.items.length > 0);

const Req = () => (
  <span className="text-sun" aria-hidden>
    *
  </span>
);
const Err = ({ id, msg }: { id: string; msg?: string }) =>
  msg ? (
    <p id={id} role="alert" className="mt-1.5 text-sm font-semibold text-[#b42318]">
      {msg}
    </p>
  ) : null;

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
const label = "mb-2 block text-[0.78rem] font-bold uppercase tracking-[0.2em] text-navy-900/60";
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
  const [email, setEmail] = useState("");
  const [nationality, setNationality] = useState("");
  const [people, setPeople] = useState(2);
  const [kind, setKind] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [pickup, setPickup] = useState(true);
  const [mode, setMode] = useState<Mode>("package");
  const [tour, setTour] = useState("");
  const [places, setPlaces] = useState<string[]>([]);
  const [pace, setPace] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [tried, setTried] = useState([false, false, false]);

  const today = useMemo(localToday, []);

  const nights = from && to ? Math.round((parse(to).getTime() - parse(from).getTime()) / 864e5) : 0;
  const tripDays = nights >= 0 && from && to ? nights + 1 : 0;
  const toggle = (e: string) => setPicked((p) => (p.includes(e) ? p.filter((x) => x !== e) : [...p, e]));
  const togglePlace = (e: string) => setPlaces((p) => (p.includes(e) ? p.filter((x) => x !== e) : [...p, e]));

  const errs: Errs = {};
  {
    const n = name.trim();
    if (!n) errs.name = "Please tell us your full name.";
    else if (n.length < 2 || !/\p{L}/u.test(n)) errs.name = "That doesn't look like a full name.";
    const em = email.trim();
    if (!em) errs.email = "We need an email address so we can reply.";
    else if (!EMAIL.test(em)) errs.email = "That email address doesn't look right.";
    if (!nationality) errs.nationality = "Please choose your nationality.";
    if (!from) errs.from = "Choose your arrival date.";
    else if (from < today) errs.from = "Arrival can't be in the past.";
    if (!to) errs.to = "Choose your departure date.";
    else if (from && to < from) errs.to = "Departure can't be before arrival.";
    if (mode === "package" && !tour) errs.tour = "Pick a package, or switch to Build my own.";
    if (mode === "custom" && !places.length && !picked.length && !note.trim())
      errs.custom = "Choose at least one place or experience, or describe your trip below.";
  }
  const show = (k: Key) => (tried[FIELD_STEP[k]] ? errs[k] : undefined);
  const fc = (k: Key) => `${field}${show(k) ? " !border-[#b42318] focus:!ring-[#b42318]/15" : ""}`;
  const aria = (k: Key) => ({
    "aria-required": true as const,
    "aria-invalid": !!show(k),
    "aria-describedby": show(k) ? `plan-${k}-err` : undefined,
  });
  /** true when this step is fine; otherwise reveals its errors and focuses the first one */
  const stepOk = (n: number) => {
    const bad = (Object.keys(errs) as Key[]).some((k) => FIELD_STEP[k] === n);
    if (!bad) return true;
    setTried((t) => t.map((v, i) => v || i === n));
    requestAnimationFrame(() => card.current?.querySelector<HTMLElement>('[aria-invalid="true"],[data-invalid="true"]')?.focus());
    return false;
  };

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
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Nationality: ${nationality}`,
      `Travellers: ${people}${kind ? ` (${kind})` : ""}`,
      `Arrival: ${from ? fmtDayYear(from) : ""}`,
      `Departure: ${to ? fmtDayYear(to) : ""}${nights > 0 ? ` (${nights} nights)` : nights === 0 && from ? " (day trip)" : ""}`,
      pickup && `Airport pickup: yes (Bandaranaike International Airport)`,
      mode === "package" ? tour && `Package: ${tour}` : `Custom tour${tripDays ? ` (${tripDays} days)` : ""}`,
      mode === "custom" && places.length > 0 && `Places: ${places.join(", ")}`,
      mode === "custom" && pace && `Pace: ${pace}`,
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
  const next = () => {
    if (stepOk(step)) go(step + 1);
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) return next();
    if (!stepOk(2)) return;
    // an earlier step can only be invalid if its fields were emptied afterwards
    const early = [0, 1].find((n) => (Object.keys(errs) as Key[]).some((k) => FIELD_STEP[k] === n));
    if (early !== undefined) {
      go(early);
      stepOk(early);
      return;
    }
    window.open(waUrl(), "_blank", "noopener");
    setSent(true);
    requestAnimationFrame(() => card.current?.focus());
  };

  /* live pass values */
  const progress = sent ? 100 : [8, 50, 92][step];
  const barSeed = `${name}|${email}|${nationality}|${people}|${kind}|${from}|${to}|${mode}|${places.join(",")}|${picked.join(",")}|${tour}`;
  const planLabel = mode === "package" ? tour : places.length ? `Custom tour · ${places.length} ${places.length === 1 ? "place" : "places"}` : "Custom tour";
  const chipsOnPass = [...places, ...picked];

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
                <span className="rounded-full border border-white/25 px-3 py-1 text-[0.72rem] font-bold uppercase tracking-[0.25em] text-white/80">Boarding pass</span>
              </div>

              {/* route */}
              <div className="mt-6 flex items-end justify-between lg:mt-10">
                <div>
                  <p className="font-display text-4xl font-semibold leading-none lg:text-5xl">CMB</p>
                  <p className="mt-1 text-[0.74rem] font-semibold uppercase tracking-[0.2em] text-white/55">Bandaranaike</p>
                </div>
                <div className="relative mx-3 mb-3 h-6 flex-1 lg:mx-5">
                  <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-white/30" />
                  <motion.div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-sun" animate={{ left: `${progress}%` }} transition={{ type: "spring", stiffness: 90, damping: 16 }}>
                    <Plane className="h-6 w-6 drop-shadow-[0_0_8px_rgba(247,148,29,0.8)]" />
                  </motion.div>
                </div>
                <div className="text-right">
                  <p className="font-display text-4xl font-semibold leading-none lg:text-5xl">LKA</p>
                  <p className="mt-1 text-[0.74rem] font-semibold uppercase tracking-[0.2em] text-white/55">Sri Lanka</p>
                </div>
              </div>

              {/* details */}
              <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 text-sm lg:mt-10">
                {[
                  ["Passenger", name.trim() || "Your name", true],
                  ["Travellers", `${people}${kind ? ` · ${kind}` : ""}`, false],
                  ["Arrival", from ? fmtDay(from) : "—", false],
                  ["Departure", to ? fmtDay(to) : "—", false],
                ].map(([k, v, wide]) => (
                  <div key={k as string} className={`${wide ? "col-span-2" : ""} ${k === "Arrival" || k === "Departure" ? "max-lg:hidden" : ""}`}>
                    <dt className="text-[0.72rem] font-bold uppercase tracking-[0.25em] text-white/45">{k}</dt>
                    <dd className="mt-0.5 truncate font-display text-lg font-semibold text-white">{v}</dd>
                  </div>
                ))}
                {nights > 0 && (
                  <div className="max-lg:hidden">
                    <dt className="text-[0.72rem] font-bold uppercase tracking-[0.25em] text-white/45">Nights</dt>
                    <dd className="mt-0.5 font-display text-lg font-semibold text-sun">{nights}</dd>
                  </div>
                )}
                {planLabel && (
                  <div className="col-span-2 max-lg:hidden">
                    <dt className="text-[0.72rem] font-bold uppercase tracking-[0.25em] text-white/45">{mode === "package" ? "Package" : "Plan"}</dt>
                    <dd className="mt-0.5 truncate text-sm font-semibold text-white/90">{planLabel}</dd>
                  </div>
                )}
              </dl>

              {chipsOnPass.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-1.5 max-lg:hidden">
                  {chipsOnPass.slice(0, 4).map((p) => (
                    <span key={p} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/85 ring-1 ring-white/15">
                      {p}
                    </span>
                  ))}
                  {chipsOnPass.length > 4 && <span className="rounded-full bg-sun/90 px-3 py-1 text-xs font-bold text-navy-950">+{chipsOnPass.length - 4}</span>}
                </div>
              )}

              {/* barcode */}
              <div className="relative mt-auto pt-6 max-lg:hidden">
                <div className="flex h-11 items-end gap-[2px]" aria-hidden>
                  {bars(barSeed).map((w, i) => (
                    <span key={i} style={{ width: w * 1.4 }} className="h-full rounded-[1px] bg-white/75 transition-all duration-500" />
                  ))}
                </div>
                <p className="mt-2 text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-white/40">Kandy · Sri Lanka</p>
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
              <form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col max-lg:flex-none">
                {/* stepper */}
                <ol className="flex items-center gap-2 pr-12" aria-label="Progress">
                  {STEPS.map((s, i) => (
                    <li key={s} className="flex flex-1 flex-col gap-1.5">
                      <button
                        type="button"
                        disabled={i > step}
                        onClick={() => go(i)}
                        className={`text-left text-[0.74rem] font-bold uppercase tracking-[0.2em] transition ${i === step ? "text-sun" : i < step ? "text-navy-900/70 hover:text-navy-950" : "text-navy-900/30"}`}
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
                            <p className="mt-2 text-sm text-navy-900/65">
                              Fields marked <Req /> are required.
                            </p>
                          </header>
                          <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                              <label htmlFor="plan-name" className={label}>Full name <Req /></label>
                              <input id="plan-name" className={fc("name")} value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" autoComplete="name" {...aria("name")} />
                              <Err id="plan-name-err" msg={show("name")} />
                            </div>
                            <div>
                              <label htmlFor="plan-email" className={label}>Email address <Req /></label>
                              <input id="plan-email" type="email" inputMode="email" className={fc("email")} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@example.com" autoComplete="email" {...aria("email")} />
                              <Err id="plan-email-err" msg={show("email")} />
                            </div>
                            <div>
                              <label htmlFor="plan-nationality" className={label}>Nationality <Req /></label>
                              <select id="plan-nationality" className={fc("nationality")} value={nationality} onChange={(e) => setNationality(e.target.value)} autoComplete="country-name" {...aria("nationality")}>
                                <option value="">Select your nationality</option>
                                {COUNTRIES.map((c) => (
                                  <option key={c} value={c}>
                                    {c}
                                  </option>
                                ))}
                              </select>
                              <Err id="plan-nationality-err" msg={show("nationality")} />
                            </div>
                            <div>
                              <span className={label}>Travellers</span>
                              <div className="inline-flex items-center gap-1 rounded-full border border-navy-900/15 bg-white p-1">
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
                              Which days are you <span className="italic text-sun">travelling</span>?
                            </h2>
                            <p className="mt-2 text-sm text-navy-900/65">We plan day by day, so we need your exact arrival and departure dates.</p>
                          </header>
                          <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                              <label htmlFor="plan-from" className={label}>Arrival date <Req /></label>
                              <input
                                id="plan-from"
                                type="date"
                                className={fc("from")}
                                min={today}
                                value={from}
                                onChange={(e) => {
                                  setFrom(e.target.value);
                                  if (to && e.target.value && to < e.target.value) setTo("");
                                }}
                                {...aria("from")}
                              />
                              <Err id="plan-from-err" msg={show("from")} />
                            </div>
                            <div>
                              <label htmlFor="plan-to" className={label}>Departure date <Req /></label>
                              <input id="plan-to" type="date" className={fc("to")} min={from || today} value={to} onChange={(e) => setTo(e.target.value)} {...aria("to")} />
                              <Err id="plan-to-err" msg={show("to")} />
                            </div>
                          </div>
                          {from && to && nights >= 0 && (
                            <p className="inline-flex items-center gap-2 rounded-full bg-ocean/12 px-4 py-1.5 text-sm font-bold text-ocean">
                              <span aria-hidden>☾</span>
                              {nights === 0 ? "Day trip" : `${nights} ${nights === 1 ? "night" : "nights"} · ${tripDays} days in Sri Lanka`}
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
                            <p className="mt-2 text-sm text-navy-900/65">Start from one of our packages, or build your own route.</p>
                          </header>
                          <div role="radiogroup" aria-label="How would you like to travel?" className="grid gap-3 sm:grid-cols-2">
                            {(
                              [
                                ["package", "One of our packages", "Nine ready-made routes, tuned by us"],
                                ["custom", "Build my own", "Choose the places and the pace"],
                              ] as const
                            ).map(([id, t, sub]) => (
                              <button
                                type="button"
                                role="radio"
                                key={id}
                                aria-checked={mode === id}
                                onClick={() => setMode(id)}
                                className={`rounded-2xl border p-4 text-left transition ${mode === id ? "border-sun bg-sun/10 ring-4 ring-sun/15" : "border-navy-900/15 bg-white hover:border-navy-900/40"}`}
                              >
                                <span className="block font-semibold">{t}</span>
                                <span className="block text-xs text-navy-900/60">{sub}</span>
                              </button>
                            ))}
                          </div>

                          {mode === "package" ? (
                            <div>
                              <label htmlFor="plan-tour" className={label}>Package <Req /></label>
                              <select id="plan-tour" className={fc("tour")} value={tour} onChange={(e) => setTour(e.target.value)} {...aria("tour")}>
                                <option value="">Choose a package</option>
                                {TOURS.map((t) => (
                                  <option key={t.slug} value={t.name}>
                                    {t.name} · {t.days} days
                                  </option>
                                ))}
                              </select>
                              <Err id="plan-tour-err" msg={show("tour")} />
                              {(() => {
                                const t = TOURS.find((x) => x.name === tour);
                                return t && tripDays > 0 && t.days !== tripDays ? (
                                  <p className="mt-2 text-xs text-navy-900/65">
                                    Your dates cover {tripDays} days and this package is {t.days}. We will adjust it with you.
                                  </p>
                                ) : null;
                              })()}
                            </div>
                          ) : (
                            <>
                              <div id="plan-custom" tabIndex={-1} data-invalid={!!show("custom")} className="space-y-4 outline-none">
                                <p className="text-sm text-navy-900/65">
                                  {tripDays > 0 ? `You have ${tripDays} days. ` : ""}Pick the places you would like to see. We will shape them into a route.
                                </p>
                                {PLACE_GROUPS.map((g) => (
                                  <div key={g.id}>
                                    <span className={label}>{g.title}</span>
                                    <div className="flex flex-wrap gap-2">
                                      {g.items.map((n) => (
                                        <button type="button" key={n} aria-pressed={places.includes(n)} onClick={() => togglePlace(n)} className={chip(places.includes(n))}>
                                          {n}
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                                <Err id="plan-custom-err" msg={show("custom")} />
                              </div>
                              <div>
                                <span className={label}>Pace</span>
                                <div className="flex flex-wrap gap-2">
                                  {PACE.map((k) => (
                                    <button type="button" key={k} aria-pressed={pace === k} onClick={() => setPace(pace === k ? "" : k)} className={chip(pace === k)}>
                                      {k}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </>
                          )}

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
                          <div>
                            <label htmlFor="plan-note" className={label}>Tell us more about your ideal trip</label>
                            <textarea id="plan-note" className={`${field} min-h-20 resize-y`} rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Specific requests, budget, special occasions..." />
                          </div>
                          <p className="text-xs text-navy-900/55">Start planning opens WhatsApp with your details filled in, ready to send to our team in Kandy.</p>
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
                        <Plane className="h-5 w-5 -rotate-45" /> Start planning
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
