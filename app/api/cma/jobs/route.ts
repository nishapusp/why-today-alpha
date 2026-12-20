import { NextRequest, NextResponse } from "next/server";
import { cmaUser, newJobId, saveJob, userJobIds, setUserJobIds, getJob, DAILY_JOB_LIMIT, cleanProposal, proposalSummary, type CmaJob } from "@/lib/cma";

export const dynamic = "force-dynamic";

const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

// Create a draft job (details only; files are uploaded one by one next).
export async function POST(req: NextRequest) {
  const u = await cmaUser();
  if (!u.ok) return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  const pseudoName = clip(b.pseudoName, 60);
  const proposal = cleanProposal(b.proposal);
  if (proposal) {
    if (proposal.type !== "tl" && !proposal.wc.some((w) => w.proposed > 0))
      return NextResponse.json({ error: "Enter the working capital limit requested." }, { status: 400 });
    if (proposal.type !== "wc" && !proposal.tl.some((t) => t.amount > 0))
      return NextResponse.json({ error: "Enter the term loan amount requested." }, { status: 400 });
  }
  const facility = clip(b.facility, 200) || (proposal ? proposalSummary(proposal) : "");
  if (!pseudoName || !facility) return NextResponse.json({ error: "Pseudonym and facility are required." }, { status: 400 });

  const ids = await userJobIds(u.userId);
  if (!u.admin) {
    const today = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    let todays = 0;
    for (const id of ids.filter((x) => x.startsWith(today))) {
      const j = await getJob(id);
      if (j && j.status !== "draft") todays++;
    }
    if (todays >= DAILY_JOB_LIMIT) return NextResponse.json({ error: `Daily limit of ${DAILY_JOB_LIMIT} CMAs reached. Try again tomorrow.` }, { status: 429 });
  }

  const now = new Date().toISOString();
  const job: CmaJob = {
    id: newJobId(),
    userId: u.userId,
    email: u.email,
    createdAt: now,
    updatedAt: now,
    status: "draft",
    pseudoName,
    format: b.format === "general" ? "general" : "bank",
    facility,
    notes: clip(b.notes, 3000),
    files: [],
    ...(proposal ? { proposal } : {}),
  };
  await saveJob(job);
  await setUserJobIds(u.userId, [job.id, ...ids]);
  return NextResponse.json({ id: job.id });
}
