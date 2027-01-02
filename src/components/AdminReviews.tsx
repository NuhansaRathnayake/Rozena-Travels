"use client";

import { useCallback, useState } from "react";
import type { Guest } from "@/lib/testimonial-shared";

const KEY = "rozena-admin-key";

/** Private moderation page: unlock with the admin key, then remove any review from the site. */
export default function AdminReviews() {
  const [key, setKey] = useState("");
  const [items, setItems] = useState<Guest[] | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async (k: string) => {
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/testimonials/admin", { headers: { "x-admin-key": k }, cache: "no-store" });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) {
        setItems(null);
        setError(j.error || "Could not unlock.");
        try {
          sessionStorage.removeItem(KEY);
        } catch {
          /* ignore */
        }
      } else {
        setItems(j.items as Guest[]);
        try {
          sessionStorage.setItem(KEY, k);
        } catch {
          /* ignore */
        }
      }
    } catch {
      setError("We couldn't reach the server.");
    }
    setBusy(false);
  }, []);

  const remove = async (g: Guest) => {
    if (!window.confirm(`Remove the review by ${g.name}? This cannot be undone.`)) return;
    const k = key || (typeof window !== "undefined" ? sessionStorage.getItem(KEY) ?? "" : "");
    const r = await fetch(`/api/testimonials?id=${encodeURIComponent(g.id)}`, { method: "DELETE", headers: { "x-admin-key": k } });
    if (r.ok) setItems((cur) => (cur ?? []).filter((x) => x.id !== g.id));
    else setError((await r.json().catch(() => ({}))).error || "Could not remove it.");
  };

  const lock = () => {
    setItems(null);
    setKey("");
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
  };

  return (
    <main className="min-h-screen bg-sand px-5 py-16 text-navy-900 md:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-ocean">Rozena Travels · private</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-navy-950">Review moderation</h1>

        {!items ? (
          <form
            className="mt-8 max-w-md"
            onSubmit={(e) => {
              e.preventDefault();
              if (key) load(key);
            }}
          >
            <label className="block text-sm font-semibold">
              Admin key
              <input
                type="password"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                autoComplete="off"
                className="mt-2 w-full rounded-xl border border-navy-900/15 bg-white px-4 py-3 text-base outline-none focus:border-ocean focus:ring-2 focus:ring-ocean/25"
              />
            </label>
            {error && (
              <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </p>
            )}
            <button type="submit" disabled={busy || !key} className="mt-5 rounded-full bg-navy-900 px-8 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-sun hover:text-navy-950 disabled:opacity-60">
              {busy ? "Checking…" : "Unlock"}
            </button>
          </form>
        ) : (
          <div className="mt-8">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-navy-900/65">{items.length} guest {items.length === 1 ? "review" : "reviews"} on the site</p>
              <button type="button" onClick={lock} className="text-sm font-semibold text-ocean underline underline-offset-2">
                Lock
              </button>
            </div>
            {error && (
              <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </p>
            )}
            <ul className="mt-5 grid gap-4">
              {items.map((g) => (
                <li key={g.id} className="rounded-2xl border border-navy-900/10 bg-white p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-navy-950">
                        {g.name}
                        {g.country ? <span className="font-normal text-navy-900/55"> · {g.country}</span> : null}
                      </p>
                      <p className="mt-0.5 text-xs text-navy-900/55">
                        {"★".repeat(g.rating)}
                        {"☆".repeat(5 - g.rating)} · {new Date(g.createdAt).toLocaleString("en-GB")}
                        {g.provider ? ` · ${g.provider}` : ""}
                      </p>
                    </div>
                    <button type="button" onClick={() => remove(g)} className="shrink-0 rounded-full border border-red-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-red-700 transition hover:bg-red-50">
                      Remove
                    </button>
                  </div>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-navy-900/80">{g.message}</p>
                </li>
              ))}
              {items.length === 0 && <li className="rounded-2xl border border-dashed border-navy-900/20 p-8 text-center text-navy-900/55">No guest reviews yet.</li>}
            </ul>
          </div>
        )}
      </div>
    </main>
  );
}
