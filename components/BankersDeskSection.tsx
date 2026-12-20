"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { BankersDeskDay } from "@/lib/types";
import { BANKER_TOOLS } from "@/lib/bankersTools";

/**
 * Home-page "Bankers' Desk" entry: a single clickable card that opens
 * /bankers-desk, where the day's banking stories and the banker's toolkit
 * live. Client fetch on purpose: the home page is ISR-cached and Bankers'
 * Desk refreshes daily through Netlify Blobs, with no deploy.
 */
const MAX_AGE_DAYS = 4;

export default function BankersDeskSection() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let alive = true;
    fetch("/api/bankers-desk")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: BankersDeskDay | null) => {
        const age = d ? (Date.now() - Date.parse(`${d.date}T00:00:00+05:30`)) / 86400000 : Infinity;
        if (alive && d?.stories?.length && age < MAX_AGE_DAYS) setCount(d.stories.length);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const parts = [count ? `${count} stories today` : null, `${BANKER_TOOLS.length} tools`].filter(Boolean).join(" · ");

  return (
    <Link
      href="/bankers-desk"
      className="relative block overflow-hidden rounded-3xl p-4 sm:p-5 active:scale-[0.99] transition-transform"
      style={{ background: "linear-gradient(160deg, var(--navy) 0%, var(--navy-deep) 100%)" }}
      aria-label="Open Bankers' Desk: banking news and tools"
    >
      <span
        className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-25 pointer-events-none"
        style={{ background: "var(--gold)", filter: "blur(40px)" }}
      />
      <span className="relative flex items-center gap-3.5">
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[22px]"
          style={{ background: "rgba(255,255,255,0.10)" }}
          aria-hidden
        >
          🏦
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-mono text-[10.5px] tracking-[0.18em] uppercase" style={{ color: "var(--gold-light)" }}>
            For bankers
          </span>
          <span className="block font-display text-[21px] leading-tight text-white mt-0.5">Bankers&apos; Desk</span>
          <span className="block text-[12.5px] leading-snug text-white/65 mt-1">
            Circulars, pay and careers explained daily, plus CMA, mock tests and the glossary.
          </span>
          <span className="block text-[12px] font-semibold mt-1.5" style={{ color: "var(--gold-light)" }}>
            {parts}
          </span>
        </span>
        <span className="text-[22px] text-white/70 shrink-0" aria-hidden>
          ›
        </span>
      </span>
    </Link>
  );
}
