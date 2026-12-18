import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getQuizProgress, recordQuizAttempt, resetQuizSeen } from "@/lib/promotionQuizProgress";
import { QUIZ_CATEGORIES, QUIZ_QUESTIONS } from "@/lib/promotionQuiz";

// No-param GET touching Blobs: must never be statically executed at build
// time (see the /api/quick-reads lesson — that can fail the whole build).
export const dynamic = "force-dynamic";

const VALID_IDS = new Set(QUIZ_QUESTIONS.map((q) => q.id));
const VALID_CATS = new Set([...QUIZ_CATEGORIES.map((c) => c.id), "mixed", "scale1", "scale2", "scale3", "scale4", "scale5"]);

export async function GET() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  return NextResponse.json(await getQuizProgress(userId));
}

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Not signed in." }, { status: 401 });

  let body: { ids?: unknown; cat?: unknown; score?: unknown; total?: unknown; reset?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }

  const ids = Array.isArray(body.ids) ? body.ids.filter((x): x is string => typeof x === "string" && VALID_IDS.has(x)) : [];

  if (body.reset === true) {
    return NextResponse.json(await resetQuizSeen(userId, ids));
  }

  const cat = typeof body.cat === "string" && VALID_CATS.has(body.cat) ? body.cat : null;
  const score = typeof body.score === "number" ? Math.max(0, Math.floor(body.score)) : null;
  const total = typeof body.total === "number" ? Math.max(1, Math.floor(body.total)) : null;
  if (!cat || score === null || total === null || score > total || ids.length === 0) {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }

  const updated = await recordQuizAttempt(userId, ids, { cat, score, total, at: new Date().toISOString() });
  return NextResponse.json(updated);
}
