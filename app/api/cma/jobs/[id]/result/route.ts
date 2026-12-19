import { NextResponse } from "next/server";
import { cmaUser, getJob, store } from "@/lib/cma";

export const dynamic = "force-dynamic";

// Download the finished CMA (owner only).
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const u = await cmaUser();
  if (!u.ok) return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  const { id } = await params;
  const job = await getJob(id);
  if (!job || job.userId !== u.userId || job.status !== "done") return NextResponse.json({ error: "Not found." }, { status: 404 });
  const buf = await store().get(`result/${job.id}`, { type: "arrayBuffer" });
  if (!buf) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const name = job.resultName || `CMA ${job.pseudoName}.xlsx`;
  return new NextResponse(buf, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="${name.replace(/[^\w.\- ]+/g, "_")}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
