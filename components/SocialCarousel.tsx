"use client";

import { useState } from "react";

export type SocialStory = {
  slug: string;
  headline: string;
  category: string;
  palette?: string;
  images: string[];
  pdf: string;
  caption: string;
};

// One story's carousel on /social: swipeable previews, a "Share images" button
// (Web Share API with files: on a phone this hands all cards to Instagram,
// LinkedIn or WhatsApp in one go), the LinkedIn PDF, and a copyable caption.
export default function SocialCarousel({ date, story }: { date: string; story: SocialStory }) {
  const [status, setStatus] = useState("");
  const url = (f: string) => `/api/social/${date}/${f}`;

  async function shareImages() {
    try {
      setStatus("Preparing…");
      const files = await Promise.all(
        story.images.map(async (f) => {
          const blob = await (await fetch(url(f))).blob();
          return new File([blob], f, { type: "image/png" });
        }),
      );
      if (navigator.canShare && navigator.canShare({ files })) {
        await navigator.share({ files, text: story.caption });
        setStatus("");
      } else {
        setStatus("This browser cannot share files; use the download links below.");
      }
    } catch (e) {
      setStatus(e instanceof Error && e.name === "AbortError" ? "" : "Could not share; use the download links below.");
    }
  }

  async function copyCaption() {
    try {
      await navigator.clipboard.writeText(story.caption);
      setStatus("Caption copied");
      setTimeout(() => setStatus(""), 2000);
    } catch {
      setStatus("Could not copy; select the caption text instead.");
    }
  }

  return (
    <section className="mb-10 border-b border-[var(--border-subtle,#e5e0d5)] pb-8">
      <p className="text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-1">{story.category}</p>
      <h2 className="font-display text-lg text-[var(--text-primary)] mb-3">{story.headline}</h2>

      <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2">
        {story.images.map((f) => (
          <a key={f} href={url(f)} download={f} className="snap-start shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url(f)} alt="" width={216} height={270} className="rounded-lg shadow-sm" loading="lazy" />
          </a>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 mt-3">
        <button onClick={shareImages} className="px-4 py-2 rounded-full bg-[#0E1A3A] text-white text-sm">
          Share images
        </button>
        <a href={url(story.pdf)} download={story.pdf} className="px-4 py-2 rounded-full border border-[#0E1A3A] text-[#0E1A3A] text-sm">
          LinkedIn PDF
        </a>
        <button onClick={copyCaption} className="px-4 py-2 rounded-full border border-[#0E1A3A] text-[#0E1A3A] text-sm">
          Copy caption
        </button>
      </div>
      {status && <p className="text-sm text-[var(--text-secondary)] mt-2">{status}</p>}

      <details className="mt-3">
        <summary className="text-sm text-[var(--text-secondary)] cursor-pointer">Caption</summary>
        <pre className="whitespace-pre-wrap text-sm text-[var(--text-primary)] mt-2 font-sans">{story.caption}</pre>
      </details>
    </section>
  );
}
