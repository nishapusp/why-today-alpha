import { NextRequest, NextResponse } from "next/server";
import { cmaUser, setAllowlist } from "@/lib/cma";

export const dynamic = "force-dynamic";

// Admin replaces the approved-email list.
export async function POST(req: NextRequest) {
  const u = await cmaUser();
  if (!u.ok || !u.admin) return NextResponse.json({ error: "Admin only." }, { status: 403 });
  let b: { emails?: unknown };
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  const emails = Array.isArray(b.emails) ? b.emails.filter((e): e is string => typeof e === "string") : [];
  return NextResponse.json({ allowlist: await setAllowlist(emails) });
}
