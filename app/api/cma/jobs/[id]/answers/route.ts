import { NextRequest, NextResponse } from "next/server";
import { cmaUser, getJob, saveJob, type CmaAnswer } from "@/lib/cma";

export const dynamic = "force-dynamic";

// Officer answers the preparer's questions (job in "needs_info"). Files for
// "file" questions are uploaded first through /files; their names come in
// the answer text. The job goes back to the queue.
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const u = await cmaUser();
  if (!u.ok) return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  const { id } = await params;
  const job = await getJob(id);
  if (!job || job.userId !== u.userId) return NextResponse.json({ error: "Not found." }, { status: 404 });
  if (job.status !== "needs_info" || !job.questions?.length) return NextResponse.json({ error: "No open questions." }, { status: 409 });
  const b = (await req.json().catch(() => ({}))) as { answers?: unknown };
  const given = new Map<string, string>();
  if (Array.isArray(b.answers)) {
    for (const a of b.answers.slice(0, 20)) {
      const o = (a || {}) as Record<string, unknown>;
      if (typeof o.id === "string" && typeof o.answer === "string") given.set(o.id, o.answer.trim().slice(0, 2000));
    }
  }
  const answers: CmaAnswer[] = job.questions.map((q) => ({ id: q.id, answer: given.get(q.id) || "" }));
  const missing = job.questions.filter((q) => q.required && !answers.find((a) => a.id === q.id)?.answer);
  if (missing.length) return NextResponse.json({ error: `Please answer: ${missing.map((q) => q.text).join(" | ").slice(0, 300)}` }, { status: 400 });
  job.answers = answers;
  job.status = "pending";
  job.message = "Answers received. The CMA will be prepared in the next run.";
  await saveJob(job);
  return NextResponse.json({ ok: true });
}
