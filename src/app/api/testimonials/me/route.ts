import { NextResponse } from "next/server";
import { activeProviders, auth, authRequired, ownerId } from "@/auth";
import { readAll, storageReady } from "@/lib/testimonials";

export const dynamic = "force-dynamic";

/** Tells the review form whether sign-in is needed, which providers to offer, and who is signed in. */
export async function GET() {
  const headers = { "Cache-Control": "no-store" };
  if (!authRequired()) return NextResponse.json({ required: false, providers: [], user: null, reviewed: false }, { headers });
  const s = await auth();
  if (!s?.user?.id || !s.prov) return NextResponse.json({ required: true, providers: activeProviders(), user: null, reviewed: false }, { headers });
  let reviewed = false;
  try {
    const owner = ownerId(s.prov, s.user.id);
    reviewed = storageReady() && (await readAll()).some((x) => x.owner === owner);
  } catch {
    /* treat as not reviewed */
  }
  return NextResponse.json({ required: true, providers: activeProviders(), user: { name: s.user.name ?? "", provider: s.prov }, reviewed }, { headers });
}
