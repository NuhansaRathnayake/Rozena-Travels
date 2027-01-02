"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LIMITS, type Guest } from "@/lib/testimonial-shared";

const Star = ({ on }: { on: boolean }) => (
  <svg viewBox="0 0 24 24" className="h-8 w-8" fill={on ? "#f7941d" : "none"} stroke={on ? "#f7941d" : "currentColor"} strokeWidth="1.6" strokeLinejoin="round" aria-hidden>
    <path d="M12 3.2l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.5l6-.8z" />
  </svg>
);

/** The "share your experience" form. It posts to /api/testimonials; the review shows on the page at once. */
export default function ReviewDialog({ onClose, onPosted }: { onClose: () => void; onPosted: (g: Guest) => void }) {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const opened = useRef(Date.now());
  const first = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const was = html.style.overflow;
    html.style.overflow = "hidden";
    first.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const f = [...panel.current.querySelectorAll<HTMLElement>("button, input, textarea")].filter((x) => !x.hasAttribute("disabled") && x.tabIndex >= 0);
        if (!f.length) return;
        const a = f[0];
        const z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      html.style.overflow = was;
      back?.focus?.();
    };
  }, [onClose]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError("");
    if (name.trim().length < LIMITS.nameMin) return setError("Please enter your name.");
    if (!rating) return setError("Please choose a star rating.");
    if (message.trim().length < LIMITS.msgMin) return setError(`Please write at least ${LIMITS.msgMin} characters about your trip.`);
    setBusy(true);
    try {
      const r = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, country, rating, message, website: trap, elapsed: Date.now() - opened.current }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) {
        setError(j.error || "Something went wrong. Please try again.");
      } else {
        if (j.item?.message) onPosted(j.item as Guest);
        setDone(name.trim().split(" ")[0]);
      }
    } catch {
      setError("We couldn't reach the server. Please check your connection and try again.");
    }
    setBusy(false);
  };

  const field = "mt-2 w-full rounded-xl border border-navy-900/15 bg-white px-4 py-3 text-base text-navy-950 outline-none transition focus:border-ocean focus:ring-2 focus:ring-ocean/25";
  const label = "block text-sm font-semibold text-navy-900";

  return createPortal(
    <div className="fixed inset-0 z-[120] grid place-items-center overflow-y-auto bg-navy-950/60 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby="rv-title" data-lenis-prevent className="relative my-auto w-full max-w-lg rounded-[1.75rem] bg-white p-7 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] md:p-9">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-navy-900/60 transition hover:bg-navy-900/5 hover:text-navy-950">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {done ? (
          <div className="py-6 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-ocean/10 text-ocean">
              <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <h2 id="rv-title" className="mt-6 font-display text-3xl font-semibold text-navy-950">
              Thank you, {done}
            </h2>
            <p className="mt-3 text-navy-900/70">Your review is now on the page. We&apos;re glad you shared your trip.</p>
            <button type="button" onClick={onClose} className="mt-8 rounded-full bg-navy-900 px-8 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-sun hover:text-navy-950">
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 id="rv-title" className="pr-10 font-display text-3xl font-semibold text-navy-950">
              Share your experience
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-navy-900/65">Tell future travellers about your trip. Your review appears on this page straight away.</p>

            <div className="mt-6 grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={label}>
                  Your name
                  <input ref={first} value={name} onChange={(e) => setName(e.target.value)} maxLength={LIMITS.nameMax} autoComplete="name" className={field} />
                </label>
                <label className={label}>
                  Country <span className="font-normal text-navy-900/50">(optional)</span>
                  <input value={country} onChange={(e) => setCountry(e.target.value)} maxLength={LIMITS.countryMax} autoComplete="country-name" className={field} />
                </label>
              </div>

              <div>
                <span id="rv-rate" className={label}>
                  Your rating
                </span>
                <div role="radiogroup" aria-labelledby="rv-rate" className="mt-2 flex gap-1 text-navy-900/25" onMouseLeave={() => setHover(0)}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={rating === n}
                      aria-label={`${n} star${n > 1 ? "s" : ""}`}
                      onClick={() => setRating(n)}
                      onMouseEnter={() => setHover(n)}
                      className="rounded-md p-0.5 transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean"
                    >
                      <Star on={n <= (hover || rating)} />
                    </button>
                  ))}
                </div>
              </div>

              <label className={label}>
                Your review
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} maxLength={LIMITS.msgMax} rows={5} className={`${field} resize-none`} />
                <span className={`mt-1.5 block text-right text-xs font-normal ${message.length > 0 && message.trim().length < LIMITS.msgMin ? "text-red-600" : "text-navy-900/45"}`}>
                  {message.length} / {LIMITS.msgMax}
                </span>
              </label>

              {/* a trap for bots: people never see or fill this */}
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Website
                  <input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
                </label>
              </div>
            </div>

            {error && (
              <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </p>
            )}

            <button type="submit" disabled={busy} className="mt-6 w-full rounded-full bg-navy-900 px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-sun hover:text-navy-950 disabled:opacity-60">
              {busy ? "Posting…" : "Post my review"}
            </button>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}
