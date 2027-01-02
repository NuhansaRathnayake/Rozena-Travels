/** Guest testimonials: validation shared by the form and the API, plus the storage behind them.
    On Vercel they live in a Blob store (one small JSON file each); when running locally without a
    token they are kept in a temporary file so the form can be tried out. */
import { promises as fs } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { del, list, put } from "@vercel/blob";

import { check, LIMITS, type Guest } from "./testimonial-shared";

export { check, LIMITS };
export type { Guest };

/** What is stored: the public review plus a private account id (never sent to the browser). */
export type Stored = Guest & { owner?: string };

/** The review as visitors may see it. */
export const pub = ({ owner: _o, ...g }: Stored): Guest => g;

const token = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);
/** A Blob token is required in production. Local runs may use the temp-file store (dev server, or LOCAL_STORE=1). */
export const storageReady = () => token() || process.env.NODE_ENV !== "production" || process.env.LOCAL_STORE === "1";

const PREFIX = "testimonials/";
const KEEP = 60;
const devFile = join(tmpdir(), "rozena-testimonials.json");
const devRead = async (): Promise<Stored[]> => {
  try {
    return JSON.parse(await fs.readFile(devFile, "utf8"));
  } catch {
    return [];
  }
};

/** Newest first. */
export async function readAll(): Promise<Stored[]> {
  if (!token()) return (await devRead()).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, KEEP);
  // file names start with a reversed timestamp, so the listing is already newest first
  const { blobs } = await list({ prefix: PREFIX, limit: KEEP });
  const items = await Promise.all(
    blobs
      .sort((a, b) => a.pathname.localeCompare(b.pathname))
      .map(async (b) => {
        try {
          const r = await fetch(b.url, { cache: "no-store" });
          return r.ok ? ((await r.json()) as Stored) : null;
        } catch {
          return null;
        }
      }),
  );
  return items.filter((x): x is Stored => Boolean(x && x.id && x.message));
}

export async function add(v: Omit<Guest, "id" | "createdAt">, owner?: string): Promise<Guest> {
  const now = Date.now();
  const g: Stored = { ...v, id: crypto.randomUUID(), createdAt: new Date(now).toISOString(), ...(owner ? { owner } : {}) };
  if (!token()) {
    await fs.writeFile(devFile, JSON.stringify([g, ...(await devRead())]));
    return pub(g);
  }
  const stamp = String(9_000_000_000_000 - now).padStart(13, "0");
  await put(`${PREFIX}${stamp}-${g.id}.json`, JSON.stringify(g), { access: "public", addRandomSuffix: false, contentType: "application/json" });
  return pub(g);
}

export async function remove(id: string): Promise<boolean> {
  if (!token()) {
    const all = await devRead();
    await fs.writeFile(devFile, JSON.stringify(all.filter((x) => x.id !== id)));
    return all.some((x) => x.id === id);
  }
  const { blobs } = await list({ prefix: PREFIX, limit: 1000 });
  const hit = blobs.find((b) => b.pathname.includes(id));
  if (!hit) return false;
  await del(hit.url);
  return true;
}
