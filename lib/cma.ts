import { getStore } from "@netlify/blobs";
import { currentUser } from "@clerk/nextjs/server";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import type { CmaModel, CmaScenario } from "@/lib/cmaScenario";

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
 *   code/<CODE>             string[] of emails that redeemed an access code
 *   job/<id>                CmaJob metadata
 *   file/<id>/<n>           uploaded file bytes
 *   result/<id>             finished .xlsx
 *   user/<userId>           string[] of the user's job ids (newest first)
 * Everything for a job is deleted RETENTION_DAYS after it was created.
 */
export const RETENTION_DAYS = 7;
export const MAX_FILES = 15; // room for several photographed pages
export const MAX_ANSWER_FILES = 8; // extra files an officer may add when answering questions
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
  webp: "image/webp",
  heic: "image/heic",
  heif: "image/heif",
};

export type CmaStatus = "draft" | "pending" | "processing" | "needs_info" | "done" | "failed";

// ── Questions from the preparer (2026-12-25) ──────────────────────────
// When a document or detail is missing, the scheduled run sets the job to
// "needs_info" with a short list of questions instead of failing it. The
// officer answers on /cma (text, numbers, yes/no, choices, file or photo
// uploads); the job goes back to "pending" with the answers attached and the
// next run prepares the CMA.
export type CmaQuestionKind = "text" | "number" | "yesno" | "choice" | "file";
export interface CmaQuestion {
  id: string; // q1, q2…
  text: string;
  kind: CmaQuestionKind;
  options?: string[]; // for "choice"
  unit?: string; // e.g. "Rs lakh", "%", "days"
  hint?: string;
  required: boolean; // false = optional, improves the CMA
}
export interface CmaAnswer {
  id: string;
  answer: string; // "" if skipped; for "file" questions, the uploaded file names
}
export const MAX_QUESTIONS = 12;

/** Clean the worker's questions (drops anything malformed). */
export function cleanQuestions(v: unknown): CmaQuestion[] {
  const kinds: CmaQuestionKind[] = ["text", "number", "yesno", "choice", "file"];
  const out: CmaQuestion[] = [];
  for (const [i, q] of arr(v, MAX_QUESTIONS).entries()) {
    const o = (q || {}) as Obj;
    const text = txt(o.text, 400);
    if (!text) continue;
    const kind = kinds.includes(o.kind as CmaQuestionKind) ? (o.kind as CmaQuestionKind) : "text";
    const options = kind === "choice" ? arr(o.options, 8).map((x) => txt(x, 80)).filter(Boolean) : undefined;
    if (kind === "choice" && (!options || options.length < 2)) continue;
    out.push({
      id: txt(o.id, 12).replace(/[^\w-]/g, "") || `q${i + 1}`,
      text,
      kind,
      ...(options ? { options } : {}),
      ...(txt(o.unit, 20) ? { unit: txt(o.unit, 20) } : {}),
      ...(txt(o.hint, 300) ? { hint: txt(o.hint, 300) } : {}),
      required: o.required !== false,
    });
  }
  return out;
}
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
  proposal?: CmaProposal; // structured answers from the officer (2026-12-20)
  resultName?: string;
  message?: string; // note from the preparer (Claude), shown to the officer
  questions?: CmaQuestion[]; // open questions while status is "needs_info"
  answers?: CmaAnswer[]; // officer's latest answers (kept for the next run)
  qa?: { questions: CmaQuestion[]; answers: CmaAnswer[]; at: string }[]; // earlier rounds
  mailed?: string; // last status email sent to the officer (lib/cmaMail.ts), to avoid repeats
  // What-if scenarios (2026-12-31, lib/cmaScenario.ts): the worker uploads the model of the finished CMA;
  // the officer tries scenarios on /cma, saves a few and sends one back for the final CMA.
  model?: CmaModel;
  scenarios?: CmaScenario[]; // saved by the officer (max MAX_SCENARIOS)
  scenario?: CmaScenario; // the one sent for the final CMA (sentAt; appliedAt once a CMA built with it is uploaded)
}
export const MAX_SCENARIOS = 6;

// ── Structured proposal (officer's answers) ───────────────────────────
// All amounts in Rs lakh; rates in % p.a.; tenors in months.
export const DEFAULT_ROI = 10;
export interface CmaWcFacility {
  name: string; // "CC", "OD", "WCDL"…
  existing: number; // existing limit with our bank (0 if new)
  proposed: number; // limit requested
  roi: number;
}
export interface CmaTermLoan {
  purpose: string;
  amount: number; // TL requested
  roi: number;
  tenorMonths: number; // total tenor including moratorium
  moratoriumMonths: number;
  repayment: "emi" | "fixed"; // fixed = fixed principal + actual interest
  startMonth: string; // "YYYY-MM" expected first disbursement
  land: number; // cost of land in the project (no depreciation)
  building: number;
  plant: number; // plant, machinery and other assets
}
export interface CmaExistingLoan {
  lender: "our" | "other"; // our bank, or other bank/NBFC
  kind: "secured" | "unsecured";
  amount: number; // sanctioned
  outstanding: number;
  openMonth: string; // "YYYY-MM"
  tenorMonths: number; // unsecured default 36 when not given; 0 = not known
  repayment: "emi" | "fixed";
  roi: number; // 0 = not known (imply from P&L interest)
}
export interface CmaProposal {
  type: "wc" | "wc_tl" | "tl";
  wc: CmaWcFacility[];
  tl: CmaTermLoan[];
  existing: CmaExistingLoan[];
  stockMargin: number; // % for drawing power
  debtorMargin: number; // %
  sales?: CmaSales; // officer-accepted sales and sales till date (2026-12-31)
}
export interface CmaSales {
  accCurrent?: number; // sales accepted by the officer, current FY (lakh; 0 = not given): used in the CMA as given
  accNext?: number; // next FY
  estCurrent?: number; // applicant's estimate, current FY: requests made before 31-Dec-26 only
  estNext?: number;
  tillDate: number; // current FY sales achieved so far
  tillMonth: string; // "YYYY-MM": sales till the end of this month
}

const num = (v: unknown, lo = 0, hi = 1e6) => {
  const n = typeof v === "number" ? v : parseFloat(String(v ?? ""));
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, Math.round(n * 100) / 100)) : 0;
};
const txt = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");
const month = (v: unknown) => (typeof v === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(v) ? v : "");
const arr = (v: unknown, max: number) => (Array.isArray(v) ? v.slice(0, max) : []);
type Obj = Record<string, unknown>;

/** Clean the officer's structured answers (anything missing gets a safe default). */
export function cleanProposal(v: unknown): CmaProposal | undefined {
  if (!v || typeof v !== "object") return undefined;
  const p = v as Obj;
  const type = p.type === "tl" || p.type === "wc_tl" ? p.type : "wc";
  const roi = (x: unknown) => num(x, 0, 40) || DEFAULT_ROI;
  return {
    type,
    wc: type === "tl" ? [] : arr(p.wc, 5).map((w) => {
      const o = (w || {}) as Obj;
      return { name: txt(o.name, 20) || "CC", existing: num(o.existing), proposed: num(o.proposed), roi: roi(o.roi) };
    }),
    tl: type === "wc" ? [] : arr(p.tl, 6).map((t) => {
      const o = (t || {}) as Obj;
      return {
        purpose: txt(o.purpose, 80), amount: num(o.amount), roi: roi(o.roi),
        tenorMonths: num(o.tenorMonths, 0, 360) || 84, moratoriumMonths: num(o.moratoriumMonths, 0, 60),
        repayment: o.repayment === "emi" ? "emi" : "fixed", startMonth: month(o.startMonth),
        land: num(o.land), building: num(o.building), plant: num(o.plant),
      };
    }),
    existing: arr(p.existing, 10).map((e) => {
      const o = (e || {}) as Obj;
      return {
        lender: o.lender === "our" ? "our" : "other", kind: o.kind === "secured" ? "secured" : "unsecured",
        amount: num(o.amount), outstanding: num(o.outstanding), openMonth: month(o.openMonth),
        // Unsecured loan with no tenor given: 36 months (pilot owner's default); secured: 0 = not known.
        tenorMonths: num(o.tenorMonths, 0, 360) || (o.kind === "secured" ? 0 : 36),
        repayment: o.repayment === "fixed" ? "fixed" : "emi", roi: num(o.roi, 0, 40),
      };
    }),
    stockMargin: num(p.stockMargin, 0, 100) || 25,
    debtorMargin: num(p.debtorMargin, 0, 100) || 25,
    sales: {
      accCurrent: num(p.salesAccCurrent), accNext: num(p.salesAccNext),
      tillDate: num(p.salesTillDate), tillMonth: month(p.salesTillMonth),
    },
  };
}

/** One-line summary, e.g. "CC 150 → 250; TL 100 (84 m)". */
export function proposalSummary(p: CmaProposal): string {
  const wc = p.wc.filter((w) => w.proposed > 0).map((w) => `${w.name} ${w.existing ? `${w.existing} → ` : ""}${w.proposed}`);
  const tl = p.tl.filter((t) => t.amount > 0).map((t) => `TL ${t.amount} (${t.tenorMonths} m)`);
  return [...wc, ...tl].join("; ");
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

// ── Access codes (2027-01-01) ─────────────────────────────────────────
// A signed-in officer who is not on the allowlist can enter a code (e.g. from
// the Why Today 2027 magazine) to be approved at once. Each code has a cap on
// redemptions and an expiry. Override or add codes with the Netlify env
// CMA_ACCESS_CODES, JSON like {"WHYTODAY2027":{"maxUses":200,"expires":"2027-03-31T23:59:59+05:30"}}.
type AccessCode = { maxUses: number; expires: string };
const DEFAULT_CODES: Record<string, AccessCode> = {
  WHYTODAY2027: { maxUses: 200, expires: "2027-03-31T23:59:59+05:30" },
};
function accessCodes(): Record<string, AccessCode> {
  try {
    const env = process.env.CMA_ACCESS_CODES;
    if (env) return JSON.parse(env) as Record<string, AccessCode>;
  } catch {
    /* fall back to the defaults */
  }
  return DEFAULT_CODES;
}
export async function redeemAccessCode(email: string, raw: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const code = raw.trim().toUpperCase().replace(/\s+/g, "");
  const def = accessCodes()[code];
  if (!def) return { ok: false, error: "That code is not valid. Check it and try again." };
  if (Date.now() > Date.parse(def.expires)) return { ok: false, error: "That code has expired." };
  const key = `code/${code}`;
  const used = ((await store().get(key, { type: "json" })) as string[] | null) ?? [];
  if (!used.includes(email)) {
    if (used.length >= def.maxUses) return { ok: false, error: "That code has been fully used. Ask the Why Today team for access." };
    await store().setJSON(key, [...used, email]);
  }
  await setAllowlist([...(await getAllowlist()), email]);
  return { ok: true };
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
