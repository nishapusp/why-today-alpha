"use client";

import { useState } from "react";

// Native share sheet on phones (WhatsApp, Telegram, groups); WhatsApp link
// otherwise. The link preview shows the story's own share card.
// `compact` is the small pill used in the desk page headers.
type Props = { title: string; path: string; intro?: string; label?: string; compact?: "light" | "dark" };

export default function BankersShare({
  title,
  path,
  intro = "Explained on Why Today's Bankers' Desk:",
  label = "Share with your branch group",
  compact,
}: Props) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? `${window.location.origin}${path}` : `https://whytoday.in${path}`;
  const text = `${title}\n\n${intro}`;

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch {
        return; // cancelled
      }
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
    }
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={share}
        className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-[13.5px] font-semibold"
        style={compact === "dark" ? { borderColor: "var(--gold-light)", color: "var(--gold-light)" } : { borderColor: "var(--navy)", color: "var(--navy)" }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M5 12v8h14v-8" />
        </svg>
        <span aria-live="polite">{copied ? "Link copied" : label}</span>
      </button>
    );
  }

  return (
    <button
      onClick={share}
      className="w-full rounded-2xl py-3.5 text-[14.5px] font-semibold text-white"
      style={{ background: "var(--navy)" }}
    >
      {copied ? "Link copied" : label}
    </button>
  );
}
