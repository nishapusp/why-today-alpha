import { NextResponse } from "next/server";
import { workerAuthorized, store, getJob, isExpired, deleteJob } from "@/lib/cma";

export const dynamic = "force-dynamic";

// Worker: list jobs waiting for preparation (pending, or processing for
// over 6 hours = a crashed run). Also deletes expired jobs.
export async function GET(req: Request) {
  if (!workerAuthorized(req)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const { blobs } = await store().list({ prefix: "job/" });
  const out = [];
  for (const b of blobs) {
    const job = await getJob(b.key.slice(4));
    if (!job) continue;
    if (isExpired(job)) {
      await deleteJob(job);
      continue;
    }
    const stale = job.status === "processing" && Date.now() - Date.parse(job.updatedAt) > 6 * 3600000;
    if (job.status === "pending" || stale) out.push({ ...job, userId: undefined, email: undefined });
  }
  out.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  return NextResponse.json({ jobs: out });
}
