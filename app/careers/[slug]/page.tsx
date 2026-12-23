import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BankersShare from "@/components/BankersShare";
import CareerDocs from "@/components/CareerDocs";
import CareerEligibility from "@/components/CareerEligibility";
import { daysLeft, daysLeftLabel, formatCareerDate, getCareer, type CareerJob } from "@/lib/careers";

// Content lives in Netlify Blobs and changes daily without a deploy.
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const j = await getCareer(slug);
  if (!j) return { title: "Careers desk — Why Today" };
  const title = `${j.org} ${j.post}: ${j.posts} ${j.posts === 1 ? "post" : "posts"}, apply by ${formatCareerDate(j.lastDate)}`;
  const image = `/api/careers/card?slug=${encodeURIComponent(slug)}`;
  return {
    title: `${title} — Why Today`,
    description: j.summary,
    alternates: { canonical: `/careers/${slug}` },
    openGraph: { title, description: j.summary, type: "article", images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description: j.summary, images: [image] },
  };
}

// Google Calendar's own "add event" page: two days before the last date, or
// on the last date itself once that has passed. Works from any phone browser.
function reminderUrl(j: CareerJob, left: number): string {
  const d = new Date(`${j.lastDate}T00:00:00Z`);
  if (left > 2) d.setUTCDate(d.getUTCDate() - 2);
  const start = d.toISOString().slice(0, 10).replaceAll("-", "");
  d.setUTCDate(d.getUTCDate() + 1);
  const end = d.toISOString().slice(0, 10).replaceAll("-", "");
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: `Apply: ${j.org} ${j.post} (closes ${formatCareerDate(j.lastDate)})`,
    dates: `${start}/${end}`,
    details: `https://whytoday.in/careers/${j.slug}`,
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}

function jobPosting(j: CareerJob) {
  const esc = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: j.post,
    description: `<p>${esc(j.summary)}</p><ul>${j.eligibility.map((e) => `<li>${esc(e.label)}: ${esc(e.text)}</li>`).join("")}</ul>`,
    identifier: { "@type": "PropertyValue", name: j.org, value: j.advt },
    datePosted: j.opensOn,
    validThrough: `${j.lastDate}T23:59:59+05:30`,
    hiringOrganization: { "@type": "Organization", name: j.org },
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressCountry: "IN", ...(j.locality ? { addressLocality: j.locality } : {}) } },
    directApply: false,
  };
}

const APPLY = { online: "Apply on official site", post: "Get the official form", email: "How to apply" };

export default async function CareerPage({ params }: Props) {
  const { slug } = await params;
  const j = await getCareer(slug);
  if (!j) notFound();
  const left = daysLeft(j.lastDate);
  const open = left >= 0;

  return (
    <main className="mx-auto max-w-2xl px-5 pt-3 pb-24" style={{ color: "var(--navy)" }}>
      {open && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPosting(j)).replaceAll("<", "\\u003c") }} />}
      <div className="flex items-center justify-between gap-3 text-[13.5px] font-semibold">
        <Link href="/careers" className="inline-flex min-h-11 items-center">
          ← Careers desk
        </Link>
        {open && (
          <a href={reminderUrl(j, left)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">
            Remind me ↗
          </a>
        )}
      </div>
      <p className="text-[14px] font-semibold text-[var(--text-secondary)] mt-2">{j.org}</p>
      <h1 className="font-display text-[30px] leading-[1.15] mt-1 text-balance">{j.post}</h1>
      <p className="text-[15.5px] leading-relaxed mt-2.5">{j.summary}</p>
      <div
        className="mt-4 flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-[15px]"
        style={{ background: open ? "var(--gold-light)" : "#e7e2d6" }}
      >
        <strong>{open ? daysLeftLabel(left) : "Applications closed"}</strong>
        <span>
          {open ? "Closes" : "Closed"} {formatCareerDate(j.lastDate)}
        </span>
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-5 mt-6">
        {j.facts.map((f) => (
          <div key={f.label}>
            <dt className="text-[13px] text-[var(--text-secondary)] first-letter:uppercase">{f.label}</dt>
            <dd className="text-[17px] font-bold leading-snug mt-0.5">{f.value}</dd>
            {f.note && <dd className="text-[13px] leading-snug text-[var(--text-secondary)] mt-0.5">{f.note}</dd>}
          </div>
        ))}
      </dl>

      <div className="mt-8 space-y-8">
        <section aria-labelledby="who-title">
          <h2 id="who-title" className="font-display text-[22px]">
            Who can apply
          </h2>
          <dl className="mt-2 border-t" style={{ borderColor: "var(--border)" }}>
            {j.eligibility.map((e) => (
              <div key={e.label} className="border-b py-3" style={{ borderColor: "var(--border)" }}>
                <dt className="text-[14px] font-bold">{e.label}</dt>
                <dd className="text-[15px] leading-relaxed mt-0.5">{e.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        {open && j.check && <CareerEligibility check={j.check} />}
        <CareerDocs slug={j.slug} documents={j.documents} />

        {j.beforeYouApply.length > 0 && (
          <section className="rounded-xl p-4" style={{ background: "#f6efdf" }} aria-labelledby="before-title">
            <h2 id="before-title" className="text-[15px] font-bold">
              Before you apply
            </h2>
            <ul className="mt-1.5 list-disc space-y-1.5 pl-5 text-[14.5px] leading-relaxed">
              {j.beforeYouApply.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </section>
        )}

        <BankersShare title={`${j.org}: ${j.post}`} path={`/careers/${j.slug}`} intro="Eligibility, documents and the official apply link:" label="Share this opening" />

        <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
          Advt {j.advt}. {j.verifiedNote} Checked {formatCareerDate(j.verifiedOn)}. The employer&apos;s official notice is always final, and
          Why Today does not collect applications.
        </p>
      </div>

      {/* Sits just above the fixed bottom nav. */}
      <div className="fixed inset-x-0 bottom-20 z-40 border-t bg-white" style={{ borderColor: "var(--border)" }}>
        <div className="mx-auto grid max-w-2xl grid-cols-[2fr_3fr] gap-2.5 px-5 py-2.5">
          <a
            href={j.noticeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex min-h-12 items-center justify-center rounded-xl border-[1.5px] text-[14px] font-bold ${open ? "" : "col-span-2"}`}
            style={{ borderColor: "var(--navy)" }}
          >
            Official notice
          </a>
          {open && (
            <a
              href={j.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center rounded-xl text-[15px] font-bold text-white"
              style={{ background: "var(--navy)" }}
            >
              {APPLY[j.applyMode]}
            </a>
          )}
        </div>
      </div>
    </main>
  );
}
