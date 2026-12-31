import { NextRequest, NextResponse } from "next/server";
import { cmaUser, getJob, saveJob, MAX_SCENARIOS } from "@/lib/cma";
import { cleanScenario } from "@/lib/cmaScenario";

export const dynamic = "force-dynamic";

// Officer's what-if scenarios on a finished CMA (2026-12-31).
//   { action: "save", scenario }   keep it in the saved list (same name replaces)
//   { action: "delete", name }     remove a saved one
//   { action: "send", scenario }   send it for the final CMA: the job goes back to the queue
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const u = await cmaUser();
  if (!u.ok) return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  const { id } = await params;
  const job = await getJob(id);
  if (!job || job.userId !== u.userId) return NextResponse.json({ error: "Not found." }, { status: 404 });
  if (!job.model) return NextResponse.json({ error: "No scenario model for this CMA." }, { status: 409 });
  const b = (await req.json().catch(() => ({}))) as { action?: string; scenario?: unknown; name?: unknown };
  const list = job.scenarios || [];
  if (b.action === "delete") {
    job.scenarios = list.filter((s) => s.name !== b.name);
    await saveJob(job);
    return NextResponse.json({ ok: true, scenarios: job.scenarios });
  }
  const s = cleanScenario(b.scenario, job.model);
  if (!s) return NextResponse.json({ error: "Bad scenario." }, { status: 400 });
  if (b.action === "save") {
    const rest = list.filter((x) => x.name !== s.name);
    if (rest.length >= MAX_SCENARIOS) return NextResponse.json({ error: `Up to ${MAX_SCENARIOS} saved scenarios. Delete one first.` }, { status: 400 });
    job.scenarios = [...rest, s];
    await saveJob(job);
    return NextResponse.json({ ok: true, scenarios: job.scenarios });
  }
  if (b.action === "send") {
    if (job.status !== "done") return NextResponse.json({ error: "The CMA is being prepared; try again when it is ready." }, { status: 409 });
    job.scenario = { ...s, sentAt: new Date().toISOString() };
    job.scenarios = [...list.filter((x) => x.name !== s.name), s].slice(-MAX_SCENARIOS);
    job.status = "pending";
    job.message = `Scenario "${s.name}" sent. The CMA will be rebuilt with it in the next run.`;
    await saveJob(job);
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ error: "Bad action." }, { status: 400 });
}
