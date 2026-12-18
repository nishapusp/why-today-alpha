import { getStore } from "@netlify/blobs";

/**
 * Per-user promotion-quiz progress, kept in Netlify Blobs (not git) so
 * saving progress never triggers a deploy — same pattern as
 * lib/preferences.ts and Quick Reads.
 */
export type QuizAttempt = { cat: string; score: number; total: number; at: string };
export type QuizProgress = { seen: string[]; attempts: QuizAttempt[] };

const MAX_ATTEMPTS = 200;

function store() {
  return getStore("why-today-promotion-quiz");
}

export async function getQuizProgress(userId: string): Promise<QuizProgress> {
  try {
    const raw = await store().get(userId, { type: "text" });
    if (!raw) return { seen: [], attempts: [] };
    const p = JSON.parse(raw);
    return {
      seen: Array.isArray(p.seen) ? p.seen.filter((x: unknown) => typeof x === "string") : [],
      attempts: Array.isArray(p.attempts) ? p.attempts : [],
    };
  } catch {
    return { seen: [], attempts: [] };
  }
}

export async function recordQuizAttempt(
  userId: string,
  ids: string[],
  attempt: QuizAttempt
): Promise<QuizProgress> {
  const current = await getQuizProgress(userId);
  const seen = Array.from(new Set([...current.seen, ...ids]));
  const attempts = [...current.attempts, attempt].slice(-MAX_ATTEMPTS);
  const updated = { seen, attempts };
  await store().set(userId, JSON.stringify(updated));
  return updated;
}

export async function resetQuizSeen(userId: string, ids: string[]): Promise<QuizProgress> {
  const current = await getQuizProgress(userId);
  const drop = new Set(ids);
  const updated = { seen: current.seen.filter((x) => !drop.has(x)), attempts: current.attempts };
  await store().set(userId, JSON.stringify(updated));
  return updated;
}
