import { getStore } from "@netlify/blobs";

/**
 * Careers desk (/careers): verified banking and finance openings.
 *
 * Content lives in Netlify Blobs (store "why-today-careers", key "latest"),
 * published from the data-only branch `careers-data`, so the daily refresh
 * never triggers a Netlify deploy. Same pattern as lib/bankersDesk.ts.
 * Only call the getters at request time: getStore() throws in a static build.
 */
export type CareerOption = { label: string; labelSc?: string; ok: boolean };

export type CareerCheck = {
  scope: string; // what this quick check covers, e.g. "the general RDBS posts"
  asOn: string; // YYYY-MM-DD: date on which age is counted
  minAge?: number;
  maxAge?: number;
  relax?: { obc?: number; sc?: number };
  question: string;
  options: CareerOption[];
  note?: string;
};

export type CareerJob = {
  slug: string;
  org: string;
  post: string;
  advt: string;
  posts: number;
  tags: ("exam" | "lateral" | "contract" | "deputation" | "senior")[];
  opensOn: string; // YYYY-MM-DD
  lastDate: string; // YYYY-MM-DD
  whoFor: string; // one short line for the list card
  summary: string; // 1-3 sentences, plain English
  facts: { label: string; value: string; note?: string }[]; // up to 6
  eligibility: { label: string; text: string }[];
  check?: CareerCheck;
  documents: { name: string; spec?: string }[];
  beforeYouApply: string[];
  applyMode: "online" | "post" | "email";
  applyUrl: string;
  noticeUrl: string;
  locality?: string;
  verified: "notice" | "cross";
  verifiedOn: string; // YYYY-MM-DD
  verifiedNote: string;
};

export type CareersData = { date: string; generatedAt: string; featured?: string; jobs: CareerJob[] };

const STORE = "why-today-careers";

// Local preview only: CAREERS_FIXTURE=/path/to/openings.json. Never set in production.
async function read(): Promise<CareersData | null> {
  try {
    const f = process.env.CAREERS_FIXTURE;
    if (f) {
      const { readFile } = await import("node:fs/promises");
      return JSON.parse(await readFile(f, "utf8")) as CareersData;
    }
    const raw = await getStore(STORE).get("latest", { type: "text" });
    return raw ? (JSON.parse(raw) as CareersData) : null;
  } catch {
    return null;
  }
}

export function todayIST(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}

/** Whole days from today (IST) to the last date. 0 = closes today, negative = closed. */
export function daysLeft(lastDate: string, today = todayIST()): number {
  return Math.round((Date.parse(`${lastDate}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 86400000);
}

export function daysLeftLabel(n: number): string {
  if (n < 0) return "Closed";
  if (n === 0) return "Closes today";
  return n === 1 ? "1 day left" : `${n} days left`;
}

/** Openings still accepting applications, soonest last date first. */
export async function getOpenCareers(): Promise<{ date: string; featured?: string; jobs: CareerJob[] }> {
  const d = await read();
  const today = todayIST();
  const jobs = (d?.jobs ?? [])
    .filter((j) => daysLeft(j.lastDate, today) >= 0)
    .sort((a, b) => a.lastDate.localeCompare(b.lastDate) || b.posts - a.posts);
  return { date: d?.date ?? "", featured: d?.featured, jobs };
}

/** Any opening still in the published file, including one that closed recently. */
export async function getCareer(slug: string): Promise<CareerJob | null> {
  if (!/^[a-z0-9-]{3,120}$/.test(slug)) return null;
  return (await read())?.jobs.find((j) => j.slug === slug) ?? null;
}

export function formatCareerDate(date: string, withYear = true): string {
  return new Date(`${date}T00:00:00+05:30`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    ...(withYear ? { year: "numeric" } : {}),
    timeZone: "Asia/Kolkata",
  });
}
