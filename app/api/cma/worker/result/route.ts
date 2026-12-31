import { NextRequest, NextResponse } from "next/server";
import { workerAuthorized, getJob, saveJob, store, safeFileName } from "@/lib/cma";
import { sendCmaMail } from "@/lib/cmaMail";

export const dynamic = "force-dynamic";

// Worker: upload the finished .xlsx. ?job=<id>; raw body; headers
// X-Result-Name (file name) and X-Message (URI-encoded note for officer).
export async function POST(req: NextRequest) {
  if (!workerAuthorized(req)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const job = await getJob(req.nextUrl.searchParams.get("job") || "");
  if (!job) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const buf = await req.arrayBuffer();
  if (buf.byteLength < 100) return NextResponse.json({ error: "Empty result." }, { status: 400 });
  await store().set(`result/${job.id}`, buf);
  job.status = "done";
  job.resultName = safeFileName(decodeURIComponent(req.headers.get("x-result-name") || `CMA ${job.pseudoName}.xlsx`));
  job.message = decodeURIComponent(req.headers.get("x-message") || "").slice(0, 3000) || undefined;
  // A CMA uploaded after the officer sent a scenario is the one built with it.
  if (job.scenario?.sentAt && !job.scenario.appliedAt) job.scenario.appliedAt = new Date().toISOString();
  const mail = await sendCmaMail(job, "done");
  await saveJob(job);
  return NextResponse.json({ ok: true, mail });
}
