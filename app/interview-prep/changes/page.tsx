import type { Metadata } from "next";
import Link from "next/link";
import BankersShare from "@/components/BankersShare";
import { CHANGES } from "@/lib/interview";

const title = "ECL, Basel and Ind AS: changes ahead for banks";
const description = "What starts when for Indian banks from January 2027, what it means and how to prepare for it.";

export const metadata: Metadata = {
  title: `${title} — Why Today`,
  description,
  alternates: { canonical: "/interview-prep/changes" },
  openGraph: { title, description, url: "/interview-prep/changes", type: "website", images: [{ url: "/api/interview-prep/card?page=changes", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/api/interview-prep/card?page=changes"] },
};

export default function ChangesPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 pt-5 pb-16" style={{ color: "var(--navy)" }}>
      <div className="flex items-center justify-between gap-3">
        <Link href="/interview-prep" className="inline-flex min-h-11 items-center text-[13.5px] font-semibold">
          ← Interview preparation
        </Link>
        <BankersShare compact="light" label="Share" title={title} intro="What starts when, and how to prepare:" path="/interview-prep/changes" />
      </div>
      <h1 className="font-display text-[31px] leading-[1.12] mt-1">Changes ahead for banks</h1>
      <p className="text-[15.5px] leading-relaxed text-[var(--text-secondary)] mt-2">
        &ldquo;Final&rdquo; means the rule has been issued. Always check for a later amendment before your interview.
      </p>
      {CHANGES.map((g) => (
        <section key={g.when} className="mt-8" aria-label={g.when}>
          <h2 className="font-display text-[23px]">{g.when}</h2>
          <ul className="mt-2 border-t" style={{ borderColor: "var(--border)" }}>
            {g.items.map((c) => (
              <li key={c.title} className="border-b py-4" style={{ borderColor: "var(--border)" }}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[16.5px] font-bold leading-snug">{c.title}</h3>
                  <span
                    className="shrink-0 rounded-full px-2.5 py-0.5 text-[12.5px] font-semibold"
                    style={c.status === "Final" ? { background: "var(--navy)", color: "#fff" } : { background: "#f1ead9" }}
                  >
                    {c.status}
                  </span>
                </div>
                <p className="mt-1.5 text-[15.5px] leading-relaxed">{c.what}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed">
                  <strong>Prepare: </strong>
                  {c.prepare}
                </p>
                <div className="mt-1 flex flex-wrap gap-x-5 text-[14px]">
                  <Link href={`/interview-prep/${c.question}`} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                    Practise the question
                  </Link>
                  <a
                    href={c.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-[var(--text-secondary)] underline underline-offset-4"
                  >
                    {c.source.name} ↗
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
