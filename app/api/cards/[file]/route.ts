import { NextResponse } from "next/server";
import { getStore } from "@netlify/blobs";
import { EDITION_STORE } from "@/lib/editionStore";

export const dynamic = "force-dynamic";

// Share cards for stories published after the last deploy (see next.config.ts
// rewrite). Uploaded by scripts/sync-edition-blobs.js as cards/<file>.
export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (!/^[a-z0-9][a-z0-9-]{0,150}\.png$/.test(file)) return new NextResponse("Not found", { status: 404 });
  try {
    const buf = await getStore(EDITION_STORE).get(`cards/${file}`, { type: "arrayBuffer" });
    if (!buf) return new NextResponse("Not found", { status: 404 });
    return new NextResponse(buf, {
      headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400" },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
