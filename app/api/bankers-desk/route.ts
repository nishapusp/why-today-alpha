import { NextResponse } from "next/server";
import { getLatestBankersDay } from "@/lib/bankersDesk";

// force-dynamic: getStore() only works inside an invoked function, never
// at build time (same reason as /api/quick-reads).
export const dynamic = "force-dynamic";

export async function GET() {
  const day = await getLatestBankersDay();
  return NextResponse.json(day ?? { date: "", generatedAt: "", stories: [] }, {
    headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=900" },
  });
}
