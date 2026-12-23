"use client";

import { useState } from "react";
import type { CareerCheck } from "@/lib/careers";
import { checkEligibility, type CareerCategory } from "@/lib/careersEligibility";

const FIELD = "mt-1.5 block h-12 w-full rounded-xl border bg-white px-3 text-[16px] font-normal";

export default function CareerEligibility({ check }: { check: CareerCheck }) {
  const [dob, setDob] = useState("");
  const [cat, setCat] = useState<CareerCategory>("gen");
  const [opt, setOpt] = useState("");
  const hasAge = check.minAge !== undefined || check.maxAge !== undefined;
  const started = Boolean(dob || opt);
  const r = started ? checkEligibility(check, dob, cat, opt === "" ? null : Number(opt)) : null;

  return (
    <section className="rounded-2xl border bg-white p-5" style={{ borderColor: "var(--border)" }} aria-labelledby="elig-title">
      <h2 id="elig-title" className="font-display text-[22px]">
        Am I eligible?
      </h2>
      <p className="text-[14px] leading-relaxed text-[var(--text-secondary)] mt-1">For {check.scope}.</p>
      <div className="mt-4 space-y-4 text-[14px] font-semibold">
        {hasAge && (
          <label className="block">
            Date of birth
            <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className={FIELD} style={{ borderColor: "#8e8872" }} />
          </label>
        )}
        {check.relax && (
          <label className="block">
            Category
            <select value={cat} onChange={(e) => setCat(e.target.value as CareerCategory)} className={FIELD} style={{ borderColor: "#8e8872" }}>
              <option value="gen">General or EWS</option>
              <option value="obc">OBC (non-creamy layer)</option>
              <option value="sc">SC or ST</option>
            </select>
          </label>
        )}
        <fieldset>
          <legend>{check.question}</legend>
          <div className="mt-1.5 space-y-2">
            {check.options.map((o, i) => (
              <label
                key={o.label}
                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border bg-white px-3 py-2.5 text-[15px] font-normal leading-snug"
                style={{ borderColor: opt === String(i) ? "var(--navy)" : "#8e8872" }}
              >
                <input
                  type="radio"
                  name="career-option"
                  checked={opt === String(i)}
                  onChange={() => setOpt(String(i))}
                  className="h-5 w-5 shrink-0"
                  style={{ accentColor: "var(--navy)" }}
                />
                {cat === "sc" && o.labelSc ? o.labelSc : o.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div role="status">
        {r && (
          <div className="mt-4 rounded-xl px-4 py-3.5" style={r.ok ? { background: "#dde8f6", color: "var(--navy)" } : { background: "#fbe3c4", color: "#5e3300" }}>
            <p className="text-[16px] font-bold">{r.title}</p>
            <p className="text-[14px] leading-relaxed mt-0.5">{r.text}</p>
          </div>
        )}
      </div>
      <p className="text-[13px] leading-relaxed text-[var(--text-secondary)] mt-3">
        A quick guide only. {check.note ? `${check.note} ` : ""}Your answers stay on this page and are not saved.
      </p>
    </section>
  );
}
