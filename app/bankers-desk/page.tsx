import type { Metadata } from "next";
import Link from "next/link";
import { getLatestBankersDay, formatDeskDate } from "@/lib/bankersDesk";
import { kindColor } from "@/lib/bankersDeskStyle";
import { BANKER_TOOLS } from "@/lib/bankersTools";
import BankersShare from "@/components/BankersShare";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Bankers' Desk — Why Today",
  description: "Daily banking news for bankers: RBI circulars, compliance, pay and pension, PSB news and careers, explained with the history behind them.",
  alternates: { canonical: "/bankers-desk" },
  openGraph: {
    title: "Bankers' Desk: banking news that matters at work",
    description: "RBI circulars, compliance, pay and pension, and PSB news, explained daily with what to do.",
    url: "/bankers-desk",
    type: "website",
    images: [{ url: "/api/bankers-desk/card", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bankers' Desk: banking news that matters at work",
    description: "RBI circulars, compliance, pay and pension, and PSB news, explained daily with what to do.",
    images: ["/api/bankers-desk/card"],
  },
};

export default async function BankersDeskPage() {
  const day = await getLatestBankersDay();
  const stories = day?.stories ?? [];

  return (
    <main className="mx-auto max-w-2xl pb-16">
      <header className="relative overflow-hidden px-5 pt-6 pb-7" style={{ background: "linear-gradient(165deg, var(--navy) 0%, var(--navy-deep) 100%)" }}>
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-25" style={{ background: "var(--gold)", filter: "blur(50px)" }} />
        <div className="relative flex items-center justify-between gap-3">
          <Link href="/" className="inline-flex min-h-11 items-center text-[12.5px] font-semibold" style={{ color: "var(--gold-light)" }}>
            ← Home
          </Link>
          <BankersShare
            compact="dark"
            label="Share"
            title="Bankers' Desk on Why Today"
            intro="Daily banking news explained for bankers, with work and promotion tools:"
            path="/bankers-desk"
          />
        </div>
        <p className="relative font-mono text-[11px] tracking-[0.18em] uppercase mt-4" style={{ color: "var(--gold-light)" }}>
          {day ? formatDeskDate(day.date) : "For bankers"}
        </p>
        <h1 className="relative font-display text-[30px] leading-tight text-white mt-1">Bankers&apos; Desk</h1>
        <p className="relative text-[14.5px] leading-relaxed text-white/70 mt-2">
          Tools for your work and promotion prep, and the day&apos;s banking news that matters at work: RBI circulars, compliance,
          pay and pension, PSB developments and careers, each explained with what to do and how we got here.
        </p>
      </header>

      <section className="px-5 mt-5" aria-labelledby="toolkit-title">
        <h2 id="toolkit-title" className="font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--text-secondary)] mb-2">
          Banker&apos;s toolkit
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {BANKER_TOOLS.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 active:scale-[0.98] transition-transform"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl text-[17px]" style={{ background: t.color }} aria-hidden>
                {t.icon}
              </span>
              <span className="block font-display text-[15.5px] leading-snug text-[var(--text-primary)] mt-2">{t.title}</span>
              <span className="block text-[12px] leading-snug text-[var(--text-secondary)] mt-0.5">{t.sub}</span>
            </Link>
          ))}
        </div>
      </section>

      <h2 className="px-5 mt-7 mb-2 font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--text-secondary)]">
        {stories.length ? `Today's banking news (${stories.length})` : "Today's banking news"}
      </h2>
      <div className="px-5 space-y-3">
        {stories.length === 0 && <p className="text-[15px] text-[var(--text-secondary)]">Today&apos;s desk is being prepared. Check back soon.</p>}
        {stories.map((s, i) => (
          <Link
            key={s.slug}
            href={`/bankers-desk/${s.slug}`}
            className="block rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 active:scale-[0.99] transition-transform"
            style={{ borderTop: `3px solid ${kindColor(s.kind)}` }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10.5px] font-bold uppercase tracking-wide" style={{ color: kindColor(s.kind) }}>
                {s.kind}
              </span>
              <span className="font-mono text-[11px] text-[var(--text-secondary)]">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h2 className="font-display text-[18px] leading-snug text-[var(--text-primary)] mt-1.5">{s.headline}</h2>
            <p className="text-[14px] leading-relaxed text-[var(--text-secondary)] mt-1.5">{s.dek}</p>
            {(s.effectiveDate || s.issuedBy) && (
              <p className="text-[12px] text-[var(--text-secondary)] mt-2.5">
                {[s.issuedBy, s.effectiveDate ? `Effective ${s.effectiveDate}` : null].filter(Boolean).join(" · ")}
              </p>
            )}
          </Link>
        ))}
      </div>
    </main>
  );
}
