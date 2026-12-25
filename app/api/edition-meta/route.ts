import { NextResponse } from "next/server";
import { getEditionRaw } from "@/lib/editionStore";

export const dynamic = "force-dynamic";

// Today's number and theme for the menu (components/HamburgerMenu.tsx), so the
// client no longer bundles data/edition.json and the line updates without a deploy.
export async function GET() {
  const e = await getEditionRaw();
  const s = (v: unknown) => (typeof v === "string" ? v : "");
  return NextResponse.json(
    { numberValue: s(e.numberValue), themeTitle: s(e.themeTitle), date: s(e.date) },
    { headers: { "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600" } }
  );
}
