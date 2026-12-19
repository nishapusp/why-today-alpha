import { NextRequest, NextResponse } from "next/server";
import { workerAuthorized, store, getJob } from "@/lib/cma";

export const dynamic = "force-dynamic";

// Worker: download one uploaded file. ?job=<id>&n=<file number>
export async function GET(req: NextRequest) {
  if (!workerAuthorized(req)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const job = await getJob(req.nextUrl.searchParams.get("job") || "");
  const n = Number(req.nextUrl.searchParams.get("n"));
  const f = job?.files.find((x) => x.n === n);
  if (!job || !f) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const buf = await store().get(`file/${job.id}/${n}`, { type: "arrayBuffer" });
  if (!buf) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return new NextResponse(buf, { headers: { "Content-Type": f.type, "Cache-Control": "no-store" } });
}
