import { QUIZ_CATEGORIES, QUIZ_SCALES } from "@/lib/promotionQuiz";

/** Shared by the quiz page (metadata + challenge banner), the score-card
 *  image route and the client share buttons, so all three agree on what
 *  a share link means. Everything here is sanitised: share-link params
 *  are attacker-controlled text that ends up in page titles and images. */

export type QuizChallenge = { score: number; total: number; cat: string; by: string | null };

export function quizCatLabel(cat: string): string | null {
  if (cat === "mixed") return "Mixed mock test";
  const sc = /^scale([1-5])$/.exec(cat);
  if (sc) return QUIZ_SCALES.find((x) => x.s === Number(sc[1]))?.name + " mock test";
  return QUIZ_CATEGORIES.find((c) => c.id === cat)?.name ?? null;
}

function first(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v;
}

export function parseChallenge(sp: Record<string, string | string[] | undefined>): QuizChallenge | null {
  const score = parseInt(first(sp.s) ?? "", 10);
  const total = parseInt(first(sp.n) ?? "", 10);
  const cat = first(sp.c) ?? "";
  if (!Number.isFinite(score) || !Number.isFinite(total)) return null;
  if (total < 1 || total > 50 || score < 0 || score > total) return null;
  if (!quizCatLabel(cat)) return null;
  const rawBy = (first(sp.by) ?? "").replace(/[^\p{L} .'-]/gu, "").trim().slice(0, 24);
  return { score, total, cat, by: rawBy || null };
}

export function challengeQuery(c: QuizChallenge): string {
  const p = new URLSearchParams({ s: String(c.score), n: String(c.total), c: c.cat });
  if (c.by) p.set("by", c.by);
  return p.toString();
}
