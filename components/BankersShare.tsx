"use client";

import { useState } from "react";

// Native share sheet on phones (WhatsApp, Telegram, groups); WhatsApp link
// otherwise. The link preview shows the story's own share card.
type Props = { title: string; path: string; intro?: string; label?: string };

export default function BankersShare({
  title,
  path,
  intro = "Explained on Why Today's Bankers' Desk:",
  label = "Share with your branch group",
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
