import { getStore } from "@netlify/blobs";
import type { BankersDeskDay, BankersDeskStory } from "@/lib/types";

/**
 * Reads Bankers' Desk content from Netlify Blobs. Only call from a
 * request-time context (route handler / dynamic page): getStore() throws
 * during a static build pass. Every read degrades to null on failure.
 */
const STORE = "why-today-bankers-desk";

// Local preview only: BANKERS_DESK_FIXTURE=/path/to/day.json reads a day
// file from disk instead of Blobs. Never set in production.
async function fixture(): Promise<BankersDeskDay | null> {
  const f = process.env.BANKERS_DESK_FIXTURE;
  if (!f) return null;
  const { readFile } = await import("node:fs/promises");
  return JSON.parse(await readFile(f, "utf8")) as BankersDeskDay;
}

export async function getLatestBankersDay(): Promise<BankersDeskDay | null> {
  try {
    const fx = await fixture();
    if (fx) return fx;
    const raw = await getStore(STORE).get("latest", { type: "text" });
    return raw ? (JSON.parse(raw) as BankersDeskDay) : null;
  } catch {
    return null;
  }
}

export async function getBankersStory(slug: string): Promise<BankersDeskStory | null> {
  if (!/^[a-z0-9-]{3,120}$/.test(slug)) return null;
  try {
    const fx = await fixture();
    if (fx) return fx.stories.find((s) => s.slug === slug) ?? null;
    const raw = await getStore(STORE).get(`story/${slug}`, { type: "text" });
    return raw ? (JSON.parse(raw) as BankersDeskStory) : null;
  } catch {
    return null;
  }
}

export function formatDeskDate(date: string): string {
  const d = new Date(`${date}T00:00:00+05:30`);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
}
