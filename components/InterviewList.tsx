"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { readDone, readScale, writeScale } from "@/components/interviewStorage";

export type InterviewCard = { id: string; topic: string; topicName: string; scales: number[]; range: string; q: string };

type Props = {
  cards: InterviewCard[];
  topics: { id: string; name: string }[];
  scales: { s: number; name: string; sub: string }[];
};

export default function InterviewList({ cards, topics, scales }: Props) {
  const [scale, setScale] = useState(0);
  const [topic, setTopic] = useState("all");
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    // Read after hydration: localStorage does not exist during the server render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDone(readDone());
    setScale(readScale());
  }, []);

  const forScale = cards.filter((c) => scale === 0 || c.scales.includes(scale));
  const shown = forScale.filter((c) => topic === "all" || c.topic === topic);
  const doneCount = forScale.filter((c) => done.includes(c.id)).length;

  const chip = (on: boolean) =>
    on
      ? { background: "var(--navy)", borderColor: "var(--navy)", color: "#fff" }
      : { borderColor: "#b9ae94", color: "var(--navy)" };

  return (
    <section className="mt-8" aria-labelledby="questions-title">
      <h2 id="questions-title" className="font-display text-[22px]">
        Practise questions
      </h2>
      <label className="block mt-3 text-[13.5px] font-semibold">
        Interview for promotion to
        <select
          value={scale}
          onChange={(e) => {
            const s = Number(e.target.value);
            setScale(s);
            writeScale(s);
          }}
          className="mt-1.5 block w-full min-h-12 rounded-xl border bg-white px-3 text-[16px] font-normal"
          style={{ borderColor: "#b9ae94" }}
        >
          <option value={0}>Any scale</option>
          {scales.map((s) => (
            <option key={s.s} value={s.s}>
              {s.name}: {s.sub}
            </option>
          ))}
        </select>
      </label>
      <div className="flex flex-wrap gap-2 mt-4" role="group" aria-label="Topic">
        {[{ id: "all", name: "All topics" }, ...topics].map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={topic === t.id}
            onClick={() => setTopic(t.id)}
            className="min-h-11 rounded-full border px-4 text-[14px] font-semibold"
            style={chip(topic === t.id)}
          >
            {t.name}
          </button>
        ))}
      </div>
      <p className="text-[13.5px] text-[var(--text-secondary)] mt-4" aria-live="polite">
        {shown.length} {shown.length === 1 ? "question" : "questions"}
        {doneCount > 0 && ` · ${doneCount} of ${forScale.length} done on this device`}
      </p>
      <ul className="mt-2 border-t" style={{ borderColor: "var(--border)" }}>
        {shown.map((c) => (
          <li key={c.id} className="border-b" style={{ borderColor: "var(--border)" }}>
            <Link href={`/interview-prep/${c.id}`} className="flex items-start justify-between gap-3 py-4">
              <span>
                <span className="block text-[13px] text-[var(--text-secondary)]">
                  {c.topicName} · {c.range}
                </span>
                <span className="block text-[16px] font-semibold leading-snug mt-0.5">{c.q}</span>
              </span>
              <span className="shrink-0 pt-0.5 text-[13px] font-semibold" style={{ color: done.includes(c.id) ? "#0b7a55" : "var(--text-secondary)" }}>
                {done.includes(c.id) ? "Done ✓" : "→"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="py-5 text-[14.5px]">No questions here for this scale yet. Try All topics.</p>}
    </section>
  );
}
