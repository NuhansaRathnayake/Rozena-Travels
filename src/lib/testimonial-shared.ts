/** Testimonial type, limits and validation. Safe to import in the browser and on the server. */

export type Guest = { id: string; name: string; country?: string; rating: number; message: string; createdAt: string; provider?: string };

export const LIMITS = { nameMin: 2, nameMax: 60, countryMax: 60, msgMin: 20, msgMax: 600 };

const clean = (s: unknown, max: number) =>
  String(s ?? "")
    .replace(/[\u0000-\u001f\u007f<>]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

/** Returns the cleaned testimonial, or the text of the first problem. */
export function check(input: Record<string, unknown>): { ok: true; value: Omit<Guest, "id" | "createdAt"> } | { ok: false; error: string } {
  const name = clean(input.name, LIMITS.nameMax);
  const country = clean(input.country, LIMITS.countryMax);
  const message = clean(input.message, LIMITS.msgMax);
  const rating = Number(input.rating);
  if (name.length < LIMITS.nameMin || !/\p{L}/u.test(name)) return { ok: false, error: "Please enter your name." };
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return { ok: false, error: "Please choose a rating from 1 to 5 stars." };
  if (message.length < LIMITS.msgMin) return { ok: false, error: `Please write at least ${LIMITS.msgMin} characters about your trip.` };
  if (/https?:|www\.|\w\.(com|net|org|lk|io|ru|xyz)\b|@\w+\.\w+/i.test(`${name} ${country} ${message}`))
    return { ok: false, error: "Please leave out web addresses and email addresses." };
  return { ok: true, value: { name, country: country || undefined, rating, message } };
}
