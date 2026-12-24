import type { Metadata } from "next";
import Link from "next/link";
import BankersShare from "@/components/BankersShare";
import CareersList, { type CareerCard } from "@/components/CareersList";
import { BANKS, QUESTIONS } from "@/lib/interview";
import { daysLeft, daysLeftLabel, formatCareerDate, getOpenCareers } from "@/lib/careers";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Careers desk: banking and finance openings — Why Today",
  description:
    "Current bank and financial-sector vacancies with eligibility in plain English, documents to keep ready and links to the employer's own application page.",
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers desk: banking and finance openings",
    description: "Eligibility in plain English, documents to keep ready, and official apply links.",
    url: "/careers",
    type: "website",
    images: [{ url: "/api/careers/card", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers desk: banking and finance openings",
    description: "Eligibility in plain English, documents to keep ready, and official apply links.",
    images: ["/api/careers/card"],
  },
};

export default async function CareersPage() {
  const { date, featured, jobs } = await getOpenCareers();
  const top = jobs.find((j) => j.slug === featured) ?? jobs[0];
  const cards: CareerCard[] = jobs.map((j) => {
    const n = daysLeft(j.lastDate);
    const [day, mon] = formatCareerDate(j.lastDate, false).split(" ");
    return { slug: j.slug, org: j.org, post: j.post, posts: j.posts, whoFor: j.whoFor, tags: j.tags, day, mon, n, left: daysLeftLabel(n) };
  });

  return (
    <main className="mx-auto max-w-2xl px-5 pt-5 pb-10" style={{ color: "var(--navy)" }}>
      <div className="flex items-center justify-between gap-3">
        <Link href="/bankers-desk" className="inline-flex min-h-11 items-center text-[13.5px] font-semibold">
          ← Bankers&apos; Desk
        </Link>
        <BankersShare
          compact="light"
          label="Share"
          title="Banking and finance openings on Why Today"
          intro="Checked daily, with eligibility in plain English and official apply links:"
          path="/careers"
        />
      </div>
      <h1 className="font-display text-[34px] leading-[1.1] mt-1">Careers desk</h1>
      <p className="text-[15px] leading-relaxed text-[var(--text-secondary)] mt-2">
        Banking and finance openings, sorted by last date. Every apply link goes to the employer&apos;s own site.
      </p>
      {date && <p className="text-[13px] text-[var(--text-secondary)] mt-1.5">Updated {formatCareerDate(date)}</p>}

      <Link href="/interview-prep" className="mt-5 block rounded-2xl p-5" style={{ background: "#f6efdf" }}>
        <span className="block font-display text-[21px] leading-tight">Prepare for your interview</span>
        <span className="mt-1.5 block text-[14.5px] leading-relaxed">
          {QUESTIONS.length} questions for Scale I to V explained in detail, and the results of {BANKS.length} banks compared. →
        </span>
      </Link>

      {top ? (
        <>
          <section className="mt-5 rounded-2xl p-5 text-white" style={{ background: "var(--navy)" }} aria-labelledby="top-job">
            <div className="flex justify-between gap-3 text-[13px] font-semibold">
              <span style={{ color: "var(--gold-light)" }}>Editor&apos;s pick</span>
              <span className="text-white/80">{daysLeftLabel(daysLeft(top.lastDate))}</span>
            </div>
            <h2 id="top-job" className="font-display text-[25px] leading-[1.2] mt-3">
              {top.org}: {top.post}
            </h2>
            <p className="text-[14.5px] leading-relaxed text-white/80 mt-2">{top.summary}</p>
            <dl className="grid grid-cols-3 gap-3 mt-4 py-3 border-y border-white/20">
              {top.facts.slice(0, 3).map((f) => (
                <div key={f.label} className="flex flex-col-reverse justify-end">
                  <dt className="text-[12px] leading-snug text-white/75">{f.label}</dt>
                  <dd className="text-[17px] leading-tight font-bold">{f.value}</dd>
                </div>
              ))}
            </dl>
            <Link
              href={`/careers/${top.slug}`}
              className="mt-4 flex min-h-12 items-center justify-center rounded-xl text-[15px] font-bold"
              style={{ background: "var(--gold-light)", color: "var(--navy)" }}
            >
              {top.check ? "Check if I'm eligible" : "See the details"}
            </Link>
          </section>
          <CareersList jobs={cards} />
        </>
      ) : (
        <p className="mt-8 text-[15px] leading-relaxed">No checked openings to show right now. New ones are added every morning.</p>
      )}

      <aside className="mt-6 rounded-xl p-4 text-[14px] leading-relaxed" style={{ background: "#f6efdf" }}>
        <strong>Never pay anyone for a job.</strong>{" "}
        Official exam fees are paid only on the employer&apos;s own application page.
      </aside>
      <p className="text-[12.5px] leading-relaxed text-[var(--text-secondary)] mt-4">
        Why Today is not a recruiter and does not collect applications. The employer&apos;s official notice is always final.
      </p>
    </main>
  );
}
