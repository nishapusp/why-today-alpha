import { NextResponse } from "next/server";
import { cmaUser, getJob, saveJob, deleteJob } from "@/lib/cma";

export const dynamic = "force-dynamic";

// POST: submit a draft for preparation. DELETE: delete the job and its files.
export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const u = await cmaUser();
  if (!u.ok) return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  const { id } = await params;
  const job = await getJob(id);
  if (!job || job.userId !== u.userId) return NextResponse.json({ error: "Not found." }, { status: 404 });
  if (job.status !== "draft") return NextResponse.json({ error: "Already submitted." }, { status: 409 });
  if (job.files.length === 0) return NextResponse.json({ error: "Upload at least one file." }, { status: 400 });
  job.status = "pending";
  await saveJob(job);
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const u = await cmaUser();
  if (!u.ok) return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  const { id } = await params;
  const job = await getJob(id);
  if (!job || job.userId !== u.userId) return NextResponse.json({ error: "Not found." }, { status: 404 });
  await deleteJob(job);
  return NextResponse.json({ ok: true });
}
