import { NextRequest, NextResponse } from "next/server";
import { cmaUser, getJob, saveJob, store, fileExt, safeFileName, ALLOWED_TYPES, MAX_FILES, MAX_ANSWER_FILES, MAX_FILE_BYTES } from "@/lib/cma";

export const dynamic = "force-dynamic";

// Upload one file to a draft job, or to a job waiting for the officer's
// answers ("needs_info": up to MAX_ANSWER_FILES more). Raw body; file name in X-File-Name.
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const u = await cmaUser();
  if (!u.ok) return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  const { id } = await params;
  const job = await getJob(id);
  if (!job || job.userId !== u.userId) return NextResponse.json({ error: "Not found." }, { status: 404 });
  if (job.status !== "draft" && job.status !== "needs_info") return NextResponse.json({ error: "Already submitted." }, { status: 409 });
  const cap = job.status === "draft" ? MAX_FILES : MAX_FILES + MAX_ANSWER_FILES;
  if (job.files.length >= cap) return NextResponse.json({ error: `Up to ${cap} files.` }, { status: 400 });

  const name = safeFileName(decodeURIComponent(req.headers.get("x-file-name") || "file"));
  const ext = fileExt(name);
  if (!ALLOWED_TYPES[ext]) return NextResponse.json({ error: "Only PDF, Excel, CSV or image files." }, { status: 400 });
  const buf = await req.arrayBuffer();
  if (buf.byteLength === 0) return NextResponse.json({ error: "Empty file." }, { status: 400 });
  if (buf.byteLength > MAX_FILE_BYTES) return NextResponse.json({ error: `Each file must be under ${MAX_FILE_BYTES / 1048576} MB.` }, { status: 413 });

  const n = job.files.reduce((m, f) => Math.max(m, f.n), 0) + 1;
  await store().set(`file/${job.id}/${n}`, buf);
  job.files.push({ n, name, size: buf.byteLength, type: ALLOWED_TYPES[ext] });
  await saveJob(job);
  return NextResponse.json({ ok: true, files: job.files });
}
