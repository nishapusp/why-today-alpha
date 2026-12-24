"use client";

import { useState } from "react";
import { prepareFiles } from "@/lib/cmaImage";

// Questions from the preparer for a job in "needs_info" (2026-12-25).
// Mobile-first: one card per question; file questions take documents or a
// camera photo. Files are uploaded to the job first, then the answers are sent.

export type Question = {
  id: string;
  text: string;
  kind: "text" | "number" | "yesno" | "choice" | "file";
  options?: string[];
  unit?: string;
  hint?: string;
  required: boolean;
};

const input =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-3 text-[15px] text-[var(--text-primary)] outline-none focus:border-[var(--gold)]";

export default function CmaQuestions({
  jobId,
  questions,
  takenNames,
  maxFileMb,
  onDone,
}: {
  jobId: string;
  questions: Question[];
  takenNames: string[];
  maxFileMb: number;
  onDone: () => Promise<void> | void;
}) {
  const [vals, setVals] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<Record<string, File[]>>({});
  const [busy, setBusy] = useState("");
  const [err, setErr] = useState("");

  const allTaken = () => [...takenNames, ...Object.values(files).flat().map((f) => f.name)];

  async function addFiles(qid: string, list: FileList | null, camera = false) {
    if (!list || list.length === 0) return;
    setBusy("Preparing files…");
    try {
      const out = await prepareFiles(Array.from(list), allTaken(), camera);
      // Prefix with the question id so the preparer knows which question a file answers.
      const named = out.map((f) => new File([f], `answer-${qid}_${f.name}`, { type: f.type }));
      setFiles((p) => ({ ...p, [qid]: [...(p[qid] || []), ...named] }));
    } finally {
      setBusy("");
    }
  }

  async function send() {
    setErr("");
    for (const q of questions) {
      const has = q.kind === "file" ? (files[q.id] || []).length > 0 : (vals[q.id] || "").trim() !== "";
      if (q.required && !has) return setErr(`Please answer: ${q.text}`);
    }
    const all = Object.values(files).flat();
    const big = all.find((f) => f.size > maxFileMb * 1048576);
    if (big) return setErr(`${big.name} is over ${maxFileMb} MB. Split or compress it.`);
    try {
      for (let i = 0; i < all.length; i++) {
        setBusy(`Uploading ${i + 1} of ${all.length}…`);
        const r = await fetch(`/api/cma/jobs/${jobId}/files`, {
          method: "POST",
          headers: { "X-File-Name": encodeURIComponent(all[i].name), "Content-Type": "application/octet-stream" },
          body: all[i],
        });
        const d = await r.json();
        if (!r.ok) throw new Error(`${all[i].name}: ${d.error || "upload failed"}`);
      }
      setBusy("Sending answers…");
      const answers = questions.map((q) => ({
        id: q.id,
        answer: q.kind === "file" ? (files[q.id] || []).map((f) => f.name).join(", ") : (vals[q.id] || "").trim(),
      }));
      const r = await fetch(`/api/cma/jobs/${jobId}/answers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Could not send the answers.");
      await onDone();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy("");
    }
  }

  return (
    <div className="mt-3 space-y-3">
      <p className="text-[13px] font-semibold" style={{ color: "#7c3aed" }}>
        {`${questions.length} question${questions.length > 1 ? "s" : ""} before the CMA can be prepared`}
      </p>
      {questions.map((q, i) => (
        <div key={q.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
          <p className="text-[14px] leading-snug text-[var(--text-primary)]">
            <span className="font-semibold">{`${i + 1}. `}</span>
            {q.text}
            {!q.required && <span className="text-[12px] text-[var(--text-secondary)]"> (optional)</span>}
          </p>
          {q.hint && <p className="text-[12px] leading-relaxed text-[var(--text-secondary)] mt-1">{q.hint}</p>}
          <div className="mt-2.5">
            {q.kind === "text" && (
              <textarea className={`${input} min-h-[70px]`} value={vals[q.id] || ""} onChange={(e) => setVals({ ...vals, [q.id]: e.target.value })} />
            )}
            {q.kind === "number" && (
              <div className="flex items-center gap-2">
                <input
                  className={input}
                  inputMode="decimal"
                  value={vals[q.id] || ""}
                  onChange={(e) => setVals({ ...vals, [q.id]: e.target.value.replace(/[^\d.\-]/g, "") })}
                />
                {q.unit && <span className="shrink-0 text-[13px] text-[var(--text-secondary)]">{q.unit}</span>}
              </div>
            )}
            {(q.kind === "yesno" || q.kind === "choice") && (
              <div className="flex flex-wrap gap-2">
                {(q.kind === "yesno" ? ["Yes", "No"] : q.options || []).map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => setVals({ ...vals, [q.id]: o })}
                    className="rounded-xl border px-3.5 py-2 text-[14px]"
                    style={
                      vals[q.id] === o
                        ? { background: "var(--navy)", color: "#fff", borderColor: "var(--navy)" }
                        : { borderColor: "var(--border)", color: "var(--text-primary)" }
                    }
                  >
                    {o}
                  </button>
                ))}
              </div>
            )}
            {q.kind === "file" && (
              <>
                <div className="flex gap-2">
                  <label className="flex-1 cursor-pointer rounded-xl py-2.5 text-center text-[14px] font-semibold text-white" style={{ background: "var(--navy)" }}>
                    Choose files
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.xlsx,.xls,.csv,.jpg,.jpeg,.png,.webp,.heic,.heif,image/*"
                      className="hidden"
                      onChange={(e) => {
                        addFiles(q.id, e.target.files);
                        e.target.value = "";
                      }}
                    />
                  </label>
                  <label className="flex-1 cursor-pointer rounded-xl border border-[var(--navy)] py-2.5 text-center text-[14px] font-semibold text-[var(--navy)]">
                    Take photo
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      className="hidden"
                      onChange={(e) => {
                        addFiles(q.id, e.target.files, true);
                        e.target.value = "";
                      }}
                    />
                  </label>
                </div>
                {(files[q.id] || []).length > 0 && (
                  <ul className="mt-2 space-y-1">
                    {(files[q.id] || []).map((f, k) => (
                      <li key={`${f.name}-${k}`} className="flex items-center justify-between gap-2 text-[12.5px] text-[var(--text-secondary)]">
                        <span className="truncate">{`${f.name.replace(/^answer-[\w-]+_/, "")} · ${(f.size / 1048576).toFixed(1)} MB`}</span>
                        <button
                          type="button"
                          className="shrink-0 underline"
                          onClick={() => setFiles((p) => ({ ...p, [q.id]: (p[q.id] || []).filter((_, j) => j !== k) }))}
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </div>
        </div>
      ))}
      {err && <p className="text-[13.5px] text-[#c93b3b]">{err}</p>}
      <button
        onClick={send}
        disabled={!!busy}
        className="w-full rounded-2xl py-3.5 text-[15px] font-semibold text-white disabled:opacity-60"
        style={{ background: "#7c3aed" }}
      >
        {busy || "Send answers"}
      </button>
    </div>
  );
}
