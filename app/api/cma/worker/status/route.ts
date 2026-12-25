import { NextRequest, NextResponse } from "next/server";
import { workerAuthorized, getJob, saveJob, cleanQuestions, type CmaStatus } from "@/lib/cma";
import { sendCmaMail } from "@/lib/cmaMail";

export const dynamic = "force-dynamic";

// Worker: set status ("processing" when it starts, "failed" with a
// message for the officer if the documents can't be used, or
// "needs_info" with questions for the officer to answer on /cma).
export async function POST(req: NextRequest) {
  if (!workerAuthorized(req)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const b = (await req.json().catch(() => ({}))) as { job?: string; status?: string; message?: string; questions?: unknown };
  const job = await getJob(b.job || "");
  if (!job) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const allowed = ["processing", "failed", "pending", "needs_info"];
  if (!allowed.includes(b.status || "")) return NextResponse.json({ error: "Bad status." }, { status: 400 });
  if (b.status === "needs_info") {
    const questions = cleanQuestions(b.questions);
    if (questions.length === 0) return NextResponse.json({ error: "needs_info needs at least one question." }, { status: 400 });
    // Keep the previous round (if answered) for the record, then open the new one.
    if (job.questions?.length && job.answers?.length) {
      job.qa = [...(job.qa || []), { questions: job.questions, answers: job.answers, at: job.updatedAt }].slice(-5);
    }
    job.questions = questions;
    job.answers = undefined;
  }
  job.status = b.status as CmaStatus;
  if (typeof b.message === "string") job.message = b.message.slice(0, 3000);
  // Email the officer for states that need them (questions to answer, or a failed request).
  const mail = job.status === "needs_info" || job.status === "failed" ? await sendCmaMail(job, job.status) : "skipped";
  await saveJob(job);
  return NextResponse.json({ ok: true, questions: job.questions?.length ?? 0, mail });
}
