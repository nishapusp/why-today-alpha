import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBankersStory, getLatestBankersDay, formatDeskDate } from "@/lib/bankersDesk";
import { kindColor } from "@/lib/bankersDeskStyle";
import BankersShare from "@/components/BankersShare";

// Content lives in Netlify Blobs and changes daily without a deploy.
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = await getBankersStory(slug);
  if (!s) return { title: "Bankers' Desk — Why Today" };
  const image = `/api/bankers-desk/card?slug=${encodeURIComponent(slug)}`;
  return {
    title: `${s.headline} — Bankers' Desk`,
    description: s.dek,
    alternates: { canonical: `/bankers-desk/${slug}` },
    openGraph: { title: s.headline, description: s.dek, type: "article", images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: s.headline, description: s.dek, images: [image] },
  };
}

function Paras({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i} className={className}>
            {p}
          </p>
        ))}
    </>
  );
}

function SectionTitle({ children, color = "var(--gold)" }: { children: React.ReactNode; color?: string }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="h-[3px] w-6 rounded-full" style={{ background: color }} />
      <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">{children}</h2>
    </div>
  );
}

export default async function BankersStoryPage({ params }: Props) {
  const { slug } = await params;
  const [s, day] = await Promise.all([getBankersStory(slug), getLatestBankersDay()]);
  if (!s) notFound();
  const color = kindColor(s.kind);
  const more = (day?.stories ?? []).filter((x) => x.slug !== s.slug).slice(0, 4);
  const past = [...(s.timeMachine?.pastEvents ?? [])];

  return (
    <main className="mx-auto max-w-2xl pb-16">
      {/* Hero */}
      <header
        className="relative overflow-hidden px-5 pt-5 pb-7 sm:rounded-b-3xl"
        style={{ background: "linear-gradient(165deg, var(--navy) 0%, var(--navy-deep) 100%)" }}
      >
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-30" style={{ background: color, filter: "blur(50px)" }} />
        <Link href="/bankers-desk" className="relative text-[12.5px] font-semibold" style={{ color: "var(--gold-light)" }}>
          ← Bankers&apos; Desk
        </Link>
        <div className="relative mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wide text-white" style={{ background: color }}>
            {s.kind}
          </span>
          <span className="font-mono text-[11px] text-white/60">
            {[s.issuedBy, formatDeskDate(s.date), s.readMinutes ? `${s.readMinutes} min read` : null].filter(Boolean).join(" · ")}
          </span>
        </div>
        <h1 className="relative font-display text-[27px] sm:text-[32px] leading-[1.15] text-white mt-3">{s.headline}</h1>
        <p className="relative text-[15px] leading-relaxed text-white/75 mt-3">{s.dek}</p>

        {(s.effectiveDate || (s.appliesTo && s.appliesTo.length > 0)) && (
          <div className="relative mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {s.effectiveDate && (
              <div className="rounded-2xl bg-white/[0.07] border border-white/10 px-3.5 py-2.5">
                <p className="text-[10.5px] uppercase tracking-wide text-white/50">Effective</p>
                <p className="text-[14.5px] font-semibold text-white mt-0.5">{s.effectiveDate}</p>
              </div>
            )}
            {s.appliesTo && s.appliesTo.length > 0 && (
              <div className="rounded-2xl bg-white/[0.07] border border-white/10 px-3.5 py-2.5">
                <p className="text-[10.5px] uppercase tracking-wide text-white/50">Applies to</p>
                <p className="text-[14px] font-semibold text-white mt-0.5 leading-snug">{s.appliesTo.join(" · ")}</p>
              </div>
            )}
          </div>
        )}
      </header>

      <div className="px-5 space-y-8 mt-6">
        {/* At a glance */}
        <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5" style={{ borderLeft: "4px solid var(--gold)" }}>
          <SectionTitle>At a glance</SectionTitle>
          <ul className="space-y-2.5">
            {s.atAGlance.map((b, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-[var(--text-primary)]">
                <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white" style={{ background: "var(--navy)" }}>
                  {i + 1}
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Key numbers */}
        {s.keyNumbers && s.keyNumbers.length > 0 && (
          <section>
            <SectionTitle>Key numbers</SectionTitle>
            <div className="grid grid-cols-2 gap-2.5">
              {s.keyNumbers.slice(0, 4).map((n) => (
                <div key={n.label} className="rounded-2xl p-4" style={{ background: `${color}14`, border: `1px solid ${color}33` }}>
                  <p className="font-display text-[24px] leading-none" style={{ color }}>
                    {n.value}
                  </p>
                  <p className="text-[12.5px] leading-snug text-[var(--text-secondary)] mt-2">{n.label}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* What changed */}
        <section>
          <SectionTitle>What changed</SectionTitle>
          <div className="space-y-4">
            <Paras text={s.whatChanged} className="text-[16px] leading-[1.75] text-[var(--text-primary)]" />
          </div>
        </section>

        {/* Impact */}
        <section className="space-y-3">
          <div className="rounded-3xl p-5 text-white" style={{ background: "var(--navy)" }}>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: "var(--gold-light)" }}>
              What it means for bankers
            </p>
            <div className="space-y-3 mt-2.5">
              <Paras text={s.forBankers} className="text-[15px] leading-relaxed text-white/90" />
            </div>
          </div>
          {s.forCustomers && (
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">What it means for customers</p>
              <div className="space-y-3 mt-2.5">
                <Paras text={s.forCustomers} className="text-[15px] leading-relaxed text-[var(--text-primary)]" />
              </div>
            </div>
          )}
        </section>

        {/* Action checklist */}
        {s.actionPoints && s.actionPoints.length > 0 && (
          <section>
            <SectionTitle color="#0e9d6e">At the branch: checklist</SectionTitle>
            <ul className="rounded-3xl border border-[var(--border)] divide-y divide-[var(--border)] overflow-hidden">
              {s.actionPoints.map((a, i) => (
                <li key={i} className="flex gap-3 px-4 py-3.5 bg-[var(--surface)]">
                  <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0" aria-hidden>
                    <circle cx="10" cy="10" r="9" fill="#0e9d6e" opacity="0.15" />
                    <path d="M6 10.5l2.5 2.5L14 7.5" stroke="#0e9d6e" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-[14.5px] leading-relaxed text-[var(--text-primary)]">{a}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Time Machine */}
        {s.timeMachine && (
          <section>
            <SectionTitle color="#3767c9">Time Machine: how we got here</SectionTitle>
            <ol className="relative ml-2 border-l-2 border-dashed border-[var(--border)] space-y-5 pl-6">
              {past.map((e, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-2 bg-[var(--bg)]" style={{ borderColor: "var(--slate)" }} />
                  <p className="font-mono text-[11.5px] font-semibold text-[var(--text-secondary)]">{e.period}</p>
                  <p className="font-display text-[16px] text-[var(--text-primary)] leading-snug mt-0.5">{e.headline}</p>
                  <p className="text-[14px] leading-relaxed text-[var(--text-secondary)] mt-1">{e.detail}</p>
                </li>
              ))}
              <li className="relative">
                <span className="absolute -left-[35px] top-0.5 h-5 w-5 rounded-full ring-4 ring-[var(--bg)]" style={{ background: "var(--gold)" }} />
                <p className="font-mono text-[11.5px] font-bold" style={{ color: "var(--gold)" }}>
                  TODAY
                </p>
                <p className="text-[15px] leading-relaxed text-[var(--text-primary)] mt-1">{s.timeMachine.today}</p>
              </li>
              <li className="relative">
                <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-2 border-dashed bg-[var(--bg)]" style={{ borderColor: "#3767c9" }} />
                <p className="font-mono text-[11.5px] font-bold" style={{ color: "#3767c9" }}>
                  WHAT HAPPENS NEXT
                </p>
                <p className="text-[15px] leading-relaxed text-[var(--text-primary)] mt-1">{s.timeMachine.future}</p>
              </li>
            </ol>
          </section>
        )}

        {/* Sources */}
        <section>
          <SectionTitle>Sources</SectionTitle>
          <ul className="space-y-2">
            {s.sources.map((src) => (
              <li key={src.url}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3"
                >
                  <span className="text-[14px] text-[var(--text-primary)] leading-snug">{src.name}</span>
                  {src.primary ? (
                    <span className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase text-white" style={{ background: "var(--navy)" }}>
                      Official
                    </span>
                  ) : (
                    <span className="shrink-0 text-[var(--text-secondary)]">↗</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-[12px] leading-relaxed text-[var(--text-secondary)] mt-3">
            Written by Why Today from the official documents and reports above. For any action at your branch, follow your bank&apos;s own
            circular.
          </p>
        </section>

        <BankersShare title={s.headline} path={`/bankers-desk/${s.slug}`} />

        {more.length > 0 && (
          <section>
            <SectionTitle>More from Bankers&apos; Desk</SectionTitle>
            <ul className="space-y-2">
              {more.map((m) => (
                <li key={m.slug}>
                  <Link href={`/bankers-desk/${m.slug}`} className="block rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
                    <span className="block text-[10.5px] font-bold uppercase tracking-wide" style={{ color: kindColor(m.kind) }}>
                      {m.kind}
                    </span>
                    <span className="block font-display text-[15.5px] leading-snug text-[var(--text-primary)] mt-0.5">{m.headline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
