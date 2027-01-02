"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { signIn, signOut } from "next-auth/react";
import { LIMITS, type Guest } from "@/lib/testimonial-shared";
import { SOCIAL_PATHS } from "@/lib/social-icons";

type Me = { required: boolean; providers: { id: string; label: string }[]; user: { name: string; provider: string } | null; reviewed: boolean };

const GoogleG = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);
const FacebookF = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#1877F2" aria-hidden>
    <path d={SOCIAL_PATHS.facebook} />
  </svg>
);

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
  const [me, setMe] = useState<Me | null>(null);
  const [failed, setFailed] = useState(false);
  const opened = useRef(Date.now());
  const first = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  // the page around this dialog re-renders every few seconds (live reviews), which hands us a new onClose each time:
  // keep it in a ref so the set-up below runs once and never moves the cursor while someone is typing
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  });

  const loadMe = async () => {
    try {
      const r = await fetch("/api/testimonials/me", { cache: "no-store" });
      const j = (await r.json()) as Me;
      setMe(j);
      if (j.user?.name) setName((n) => n || j.user!.name);
    } catch {
      setMe({ required: false, providers: [], user: null, reviewed: false });
    }
  };
  useEffect(() => {
    loadMe();
    // Auth.js sends a cancelled or failed sign-in back to the page with ?error=...
    try {
      setFailed(new URLSearchParams(window.location.search).has("error"));
    } catch {
      /* ignore */
    }
  }, []);

  const startSignIn = (id: string) => {
    try {
      sessionStorage.setItem("rozena-open-review", "1");
    } catch {
      /* fine: the guest just reopens the form */
    }
    signIn(id, { callbackUrl: "/#reviews" });
  };

  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const was = html.style.overflow;
    html.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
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
  }, []);

  // put the cursor in the first field once, when the form first appears (not on later re-renders)
  const ready = me !== null;
  useEffect(() => {
    if (ready) first.current?.focus();
  }, [ready]);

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
        if (j.code === "signin" || j.code === "reviewed") await loadMe();
        else setError(j.error || "Something went wrong. Please try again.");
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
    <div className="fixed inset-0 z-[120] grid place-items-center overflow-y-auto bg-navy-950/60 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && closeRef.current()}>
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby="rv-title" data-lenis-prevent className="relative my-auto w-full max-w-lg rounded-[1.75rem] bg-white p-7 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] md:p-9">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-navy-900/60 transition hover:bg-navy-900/5 hover:text-navy-950">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {!me ? (
          <div className="grid h-40 place-items-center text-sm text-navy-900/55" role="status">
            One moment…
          </div>
        ) : me.required && !me.user ? (
          <div>
            <h2 id="rv-title" className="pr-10 font-display text-3xl font-semibold text-navy-950">
              Sign in to share your review
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-900/65">
              We ask guests to sign in so every review comes from a real person. We only use your name, and nothing is ever posted to your account.
            </p>
            {failed && (
              <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                Sign-in didn&apos;t finish. Please try again.
              </p>
            )}
            <div className="mt-7 grid gap-3">
              {me.providers.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => startSignIn(p.id)}
                  className="flex items-center justify-center gap-3 rounded-full border border-navy-900/15 bg-white px-6 py-3.5 text-[1.03rem] font-semibold text-navy-950 transition hover:border-navy-900/40 hover:bg-navy-900/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean"
                >
                  {p.id === "google" ? <GoogleG /> : <FacebookF />}
                  Continue with {p.label}
                </button>
              ))}
            </div>
          </div>
        ) : me.reviewed ? (
          <div className="py-6 text-center">
            <h2 id="rv-title" className="font-display text-3xl font-semibold text-navy-950">
              Thank you{me.user?.name ? `, ${me.user.name.split(" ")[0]}` : ""}
            </h2>
            <p className="mt-3 text-navy-900/70">You have already shared a review, and it is on the page. We really appreciate it.</p>
            <button type="button" onClick={onClose} className="mt-8 rounded-full bg-navy-900 px-8 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-sun hover:text-navy-950">
              Close
            </button>
          </div>
        ) : done ? (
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
            {me.user && (
              <p className="mt-3 flex flex-wrap items-center gap-x-2 text-xs text-navy-900/55">
                Signed in with {me.user.provider === "facebook" ? "Facebook" : "Google"}.
                <button
                  type="button"
                  onClick={async () => {
                    await signOut({ redirect: false });
                    setName("");
                    loadMe();
                  }}
                  className="font-semibold text-ocean underline underline-offset-2"
                >
                  Not you? Sign out
                </button>
              </p>
            )}

            <div className="mt-6 grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={label}>
                  Name shown with your review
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
