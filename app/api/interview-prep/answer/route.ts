import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getStore } from "@netlify/blobs";
import { getQuestion } from "@/lib/interview";
import { MAX_AUDIO_BYTES, MAX_TEXT, assessAnswer, isOurWav } from "@/lib/interviewFeedback";

// Feedback on a spoken answer. Signed-in users only, with a daily limit per
// person and for the whole site, because every call uses the Gemini quota.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const PER_USER = Number(process.env.INTERVIEW_DAILY_PER_USER) || 5;
const PER_SITE = Number(process.env.INTERVIEW_DAILY_TOTAL) || 200;

const fail = (status: number, error: string) => NextResponse.json({ error }, { status });

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return fail(401, "Please sign in to get feedback.");
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return fail(503, "Feedback is not available right now.");
  if (Number(req.headers.get("content-length") ?? 0) > MAX_AUDIO_BYTES + 10_000) return fail(413, "The recording is too long.");

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return fail(400, "The answer could not be read. Please try again.");
  }
  const q = getQuestion(String(form.get("id") ?? ""));
  if (!q) return fail(400, "This question was not found.");

  let answer: { wav: Buffer } | { text: string };
  const audio = form.get("audio");
  if (audio instanceof File) {
    if (audio.size > MAX_AUDIO_BYTES) return fail(413, "The recording is too long.");
    const wav = Buffer.from(await audio.arrayBuffer());
    if (!isOurWav(wav)) return fail(400, "The recording could not be read. Please try again.");
    answer = { wav };
  } else {
    const text = String(form.get("text") ?? "").trim();
    if (text.length < 20) return fail(400, "Please give a fuller answer.");
    if (text.length > MAX_TEXT) return fail(413, "The answer is too long.");
    answer = { text };
  }

  // Counts only: no answers or recordings are kept.
  const day = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  const userKey = `${day}/user/${userId}`;
  const siteKey = `${day}/total`;
  const store = getStore({ name: "why-today-interview-usage", consistency: "strong" });
  const read = async (k: string) => Number((await store.get(k, { type: "text" })) ?? 0) || 0;
  let mine: number;
  try {
    const [m, all] = await Promise.all([read(userKey), read(siteKey)]);
    if (m >= PER_USER) return fail(429, `You have used today's ${PER_USER} feedback answers. More tomorrow.`);
    if (all >= PER_SITE) return fail(429, "Today's feedback limit for the site is over. Please try tomorrow.");
    mine = m + 1;
    await Promise.all([store.set(userKey, String(mine)), store.set(siteKey, String(all + 1))]);
  } catch {
    return fail(503, "Feedback is not available right now."); // never run without a working limit
  }

  try {
    const feedback = await assessAnswer(q, answer, apiKey);
    return NextResponse.json({ feedback, left: Math.max(0, PER_USER - mine) });
  } catch (err) {
    console.error("interview feedback failed:", err instanceof Error ? err.message : err);
    // A failed attempt should not cost the candidate one of today's answers.
    await store.set(userKey, String(mine - 1)).catch(() => {});
    return fail(502, "The feedback did not come through. Please try again.");
  }
}
