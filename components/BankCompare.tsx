"use client";

import { useState } from "react";
import Link from "next/link";
import type { Metric } from "@/lib/interview";

export type CompareBank = { id: string; name: string; group: "psb" | "private"; values: Record<string, { now: number | null; text: string; change: string | null }> };

/** One measure at a time, best to worst, so it reads well on a phone. */
export default function BankCompare({ banks, metrics }: { banks: CompareBank[]; metrics: Metric[] }) {
  const [key, setKey] = useState("roa");
  const [group, setGroup] = useState<"all" | "psb" | "private">("all");
  const m = metrics.find((x) => x.key === key)!;
  const list = banks.filter((b) => group === "all" || b.group === group);
  const have = list
    .filter((b) => b.values[key].now !== null)
    .sort((a, b) => (m.better === "low" ? 1 : -1) * (a.values[key].now! - b.values[key].now!));
  const missing = list.filter((b) => b.values[key].now === null);
  const max = Math.max(...have.map((b) => Math.abs(b.values[key].now!)), 0.01);

  return (
    <div>
      <label className="block text-[13.5px] font-semibold">
        Compare by
        <select
          value={key}
          onChange={(e) => setKey(e.target.value)}
          className="mt-1.5 block w-full min-h-12 rounded-xl border bg-white px-3 text-[16px] font-normal"
          style={{ borderColor: "#b9ae94" }}
        >
          {metrics.map((x) => (
            <option key={x.key} value={x.key}>
              {x.name}
            </option>
          ))}
        </select>
      </label>
      <div className="flex flex-wrap gap-2 mt-3" role="group" aria-label="Bank group">
        {([["all", "All banks"], ["psb", "Public sector"], ["private", "Private"]] as const).map(([id, name]) => (
          <button
            key={id}
            type="button"
            aria-pressed={group === id}
            onClick={() => setGroup(id)}
            className="min-h-11 rounded-full border px-4 text-[14px] font-semibold"
            style={group === id ? { background: "var(--navy)", borderColor: "var(--navy)", color: "#fff" } : { borderColor: "#b9ae94", color: "var(--navy)" }}
          >
            {name}
          </button>
        ))}
      </div>
      <p className="mt-4 text-[14.5px] leading-relaxed">
        {m.what} {m.better === "high" && "Higher is generally better."}
        {m.better === "low" && "Lower is better."}
        {!m.better && "Neither very high nor very low is good."}
      </p>
      {key === "pcr" && (
        <p className="mt-2 rounded-xl p-3 text-[14px] leading-relaxed" style={{ background: "#f6efdf" }}>
          Do not rank public sector banks against private banks here. Most public sector banks include written-off accounts, which raises the ratio.
        </p>
      )}
      <ol className="mt-3 border-t" style={{ borderColor: "var(--border)" }}>
        {have.map((b) => (
          <li key={b.id} className="border-b" style={{ borderColor: "var(--border)" }}>
            <Link href={`/interview-prep/banks/${b.id}`} className="block py-3">
              <span className="flex items-baseline justify-between gap-3">
                <span className="text-[15px] font-semibold">{b.name}</span>
                <span className="shrink-0 text-[15.5px] font-bold tabular-nums">{b.values[key].text}</span>
              </span>
              <span className="mt-1.5 block h-1.5 rounded-full" style={{ background: "#f1ead9" }} aria-hidden>
                <span
                  className="block h-1.5 rounded-full"
                  style={{ width: `${Math.max(2, (Math.abs(b.values[key].now!) / max) * 100)}%`, background: b.group === "psb" ? "var(--navy)" : "var(--gold)" }}
                />
              </span>
              <span className="mt-1 block text-[13px] text-[var(--text-secondary)]">
                {b.group === "psb" ? "Public sector" : "Private"}
                {b.values[key].change && ` · ${b.values[key].change} on the year`}
              </span>
            </Link>
          </li>
        ))}
      </ol>
      {missing.length > 0 && (
        <p className="mt-3 text-[13.5px] text-[var(--text-secondary)]">Figure not found for {missing.map((b) => b.name).join(", ")}.</p>
      )}
    </div>
  );
}
