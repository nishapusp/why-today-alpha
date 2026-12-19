"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { BankersDeskDay } from "@/lib/types";
import { kindColor } from "@/lib/bankersDeskStyle";

/**
 * Home-page "Bankers' Desk" band. Client fetch on purpose: the home page
 * is ISR-cached and Bankers' Desk refreshes daily through Netlify Blobs,
 * with no deploy. Hidden when there is nothing recent.
 */
const MAX_AGE_DAYS = 4;

// Banker's toolkit tiles. Add calculators and other tools here as they ship.
const TOOLS = [
  { href: "/promotion-quiz", icon: "🎯", color: "#c8952f", title: "Promotion mock tests", sub: "424 questions by topic, Scale I to V" },
  { href: "/cma", icon: "📊", color: "#0e9d6e", title: "CMA preparation", sub: "Pilot for approved officers" },
  { href: "/glossary", icon: "📘", color: "#3767c9", title: "Banking glossary", sub: "Terms explained in plain English" },
];

function shortDate(date: string) {
  const d = new Date(`${date}T00:00:00+05:30`);
  return Number.isNaN(d.getTime())
    ? date
    : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" });
}

export default function BankersDeskSection() {
  const [day, setDay] = useState<BankersDeskDay | null>(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/bankers-desk")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: BankersDeskDay | null) => {
        // Hide a stale desk (e.g. if a daily run failed for days).
        const age = d ? (Date.now() - Date.parse(`${d.date}T00:00:00+05:30`)) / 86400000 : Infinity;
        if (alive && d?.stories?.length && age < MAX_AGE_DAYS) setDay(d);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const [lead, ...rest] = day?.stories ?? [];

  return (
    <section
      className="relative overflow-hidden rounded-3xl p-4 sm:p-5"
      style={{ background: "linear-gradient(160deg, var(--navy) 0%, var(--navy-deep) 100%)" }}
      aria-labelledby="bankers-desk-title"
    >
      <div
        className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-25 pointer-events-none"
        style={{ background: "var(--gold)", filter: "blur(40px)" }}
      />
      <div className="relative flex items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[10.5px] tracking-[0.18em] uppercase" style={{ color: "var(--gold-light)" }}>
            For bankers{day ? ` · ${shortDate(day.date)}` : ""}
          </p>
          <h2 id="bankers-desk-title" className="font-display text-[22px] leading-tight text-white mt-0.5">
            Bankers&apos; Desk
          </h2>
        </div>
        {day && (
          <Link href="/bankers-desk" className="text-[12.5px] font-semibold shrink-0" style={{ color: "var(--gold-light)" }}>
            All {day.stories.length} →
          </Link>
        )}
      </div>
      <p className="relative text-[12.5px] text-white/65 mt-1">
        Circulars, pay and careers explained daily, plus tools for your work and promotion prep.
      </p>

      {lead && (
        <Link
          href={`/bankers-desk/${lead.slug}`}
          className="relative mt-4 block rounded-2xl bg-white/[0.07] border border-white/10 p-4 active:scale-[0.99] transition-transform"
        >
          <span
            className="inline-block rounded-full px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wide text-white"
            style={{ background: kindColor(lead.kind) }}
          >
            {lead.kind}
          </span>
          <h3 className="font-display text-[19px] leading-snug text-white mt-2">{lead.headline}</h3>
          <p className="text-[13.5px] leading-relaxed text-white/75 mt-1.5">{lead.dek}</p>
          {lead.keyNumbers && lead.keyNumbers.length > 0 && (
            <div className="mt-3 grid grid-cols-2 gap-2">
              {lead.keyNumbers.slice(0, 2).map((n) => (
                <div key={n.label} className="rounded-xl bg-black/20 px-3 py-2">
                  <p className="font-display text-[18px] leading-none" style={{ color: "var(--gold-light)" }}>
                    {n.value}
                  </p>
                  <p className="text-[11px] text-white/60 mt-1 leading-snug">{n.label}</p>
                </div>
              ))}
            </div>
          )}
          {lead.effectiveDate && (
            <p className="text-[11.5px] text-white/60 mt-3">
              Effective <span className="text-white/90 font-semibold">{lead.effectiveDate}</span>
            </p>
          )}
        </Link>
      )}

      <ol className="relative mt-2.5 space-y-2">
        {rest.slice(0, 3).map((s) => (
          <li key={s.slug}>
            <Link
              href={`/bankers-desk/${s.slug}`}
              className="flex gap-3 rounded-2xl bg-white/[0.04] border border-white/[0.07] px-3.5 py-3 active:scale-[0.99] transition-transform"
            >
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: kindColor(s.kind) }} />
              <span className="min-w-0">
                <span className="block text-[10.5px] font-bold uppercase tracking-wide" style={{ color: kindColor(s.kind) }}>
                  {s.kind}
                  {s.effectiveDate ? <span className="text-white/45 font-medium normal-case tracking-normal">{` · ${/^\d/.test(s.effectiveDate) ? `from ${s.effectiveDate}` : s.effectiveDate}`}</span> : null}
                </span>
                <span className="block font-display text-[15.5px] leading-snug text-white mt-0.5">{s.headline}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <div className="relative mt-5">
        <p className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-white/55 mb-2">Banker&apos;s toolkit</p>
        <div className="grid grid-cols-2 gap-2">
          {TOOLS.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="rounded-2xl bg-white/[0.06] border border-white/10 p-3 active:scale-[0.98] transition-transform"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl text-[16px]" style={{ background: t.color }} aria-hidden>
                {t.icon}
              </span>
              <span className="block font-display text-[15px] leading-snug text-white mt-2">{t.title}</span>
              <span className="block text-[11.5px] leading-snug text-white/60 mt-0.5">{t.sub}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
