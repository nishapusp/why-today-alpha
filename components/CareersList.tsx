"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { readSaved, writeSaved } from "@/components/careersStorage";

export type CareerCard = {
  slug: string;
  org: string;
  post: string;
  posts: number;
  whoFor: string;
  tags: string[];
  day: string;
  mon: string;
  n: number;
  left: string;
};

const FILTERS: { id: string; label: string; test: (j: CareerCard) => boolean }[] = [
  { id: "all", label: "All", test: () => true },
  { id: "soon", label: "Closing soon", test: (j) => j.n <= 7 },
  { id: "lateral", label: "For working bankers", test: (j) => j.tags.includes("lateral") || j.tags.includes("deputation") },
  { id: "exam", label: "Freshers", test: (j) => j.tags.includes("exam") },
  { id: "contract", label: "Contract", test: (j) => j.tags.includes("contract") },
];

export default function CareersList({ jobs }: { jobs: CareerCard[] }) {
  const [filter, setFilter] = useState("all");
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    // Read after hydration: localStorage does not exist during the server render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSaved(readSaved());
  }, []);

  function toggle(slug: string) {
    const next = saved.includes(slug) ? saved.filter((s) => s !== slug) : [...saved, slug];
    setSaved(next);
    writeSaved(next);
  }

  const savedCount = jobs.filter((j) => saved.includes(j.slug)).length;
  const chips = [
    ...FILTERS.filter((f) => f.id === "all" || jobs.some(f.test)),
    ...(savedCount || filter === "saved" ? [{ id: "saved", label: `Saved (${savedCount})`, test: (j: CareerCard) => saved.includes(j.slug) }] : []),
  ];
  const active = chips.find((c) => c.id === filter) ?? chips[0];
  const shown = jobs.filter(active.test);

  return (
    <section className="mt-7" aria-labelledby="openings-title">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="openings-title" className="font-display text-[21px]">
          Open now
        </h2>
        <span className="text-[13px] text-[var(--text-secondary)]" aria-live="polite">
          {shown.length} {shown.length === 1 ? "opening" : "openings"}
        </span>
      </div>
      <div className="flex flex-wrap gap-2 mt-3">
        {chips.map((c) => {
          const on = c.id === active.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(c.id)}
              className="min-h-11 rounded-full border px-4 text-[14px] font-semibold"
              style={on ? { background: "var(--navy)", borderColor: "var(--navy)", color: "#fff" } : { borderColor: "#b9ae94", color: "var(--navy)" }}
            >
              {c.label}
            </button>
          );
        })}
      </div>
      <ul className="mt-4 border-t" style={{ borderColor: "var(--border)" }}>
        {shown.map((j) => {
          const on = saved.includes(j.slug);
          const soon = j.n <= 7;
          return (
            <li key={j.slug} className="flex items-start gap-3 border-b py-4" style={{ borderColor: "var(--border)" }}>
              <Link href={`/careers/${j.slug}`} className="flex flex-1 items-start gap-3.5">
                <span className="w-14 shrink-0 rounded-xl py-2 text-center" style={{ background: soon ? "var(--gold-light)" : "#f1ead9" }}>
                  <span className="block font-display text-[22px] leading-none">{j.day}</span>
                  <span className="block text-[12px] font-semibold mt-0.5">{j.mon}</span>
                </span>
                <span className="flex-1">
                  <span className="block text-[13px] font-semibold text-[var(--text-secondary)]">{j.org}</span>
                  <span className="block text-[16px] font-semibold leading-snug mt-0.5">{j.post}</span>
                  <span className="block text-[13.5px] leading-snug text-[var(--text-secondary)] mt-1">
                    {j.posts} {j.posts === 1 ? "post" : "posts"} · {j.whoFor}
                  </span>
                  <span className="block text-[13px] font-semibold mt-1" style={{ color: soon ? "#8a4b00" : "var(--text-secondary)" }}>
                    {j.left}
                  </span>
                </span>
              </Link>
              <button
                type="button"
                aria-pressed={on}
                aria-label={`${on ? "Remove from saved" : "Save"}: ${j.org}, ${j.post}`}
                onClick={() => toggle(j.slug)}
                className="flex h-11 w-11 shrink-0 items-center justify-center"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden>
                  <path d="M6 3h12v18l-6-4.5L6 21z" />
                </svg>
              </button>
            </li>
          );
        })}
      </ul>
      {shown.length === 0 && <p className="py-5 text-[14.5px]">Nothing here right now. Try All.</p>}
    </section>
  );
}
