"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { BoardItem, QuickReadsFeed } from "@/lib/types";
import { getCategoryStyle } from "@/lib/categoryStyle";

/**
 * Main board top-up: when the day's researched stories fall short of 15,
 * the Quick Reads job (scripts/generate-quick-reads.js) promotes the top
 * headlines into feed.board, each with a short source-anchored explainer,
 * and removes them from the Quick Reads list so nothing repeats. This
 * renders them in the same row style as the flagship list; tapping opens
 * the explainer in a pop-up.
 *
 * Client-side fetch on purpose: the home page is ISR-cached, and the
 * board refreshes every few hours via Netlify Blobs, without deploys.
 */
const TARGET = 15;

function timeAgo(iso: string | null): string | null {
  if (!iso) return null;
  const mins = Math.round((Date.now() - Date.parse(iso)) / 60000);
  if (!Number.isFinite(mins) || mins < 0) return null;
  if (mins < 60) return `${mins} min ago`;
  const h = Math.round(mins / 60);
  return h < 24 ? `${h} h ago` : null;
}

function ExplainerSheet({ item, onClose }: { item: BoardItem; onClose: () => void }) {
  const cat = getCategoryStyle(item.category);
  const outlets = item.corroboratedBy?.length ?? 0;
  const ago = timeAgo(item.publishedAt);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const sections: [string, string][] = item.explainer
    ? ([
        ["What happened", item.explainer.whatHappened],
        ["Why it matters", item.explainer.whyItMatters],
        ["What to watch", item.explainer.whatNext],
      ].filter(([, t]) => t) as [string, string][])
    : [];

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-label={item.headline}>
      <button aria-label="Close" onClick={onClose} className="absolute inset-0 bg-black/45" />
      <div
        className="relative w-full sm:max-w-lg max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[var(--bg)] shadow-2xl"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="sticky top-0 flex justify-between items-center px-5 pt-3 pb-2" style={{ background: cat.tint }}>
          <span className="text-[11px] font-bold uppercase tracking-wide" style={{ color: cat.deep }}>
            {cat.icon} {item.category} · Quick Read
          </span>
          <button onClick={onClose} className="w-9 h-9 rounded-full text-[18px]" style={{ color: cat.deep }} aria-label="Close">
            ✕
          </button>
        </div>
        <div className="px-5 pb-6" style={{ background: `linear-gradient(${cat.tint} 0, var(--bg) 120px)` }}>
          <h3 className="font-display font-semibold text-[20px] leading-snug text-[var(--text-primary)] pt-1">{item.headline}</h3>
          <p className="text-[12px] text-[var(--text-secondary)] mt-1.5">
            {[`Based on reporting by ${item.source}`, outlets >= 2 ? `covered by ${outlets} outlets` : null, ago]
              .filter(Boolean)
              .join(" · ")}
          </p>

          {item.image?.url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.image.url} alt={item.image.alt || ""} className="w-full rounded-xl mt-4 object-cover" style={{ aspectRatio: "16 / 9" }} />
          )}

          {sections.length > 0 ? (
            <div className="mt-4 space-y-3.5">
              {sections.map(([h, t]) => (
                <div key={h}>
                  <p className="text-[11px] font-bold uppercase tracking-wide" style={{ color: cat.accent }}>
                    {h}
                  </p>
                  <p className="text-[15px] leading-relaxed text-[var(--text-primary)] mt-0.5">{t}</p>
                </div>
              ))}
            </div>
          ) : (
            item.snippet && <p className="text-[15px] leading-relaxed text-[var(--text-primary)] mt-4">{item.snippet}</p>
          )}

          {item.link && (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-center justify-center rounded-xl py-3 text-[14px] font-semibold text-white min-h-[44px]"
              style={{ background: "var(--navy)" }}
            >
              Read the full report at {item.source} →
            </a>
          )}
          <Link href="/quick-reads" className="block text-center mt-3 text-[13px] font-semibold" style={{ color: "var(--navy)" }}>
            More Quick Reads
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function QuickReadsFill({ storyCount }: { storyCount: number }) {
  const need = Math.max(0, TARGET - storyCount);
  const [items, setItems] = useState<BoardItem[] | null>(null);
  const [open, setOpen] = useState<BoardItem | null>(null);

  useEffect(() => {
    if (need === 0) return;
    let cancelled = false;
    fetch("/api/quick-reads")
      .then((r) => (r.ok ? r.json() : null))
      .then((feed: QuickReadsFeed | null) => {
        if (cancelled) return;
        // Older feeds (written before the board existed) have no "board":
        // fall back to the top Quick Reads with their short summaries.
        const board: BoardItem[] = feed?.board ?? (feed?.items ?? []).map((q) => ({ ...q, explainer: null }));
        setItems(board.slice(0, need));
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
          ? "Our in-depth stories are still being researched, so we’re bringing Quick Reads to the main board."
          : "We’re expanding Quick Reads to the main board, so you don’t miss the day’s top headlines."}
      </p>
      <div className="space-y-2.5">
        {items.map((q, i) => {
          const cat = getCategoryStyle(q.category);
          return (
            <button
              key={q.id}
              onClick={() => setOpen(q)}
              className="w-full rounded-2xl flex items-center gap-3 py-3.5 px-4 text-left min-w-0"
              style={{ background: cat.tint, border: "1px solid rgba(0,0,0,0.04)" }}
            >
              <span className="font-mono text-[11px] font-semibold shrink-0 w-5" style={{ color: cat.deep }}>
                {String(storyCount + i + 1).padStart(2, "0")}
              </span>
              <span className="text-base shrink-0">{cat.icon}</span>
              <span className="text-[14px] leading-snug flex-1 min-w-0 text-[var(--text-primary)] font-medium break-words">
                {q.headline}
              </span>
              <span className="text-xs shrink-0 ml-1" style={{ color: cat.deep }}>
                ›
              </span>
            </button>
          );
        })}
      </div>
      {open && <ExplainerSheet item={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
