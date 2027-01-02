import { NextResponse } from "next/server";
import { adminStatus, checkAdmin } from "@/lib/admin";
import { pub, readAll, storageReady } from "@/lib/testimonials";

export const dynamic = "force-dynamic";

/** The moderation list. Needs the header  x-admin-key: <ADMIN_KEY>. */
export async function GET(req: Request) {
  const c = checkAdmin(req);
  if (c !== "ok") {
    const { error, status } = adminStatus(c);
    return NextResponse.json({ error }, { status });
  }
  return NextResponse.json({ items: storageReady() ? (await readAll()).map(pub) : [] }, { headers: { "Cache-Control": "no-store" } });
}
