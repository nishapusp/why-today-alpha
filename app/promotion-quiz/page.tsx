import type { Metadata } from "next";
import PromotionQuiz from "@/components/PromotionQuiz";
import { QUIZ_QUESTIONS } from "@/lib/promotionQuiz";
import { challengeQuery, parseChallenge, quizCatLabel } from "@/lib/promotionQuizShare";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const BASE_TITLE = "Bank Promotion Mock Tests 2026-27 — Why Today";
const BASE_DESC = `Free practice for bank promotion exams: ${QUIZ_QUESTIONS.length} questions on banking laws, credit & recovery, risk, economy & Budget, KYC/AML and 2026 current affairs, with an explanation for every answer.`;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const ch = parseChallenge(await searchParams);
  // A shared score link gets its own title and card, so the WhatsApp
  // preview shows "X scored 21/25 … can you beat it?".
  const title = ch
    ? `${ch.by ?? "A banker"} scored ${ch.score}/${ch.total} in ${quizCatLabel(ch.cat)}. Can you beat it?`
    : BASE_TITLE;
  const description = ch ? `Take the same free bank promotion mock test on Why Today. ${BASE_DESC}` : BASE_DESC;
  const image = ch ? `/api/promotion-quiz/card?${challengeQuery(ch)}` : "/api/promotion-quiz/card";
  const url = ch ? `/promotion-quiz?${challengeQuery(ch)}` : "/promotion-quiz";
  return {
    title,
    description,
    alternates: { canonical: "/promotion-quiz" },
    openGraph: { title, description, url, type: "website", images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function PromotionQuizPage({ searchParams }: Props) {
  const challenge = parseChallenge(await searchParams);
  return <PromotionQuiz challenge={challenge} />;
}
