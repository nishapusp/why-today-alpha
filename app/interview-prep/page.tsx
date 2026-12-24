import type { Metadata } from "next";
import Link from "next/link";
import BankersShare from "@/components/BankersShare";
import InterviewList from "@/components/InterviewList";
import { BANKS, BANKS_META, CHECKED_ON, QUESTIONS, SCALES, TOPICS, scaleRange, topicName } from "@/lib/interview";

const title = "Bank promotion interview preparation";
const description = `${QUESTIONS.length} interview questions for Scale I to V, each explained in detail, and the latest results of ${BANKS.length} banks compared with their peers.`;

export const metadata: Metadata = {
  title: `${title} — Why Today`,
  description,
  alternates: { canonical: "/interview-prep" },
  openGraph: { title, description, url: "/interview-prep", type: "website", images: [{ url: "/api/interview-prep/card", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/api/interview-prep/card"] },
};

const checked = new Date(`${CHECKED_ON}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function InterviewPrepPage() {
  const cards = QUESTIONS.map((q) => ({ id: q.id, topic: q.topic, topicName: topicName(q.topic), scales: q.scales, range: scaleRange(q.scales), q: q.q }));
  return (
    <main className="mx-auto max-w-2xl px-5 pt-5 pb-16" style={{ color: "var(--navy)" }}>
      <div className="flex items-center justify-between gap-3">
        <Link href="/bankers-desk" className="inline-flex min-h-11 items-center text-[13.5px] font-semibold">
          ← Bankers&apos; Desk
        </Link>
        <BankersShare
          compact="light"
          label="Share"
          title="Bank promotion interview preparation on Why Today"
          intro="Questions for Scale I to V with full explanations, and bank results compared with peers:"
          path="/interview-prep"
        />
      </div>
      <h1 className="font-display text-[34px] leading-[1.1] mt-1">Interview preparation</h1>
      <p className="text-[15.5px] leading-relaxed text-[var(--text-secondary)] mt-2">
        Choose an answer, then read why it works, how to say it to the panel and what they may ask next.
      </p>

      <section className="mt-6 rounded-2xl p-5 text-white" style={{ background: "var(--navy)" }} aria-labelledby="bank-title">
        <h2 id="bank-title" className="font-display text-[23px] leading-tight">
          Know your bank&apos;s numbers
        </h2>
        <p className="text-[14.5px] leading-relaxed text-white/80 mt-2">
          {BANKS_META.quarterEnded} quarter results of {BANKS.length} banks, compared with peers, with an answer you can adapt.
        </p>
        <Link
          href="/interview-prep/banks"
          className="mt-4 flex min-h-12 items-center justify-center rounded-xl text-[15px] font-bold"
          style={{ background: "var(--gold-light)", color: "var(--navy)" }}
        >
          Find your bank
        </Link>
      </section>

      <Link href="/interview-prep/changes" className="mt-4 block rounded-2xl p-5" style={{ background: "#f6efdf" }}>
        <span className="block font-display text-[21px] leading-tight">Changes ahead for banks</span>
        <span className="mt-1.5 block text-[14.5px] leading-relaxed">
          ECL, Basel capital rules, Ind AS and customer protection: what starts when, and how to prepare. →
        </span>
      </Link>

      <InterviewList cards={cards} topics={TOPICS} scales={SCALES} />

      <p className="text-[13px] leading-relaxed text-[var(--text-secondary)] mt-6">
        Written by Why Today for practice; these are not leaked or official questions. Recent rule changes and bank figures were checked on {checked}. Follow your
        bank&apos;s own circulars and check for changes before your interview.
      </p>
    </main>
  );
}
