import { NextRequest, NextResponse } from "next/server";
import { cmaUser, redeemAccessCode } from "@/lib/cma";

export const dynamic = "force-dynamic";

// A signed-in officer enters an access code to join the CMA pilot.
export async function POST(req: NextRequest) {
  const u = await cmaUser();
  if (u.ok) return NextResponse.json({ ok: true });
  if (u.reason === "signin" || !u.email) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  let b: { code?: unknown };
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  if (typeof b.code !== "string" || !b.code.trim() || b.code.length > 40) return NextResponse.json({ error: "Enter a code." }, { status: 400 });
  const r = await redeemAccessCode(u.email, b.code);
  if (!r.ok) return NextResponse.json({ error: r.error }, { status: 400 });
  return NextResponse.json({ ok: true });
}
