import { NextResponse } from "next/server";
import { auth, authRequired, ownerId } from "@/auth";
import { adminStatus, checkAdmin } from "@/lib/admin";
import { add, check, pub, readAll, remove, storageReady } from "@/lib/testimonials";

export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };

/* a light per-instance limit: 3 reviews an hour from one address, and no repeats of the same text */
const hits = new Map<string, number[]>();
const seen = new Set<string>();

export async function GET() {
  try {
    return NextResponse.json({ items: storageReady() ? (await readAll()).map(pub) : [] }, { headers: noStore });
  } catch {
    return NextResponse.json({ items: [] }, { headers: noStore });
  }
}

export async function POST(req: Request) {
  if (!storageReady()) return NextResponse.json({ error: "Reviews can't be saved right now. Please try again later." }, { status: 503 });
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 400 });
  }

  // bots fill the hidden field or submit within a moment of loading the form: act as if it worked
  const fake = { id: "x", name: "", rating: 5, message: "", createdAt: new Date().toISOString() };
  if (String(body.website ?? "") !== "" || Number(body.elapsed) < 3000) return NextResponse.json({ item: fake }, { status: 201 });

  // once Google / Facebook sign-in is set up, only signed-in guests can post
  let owner: string | undefined;
  let provider: string | undefined;
  if (authRequired()) {
    const s = await auth();
    if (!s?.user?.id || !s.prov) return NextResponse.json({ error: "Please sign in to share your review.", code: "signin" }, { status: 401 });
    provider = s.prov;
    owner = ownerId(s.prov, s.user.id);
  }

  const res = check(body);
  if (!res.ok) return NextResponse.json({ error: res.error }, { status: 422 });

  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  if (recent.length >= 3) return NextResponse.json({ error: "You've sent a few reviews already. Please try again later." }, { status: 429 });
  if (owner && (await readAll()).some((x) => x.owner === owner)) return NextResponse.json({ error: "You have already shared a review. Thank you!", code: "reviewed" }, { status: 409 });
  const key = res.value.message.toLowerCase();
  if (seen.has(key)) return NextResponse.json({ error: "That review has already been posted." }, { status: 409 });

  try {
    const item = await add({ ...res.value, ...(provider ? { provider } : {}) }, owner);
    hits.set(ip, [...recent, now]);
    seen.add(key);
    return NextResponse.json({ item }, { status: 201, headers: noStore });
  } catch {
    return NextResponse.json({ error: "Your review could not be saved. Please try again." }, { status: 500 });
  }
}

/** Remove a review: DELETE /api/testimonials?id=...  with the header  x-admin-key: <ADMIN_KEY>. Off unless ADMIN_KEY is set. */
export async function DELETE(req: Request) {
  const c = checkAdmin(req);
  if (c !== "ok") {
    const { error, status } = adminStatus(c);
    return NextResponse.json({ error }, { status });
  }
  const id = new URL(req.url).searchParams.get("id") ?? "";
  if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: "Bad id." }, { status: 400 });
  return NextResponse.json({ removed: await remove(id) });
}
