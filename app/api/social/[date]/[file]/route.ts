import { NextResponse } from "next/server";
import { getStore } from "@netlify/blobs";

export const dynamic = "force-dynamic";

// Social carousel files (PNG cards, LinkedIn PDF) rendered by
// scripts/generate-social-cards.js and stored in Blobs as "<date>/<file>".
// Public on purpose: they are made to be shared, and hold only published content.
const TYPES: Record<string, string> = { png: "image/png", pdf: "application/pdf" };

export async function GET(_req: Request, { params }: { params: Promise<{ date: string; file: string }> }) {
  const { date, file } = await params;
  const m = /^[a-z0-9][a-z0-9-]{0,150}\.(png|pdf)$/.exec(file);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !m) return new NextResponse("Not found", { status: 404 });
  try {
    const buf = await getStore("why-today-social").get(`${date}/${file}`, { type: "arrayBuffer" });
    if (!buf) return new NextResponse("Not found", { status: 404 });
    return new NextResponse(buf, {
      headers: {
        "Content-Type": TYPES[m[1]],
        "Content-Disposition": `inline; filename="${file}"`,
        "Cache-Control": "public, max-age=300, s-maxage=86400",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
