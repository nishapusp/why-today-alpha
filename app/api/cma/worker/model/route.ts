import { NextRequest, NextResponse } from "next/server";
import { workerAuthorized, getJob, saveJob } from "@/lib/cma";
import { cleanModel } from "@/lib/cmaScenario";

export const dynamic = "force-dynamic";

// Worker: upload the what-if model of a finished CMA (?job=<id>, JSON body; see lib/cmaScenario.ts).
// The officer uses it on /cma to try scenarios.
export async function POST(req: NextRequest) {
  if (!workerAuthorized(req)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const job = await getJob(req.nextUrl.searchParams.get("job") || "");
  if (!job) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const model = cleanModel(await req.json().catch(() => null));
  if (!model) return NextResponse.json({ error: "Bad model." }, { status: 400 });
  job.model = model;
  await saveJob(job);
  return NextResponse.json({ ok: true, years: model.years.length, limits: model.limits.length });
}
