"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { QuickRead, QuickReadsFeed } from "@/lib/types";
import { getCategoryStyle } from "@/lib/categoryStyle";

/**
 * Tops up the home page when the day's researched stories fall short of
 * the target (15), using the Quick Reads feed: about 40 of the day's top
 * headlines, refreshed hourly into Netlify Blobs, ranked by how many
 * outlets cover each event. Its generator already excludes anything in
 * today's flagship edition, so there are no duplicates.
 *
 * Client-side fetch on purpose: the home page is ISR-cached, and reading
 * Blobs server-side here would either make the page dynamic or freeze
 * the list at build time. No Gemini calls, no deploys: the list stays as
 * fresh as Quick Reads itself.
 */
const TARGET = 15;

function rank(items: QuickRead[]): QuickRead[] {
  return items
    .map((q, i) => ({ q, i }))
    .sort((a, b) => {
      const byOutlets = (b.q.corroboratedBy?.length ?? 0) - (a.q.corroboratedBy?.length ?? 0);
      if (byOutlets !== 0) return byOutlets;
      const ta = a.q.publishedAt ? Date.parse(a.q.publishedAt) : 0;
      const tb = b.q.publishedAt ? Date.parse(b.q.publishedAt) : 0;
      if (tb !== ta) return tb - ta;
      return a.i - b.i;
    })
    .map((x) => x.q);
}

function timeAgo(iso: string | null): string | null {
  if (!iso) return null;
  const mins = Math.round((Date.now() - Date.parse(iso)) / 60000);
  if (!Number.isFinite(mins) || mins < 0) return null;
  if (mins < 60) return `${mins} min ago`;
  const h = Math.round(mins / 60);
  return h < 24 ? `${h} h ago` : null;
}

export default function QuickReadsFill({ storyCount }: { storyCount: number }) {
  const need = Math.max(0, TARGET - storyCount);
  const [items, setItems] = useState<QuickRead[] | null>(null);

  useEffect(() => {
    if (need === 0) return;
    let cancelled = false;
    fetch("/api/quick-reads")
      .then((r) => (r.ok ? r.json() : null))
      .then((feed: QuickReadsFeed | null) => {
        if (!cancelled) setItems(rank(feed?.items ?? []).slice(0, need));
      })
      .catch(() => {
        if (!cancelled) setItems([]);
      });
    return () => {
      cancelled = true;
    };
  }, [need]);

  if (need === 0 || !items || items.length === 0) return null;

  return (
    <section>
      <h2 className="font-display text-lg text-[var(--text-primary)]">More top news today</h2>
      <p className="text-[12px] text-[var(--text-secondary)] mt-0.5 mb-3">
        {storyCount === 0
          ? "Our in-depth stories for today are still being researched, so we’re bringing Quick Reads to the main board."
          : "We’re expanding Quick Reads to the main board, so you don’t miss the day’s top headlines."}
      </p>
      <div className="space-y-2.5">
        {items.map((q) => {
          const style = getCategoryStyle(q.category);
          const outlets = q.corroboratedBy?.length ?? 0;
          const ago = timeAgo(q.publishedAt);
          const body = (
            <>
              {q.image?.url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={q.image.url}
                  alt={q.image.alt || ""}
                  className="w-20 h-20 rounded-xl object-cover shrink-0"
                  loading="lazy"
                />
              )}
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold uppercase tracking-wide" style={{ color: style.accent }}>
                  {q.category}
                </span>
                <span className="block text-[15px] leading-snug text-[var(--text-primary)] line-clamp-3">
                  {q.headline}
                </span>
                {q.snippet && (
                  <span className="block text-[13px] text-[var(--text-secondary)] mt-1 line-clamp-2">{q.snippet}</span>
                )}
                <span className="block text-[11px] text-[var(--text-secondary)] mt-1.5">
                  {[q.source, outlets >= 2 ? `${outlets} outlets` : null, ago].filter(Boolean).join(" · ")}
                </span>
              </span>
            </>
          );
          const cls =
            "flex gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 text-left";
          return q.link ? (
            <a key={q.id} href={q.link} target="_blank" rel="noopener noreferrer" className={cls}>
              {body}
            </a>
          ) : (
            <div key={q.id} className={cls}>
              {body}
            </div>
          );
        })}
      </div>
      <Link href="/quick-reads" className="inline-block mt-3 text-[13px] font-semibold" style={{ color: "var(--navy)" }}>
        See all Quick Reads →
      </Link>
    </section>
  );
}
