import { getStore } from "@netlify/blobs";
import { currentUser } from "@clerk/nextjs/server";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * CMA preparation pilot (2026-12-19).
 *
 * Approved officers upload financial statements (pseudonymised: no real
 * borrower names, PAN, GSTIN, account numbers). A scheduled Claude run
 * checks the queue a few times a day through the /api/cma/worker routes,
 * prepares the CMA in the bank's format and uploads the Excel back.
 *
 * Storage: Netlify Blobs store "why-today-cma"
 *   config/allowlist        string[] of approved emails (admin edits)
 *   job/<id>                CmaJob metadata
 *   file/<id>/<n>           uploaded file bytes
 *   result/<id>             finished .xlsx
 *   user/<userId>           string[] of the user's job ids (newest first)
 * Everything for a job is deleted RETENTION_DAYS after it was created.
 */
export const RETENTION_DAYS = 7;
export const MAX_FILES = 8;
export const MAX_FILE_BYTES = 5 * 1024 * 1024; // Netlify function body limit is ~6 MB
export const DAILY_JOB_LIMIT = 3; // per officer, pilot cap on Claude usage
export const ALLOWED_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  xls: "application/vnd.ms-excel",
  csv: "text/csv",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
};

export type CmaStatus = "draft" | "pending" | "processing" | "done" | "failed";
export interface CmaFile {
  n: number;
  name: string;
  size: number;
  type: string;
}
export interface CmaJob {
  id: string;
  userId: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  status: CmaStatus;
  pseudoName: string; // borrower pseudonym chosen by the officer
  format: "bank" | "general";
  facility: string; // e.g. "CC enhancement 650 lakh", "TL 300 lakh + CC 200"
  notes: string; // assumptions / instructions
  files: CmaFile[];
  resultName?: string;
  message?: string; // note from the preparer (Claude), shown to the officer
}

export const store = () => getStore("why-today-cma");

export function newJobId(): string {
  return `${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${randomBytes(5).toString("hex")}`;
}
export const validJobId = (id: string) => /^\d{8}-[a-f0-9]{10}$/.test(id);

export async function getJob(id: string): Promise<CmaJob | null> {
  if (!validJobId(id)) return null;
  return ((await store().get(`job/${id}`, { type: "json" })) as CmaJob | null) ?? null;
}
export async function saveJob(job: CmaJob) {
  job.updatedAt = new Date().toISOString();
  await store().setJSON(`job/${job.id}`, job);
}
export async function userJobIds(userId: string): Promise<string[]> {
  return ((await store().get(`user/${userId}`, { type: "json" })) as string[] | null) ?? [];
}
export async function setUserJobIds(userId: string, ids: string[]) {
  await store().setJSON(`user/${userId}`, ids.slice(0, 50));
}

export async function deleteJob(job: CmaJob) {
  const s = store();
  for (const f of job.files) await s.delete(`file/${job.id}/${f.n}`);
  await s.delete(`result/${job.id}`);
  await s.delete(`job/${job.id}`);
  const ids = await userJobIds(job.userId);
  await setUserJobIds(job.userId, ids.filter((x) => x !== job.id));
}

export const isExpired = (job: CmaJob) => Date.now() - Date.parse(job.createdAt) > RETENTION_DAYS * 86400000;

// ── Access ────────────────────────────────────────────────────────────
export function adminEmails(): string[] {
  return (process.env.ADMIN_EMAIL || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}
export async function getAllowlist(): Promise<string[]> {
  return ((await store().get("config/allowlist", { type: "json" })) as string[] | null) ?? [];
}
export async function setAllowlist(emails: string[]) {
  const clean = [...new Set(emails.map((e) => e.trim().toLowerCase()).filter((e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)))].sort();
  await store().setJSON("config/allowlist", clean);
  return clean;
}

/** Signed-in officer with access, or a reason why not. */
export async function cmaUser(): Promise<
  { ok: true; userId: string; email: string; admin: boolean } | { ok: false; reason: "signin" | "not-approved"; email?: string }
> {
  const user = await currentUser();
  if (!user) return { ok: false, reason: "signin" };
  const email = user.emailAddresses.find((e) => e.id === user.primaryEmailAddressId)?.emailAddress?.toLowerCase();
  if (!email) return { ok: false, reason: "not-approved" };
  const admin = adminEmails().includes(email);
  if (admin || (await getAllowlist()).includes(email)) return { ok: true, userId: user.id, email, admin };
  return { ok: false, reason: "not-approved", email };
}

// ── Worker (scheduled Claude run) ─────────────────────────────────────
// The worker sends "Authorization: Bearer <token>". Only the SHA-256 of
// the token is in the code (a hash of a random 32-byte token cannot be
// reversed), so the token itself lives only in the scheduled task's
// prompt. Rotate by setting Netlify env CMA_WORKER_TOKEN_SHA256.
const WORKER_TOKEN_SHA256 = "d7b8b5e9b8d2e8811e203d75dad427d60876782434cde36bdc6513e5f6ea69e7";
export function workerAuthorized(req: Request): boolean {
  const want = process.env.CMA_WORKER_TOKEN_SHA256 || WORKER_TOKEN_SHA256;
  const got = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!want || !got) return false;
  const a = Buffer.from(createHash("sha256").update(got).digest("hex"));
  const b = Buffer.from(want.toLowerCase());
  return a.length === b.length && timingSafeEqual(a, b);
}

export function fileExt(name: string): string {
  return (name.split(".").pop() || "").toLowerCase();
}
export function safeFileName(name: string): string {
  return name.replace(/[^\w.\- ]+/g, "_").slice(0, 100) || "file";
}
