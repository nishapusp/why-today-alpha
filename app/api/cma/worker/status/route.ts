import { NextRequest, NextResponse } from "next/server";
import { workerAuthorized, getJob, saveJob, type CmaStatus } from "@/lib/cma";

export const dynamic = "force-dynamic";

// Worker: set status ("processing" when it starts, "failed" with a
// message for the officer if the documents can't be used).
export async function POST(req: NextRequest) {
  if (!workerAuthorized(req)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const b = (await req.json().catch(() => ({}))) as { job?: string; status?: string; message?: string };
  const job = await getJob(b.job || "");
  if (!job) return NextResponse.json({ error: "Not found." }, { status: 404 });
  if (b.status !== "processing" && b.status !== "failed" && b.status !== "pending") return NextResponse.json({ error: "Bad status." }, { status: 400 });
  job.status = b.status as CmaStatus;
  if (typeof b.message === "string") job.message = b.message.slice(0, 3000);
  await saveJob(job);
  return NextResponse.json({ ok: true });
}
