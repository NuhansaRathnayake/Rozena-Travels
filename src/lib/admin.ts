import { createHash, timingSafeEqual } from "node:crypto";

/**
 * Private admin key for moderating reviews. Set ADMIN_KEY (16+ characters) in the Vercel project's
 * environment variables. The key is never stored in the code or sent to visitors.
 */
const fails = new Map<string, number[]>();

export const adminEnabled = () => (process.env.ADMIN_KEY ?? "").length >= 16;

export type AdminCheck = "ok" | "denied" | "locked" | "off";

export function checkAdmin(req: Request): AdminCheck {
  if (!adminEnabled()) return "off";
  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  const now = Date.now();
  const recent = (fails.get(ip) ?? []).filter((t) => now - t < 600_000);
  if (recent.length >= 8) return "locked";
  const h = (s: string) => createHash("sha256").update(s).digest();
  if (timingSafeEqual(h(req.headers.get("x-admin-key") ?? ""), h(process.env.ADMIN_KEY as string))) return "ok";
  fails.set(ip, [...recent, now]);
  return "denied";
}

export const adminStatus = (c: AdminCheck) =>
  c === "off" ? { error: "The admin key has not been set up yet.", status: 503 } : c === "locked" ? { error: "Too many attempts. Try again in 10 minutes.", status: 429 } : { error: "That key is not correct.", status: 401 };
