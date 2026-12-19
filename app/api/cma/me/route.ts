import { NextResponse } from "next/server";
import { cmaUser, getAllowlist, getJob, userJobIds, isExpired, deleteJob, DAILY_JOB_LIMIT, MAX_FILES, MAX_FILE_BYTES, RETENTION_DAYS } from "@/lib/cma";

export const dynamic = "force-dynamic";

// Who am I + my jobs (+ allowlist for the admin).
export async function GET() {
  const u = await cmaUser();
  if (!u.ok) return NextResponse.json({ access: u.reason, email: u.email ?? null });
  const jobs = [];
  for (const id of await userJobIds(u.userId)) {
    const j = await getJob(id);
    if (!j) continue;
    if (isExpired(j)) {
      await deleteJob(j);
      continue;
    }
    jobs.push({ ...j, userId: undefined });
  }
  return NextResponse.json({
    access: "ok",
    email: u.email,
    admin: u.admin,
    allowlist: u.admin ? await getAllowlist() : undefined,
    limits: { daily: DAILY_JOB_LIMIT, maxFiles: MAX_FILES, maxFileMb: MAX_FILE_BYTES / 1048576, retentionDays: RETENTION_DAYS },
    jobs,
  });
}
