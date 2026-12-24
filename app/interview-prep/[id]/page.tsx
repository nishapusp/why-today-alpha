import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BankersShare from "@/components/BankersShare";
import InterviewAnswer from "@/components/InterviewAnswer";
import InterviewSpeak from "@/components/InterviewSpeak";
import { QUESTIONS, getQuestion, scaleRange, topicName } from "@/lib/interview";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return QUESTIONS.map((q) => ({ id: q.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const q = getQuestion(id);
  if (!q) return { title: "Interview preparation — Why Today" };
  const description = `Bank promotion interview question for ${scaleRange(q.scales)}, with a full explanation and a model answer.`;
  const image = `/api/interview-prep/card?q=${q.id}`;
  return {
    title: `${q.q} — Interview preparation`,
    description,
    alternates: { canonical: `/interview-prep/${q.id}` },
    openGraph: { title: q.q, description, url: `/interview-prep/${q.id}`, type: "article", images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: q.q, description, images: [image] },
  };
}

export default async function InterviewQuestionPage({ params }: Props) {
  const { id } = await params;
  const q = getQuestion(id);
  if (!q) notFound();
  const at = QUESTIONS.findIndex((x) => x.id === id);
  // Following questions in order, wrapping round; the client picks the first for the reader's scale.
  const upcoming = [...QUESTIONS.slice(at + 1), ...QUESTIONS.slice(0, at)].map(({ id, q, scales }) => ({ id, q, scales }));

  return (
    <main className="mx-auto max-w-2xl px-5 pt-5 pb-16" style={{ color: "var(--navy)" }}>
      <Link href="/interview-prep" className="inline-flex min-h-11 items-center text-[13.5px] font-semibold">
        ← All questions
      </Link>
      <p className="text-[14px] font-semibold text-[var(--text-secondary)] mt-1">
        {topicName(q.topic)} · {scaleRange(q.scales)}
      </p>
      <h1 className="font-display text-[27px] leading-[1.2] mt-1.5 text-balance">{q.q}</h1>
      <InterviewSpeak key={`speak-${q.id}`} id={q.id} />
      <InterviewAnswer key={q.id} question={q} upcoming={upcoming} />
      <div className="mt-8">
        <BankersShare title={q.q} path={`/interview-prep/${q.id}`} intro="Bank promotion interview question, explained on Why Today:" label="Share this question" />
      </div>
    </main>
  );
}
