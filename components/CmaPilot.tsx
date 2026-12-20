"use client";

import { useCallback, useEffect, useState } from "react";
import { SignInButton, useUser } from "@clerk/nextjs";
import CmaProposalForm, { emptyProposal, LOANS_TABLE_PREFIX, type Proposal } from "@/components/CmaProposalForm";
import { isImage, prepareImage } from "@/lib/cmaImage";

type Job = {
  id: string;
  createdAt: string;
  status: "draft" | "pending" | "processing" | "done" | "failed";
  pseudoName: string;
  format: "bank" | "general";
  facility: string;
  notes: string;
  files: { n: number; name: string; size: number }[];
  resultName?: string;
  message?: string;
};
type Me =
  | { access: "signin" | "not-approved"; email: string | null }
  | {
      access: "ok";
      email: string;
      admin: boolean;
      allowlist?: string[];
      limits: { daily: number; maxFiles: number; maxFileMb: number; retentionDays: number };
      jobs: Job[];
    };

const STATUS: Record<Job["status"], { label: string; color: string }> = {
  draft: { label: "Not submitted", color: "#64748b" },
  pending: { label: "In queue", color: "#d97706" },
  processing: { label: "Being prepared", color: "#3767c9" },
  done: { label: "Ready", color: "#0e9d6e" },
  failed: { label: "Needs attention", color: "#c93b3b" },
};

const card = "rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5";
const input =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-3 text-[15px] text-[var(--text-primary)] outline-none focus:border-[var(--gold)]";

export default function CmaPilot() {
  const { isLoaded, isSignedIn } = useUser();
  const [me, setMe] = useState<Me | null>(null);
  const [busy, setBusy] = useState("");
  const [err, setErr] = useState("");
  const [form, setForm] = useState({ pseudoName: "", facility: "", format: "bank", notes: "" });
  const [proposal, setProposal] = useState<Proposal>(emptyProposal);
  const [loansFile, setLoansFile] = useState<File | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [allow, setAllow] = useState("");

  const load = useCallback(async () => {
    const r = await fetch("/api/cma/me", { cache: "no-store" });
    const d = (await r.json()) as Me;
    setMe(d);
    if (d.access === "ok" && d.allowlist) setAllow(d.allowlist.join("\n"));
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    let alive = true;
    fetch("/api/cma/me", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: Me) => {
        if (!alive) return;
        setMe(d);
        if (d.access === "ok" && d.allowlist) setAllow(d.allowlist.join("\n"));
      })
      .catch(() => alive && setErr("Could not load. Check your connection."));
    return () => {
      alive = false;
    };
  }, [isLoaded, isSignedIn]);

  // Add picked or photographed files to the list (appends, so officers can mix a PDF
  // with several camera shots). Photos are downscaled to stay under the size limit.
  async function addFiles(list: FileList | null, fromCamera = false) {
    if (!list || list.length === 0) return;
    setErr("");
    setBusy("Preparing files…");
    try {
      const taken = new Set(files.map((f) => f.name.toLowerCase()));
      const out: File[] = [];
      for (const f of Array.from(list)) {
        let file = f;
        if (isImage(f)) {
          const stamp = new Date().toTimeString().slice(0, 8).replace(/:/g, "");
          const base = fromCamera ? `photo-${stamp}` : f.name.replace(/\.[^.]+$/, "");
          file = await prepareImage(f, base);
        }
        let name = file.name;
        for (let i = 2; taken.has(name.toLowerCase()); i++) name = file.name.replace(/(\.[^.]+)?$/, `-${i}$1`);
        if (name !== file.name) file = new File([file], name, { type: file.type });
        taken.add(name.toLowerCase());
        out.push(file);
      }
      setFiles((prev) => [...prev, ...out]);
    } finally {
      setBusy("");
    }
  }

  async function submit() {
    if (me?.access !== "ok") return;
    setErr("");
    if (!form.pseudoName.trim()) return setErr("Enter a pseudonym for the borrower.");
    const pos = (v: string) => parseFloat(v) > 0;
    if (proposal.type !== "tl" && !proposal.wc.some((w) => pos(w.proposed))) return setErr("Enter the working capital limit requested.");
    if (proposal.type !== "wc" && !proposal.tl.some((t) => pos(t.amount))) return setErr("Enter the term loan amount requested.");
    if (files.length === 0) return setErr("Add at least one file.");
    const all = loansFile
      ? [...files, new File([loansFile], `${LOANS_TABLE_PREFIX}${loansFile.name}`, { type: loansFile.type })]
      : files;
    if (all.length > me.limits.maxFiles) return setErr(`Up to ${me.limits.maxFiles} files in all, including the loans table.`);
    const big = all.find((f) => f.size > me.limits.maxFileMb * 1048576);
    if (big) return setErr(`${big.name} is over ${me.limits.maxFileMb} MB. Split or compress it.`);
    try {
      setBusy("Creating request…");
      let r = await fetch("/api/cma/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, proposal }),
      });
      let d = await r.json();
      if (!r.ok) throw new Error(d.error || "Could not create the request.");
      const id = d.id as string;
      for (let i = 0; i < all.length; i++) {
        setBusy(`Uploading ${i + 1} of ${all.length}…`);
        r = await fetch(`/api/cma/jobs/${id}/files`, {
          method: "POST",
          headers: { "X-File-Name": encodeURIComponent(all[i].name), "Content-Type": "application/octet-stream" },
          body: all[i],
        });
        d = await r.json();
        if (!r.ok) throw new Error(`${all[i].name}: ${d.error || "upload failed"}`);
      }
      setBusy("Submitting…");
      r = await fetch(`/api/cma/jobs/${id}/submit`, { method: "POST" });
      d = await r.json();
      if (!r.ok) throw new Error(d.error || "Could not submit.");
      setForm({ pseudoName: "", facility: "", format: "bank", notes: "" });
      setProposal(emptyProposal());
      setLoansFile(null);
      setFiles([]);
      await load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong.");
      await load();
    } finally {
      setBusy("");
    }
  }

  async function remove(id: string) {
    await fetch(`/api/cma/jobs/${id}/submit`, { method: "DELETE" });
    await load();
  }

  async function saveAllow() {
    setBusy("Saving…");
    const r = await fetch("/api/cma/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ emails: allow.split(/[\s,;]+/) }),
    });
    const d = await r.json();
    if (r.ok) setAllow(d.allowlist.join("\n"));
    else setErr(d.error || "Could not save.");
    setBusy("");
  }

  if (!isLoaded || !me) return <p className="px-5 mt-6 text-[var(--text-secondary)]">Loading…</p>;

  if (me.access === "signin")
    return (
      <div className={`${card} mx-5 mt-6`}>
        <p className="text-[15px] text-[var(--text-primary)]">Sign in with your approved email to use CMA preparation.</p>
        <SignInButton mode="modal">
          <button className="mt-4 w-full rounded-2xl py-3.5 text-[15px] font-semibold text-white" style={{ background: "var(--navy)" }}>
            Sign in
          </button>
        </SignInButton>
      </div>
    );

  if (me.access === "not-approved")
    return (
      <div className={`${card} mx-5 mt-6`}>
        <p className="text-[15px] leading-relaxed text-[var(--text-primary)]">
          CMA preparation is in a closed pilot. <span className="font-semibold">{me.email}</span> is not on the approved list yet.
        </p>
        <p className="text-[13.5px] leading-relaxed text-[var(--text-secondary)] mt-2">Ask the Why Today team to approve this email, then reload this page.</p>
      </div>
    );

  const ok = me as Extract<Me, { access: "ok" }>;

  return (
    <div className="px-5 mt-6 space-y-6">
      <section className={card}>
        <h2 className="font-display text-[19px] text-[var(--text-primary)]">New CMA request</h2>
        <div className="mt-3 rounded-2xl p-3.5 text-[13px] leading-relaxed" style={{ background: "#c93b3b14", color: "var(--text-primary)" }}>
          <span className="font-semibold">Use a pseudonym, never the real borrower name.</span> Before uploading, hide PAN, GSTIN, addresses, account numbers
          and the CA&apos;s name. Keep your own record of which pseudonym is which borrower. Files are deleted after {ok.limits.retentionDays} days.
        </div>

        <label className="block text-[13px] font-semibold text-[var(--text-secondary)] mt-4 mb-1.5">Borrower pseudonym</label>
        <input className={input} placeholder="e.g. Unit A-17" value={form.pseudoName} onChange={(e) => setForm({ ...form, pseudoName: e.target.value })} />

        <CmaProposalForm value={proposal} onChange={setProposal} loansFile={loansFile} onLoansFile={setLoansFile} />

        <label className="block text-[13px] font-semibold text-[var(--text-secondary)] mt-5 mb-1.5">Other assumptions and instructions (optional)</label>
        <textarea
          className={`${input} min-h-[100px]`}
          placeholder="Expected sales growth, constitution (firm / company / proprietorship), anything the CA's figures get wrong…"
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
        />

        <label className="block text-[13px] font-semibold text-[var(--text-secondary)] mt-4 mb-1.5">
          Documents (audited / provisional statements, existing CMA, repayment schedules)
        </label>
        <div className="flex gap-2">
          <label className="flex-1 cursor-pointer rounded-xl py-2.5 text-center text-[14px] font-semibold text-white" style={{ background: "var(--navy)" }}>
            Choose files
            <input
              type="file"
              multiple
              accept=".pdf,.xlsx,.xls,.csv,.jpg,.jpeg,.png,.webp,.heic,.heif,image/*"
              className="hidden"
              onChange={(e) => {
                addFiles(e.target.files);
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
                addFiles(e.target.files, true);
                e.target.value = "";
              }}
            />
          </label>
        </div>
        {files.length > 0 && (
          <ul className="mt-2 space-y-1">
            {files.map((f, i) => (
              <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-2 text-[12.5px] text-[var(--text-secondary)]">
                <span className="truncate">{`${f.name} · ${(f.size / 1048576).toFixed(1)} MB`}</span>
                <button type="button" className="shrink-0 underline" onClick={() => setFiles((prev) => prev.filter((_, k) => k !== i))}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
        <p className="text-[12px] leading-relaxed text-[var(--text-secondary)] mt-2">
          Photos work: CIBIL screens, repayment schedules, sanction letters. Shoot one page per photo, flat and in good light, with the whole table in frame.
        </p>
        <p className="text-[12px] text-[var(--text-secondary)] mt-2">{`PDF, Excel, CSV or photos (resized automatically) · up to ${ok.limits.maxFiles} files, ${ok.limits.maxFileMb} MB each · ${ok.limits.daily} requests a day`}</p>

        {err && <p className="text-[13.5px] text-[#c93b3b] mt-3">{err}</p>}
        <button
          onClick={submit}
          disabled={!!busy}
          className="mt-4 w-full rounded-2xl py-3.5 text-[15px] font-semibold text-white disabled:opacity-60"
          style={{ background: "var(--navy)" }}
        >
          {busy || "Submit for preparation"}
        </button>
        <p className="text-[12px] leading-relaxed text-[var(--text-secondary)] mt-2.5">
          Requests are picked up four times a day (about 10 AM, 1 PM, 4 PM and 7 PM). Always check the prepared CMA before using it.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[19px] text-[var(--text-primary)] mb-3">My requests</h2>
        {ok.jobs.length === 0 && <p className="text-[14px] text-[var(--text-secondary)]">No requests yet.</p>}
        <ul className="space-y-2.5">
          {ok.jobs.map((j) => (
            <li key={j.id} className={card}>
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-[16px] text-[var(--text-primary)]">{j.pseudoName}</span>
                <span className="rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white" style={{ background: STATUS[j.status].color }}>
                  {STATUS[j.status].label}
                </span>
              </div>
              <p className="text-[13.5px] text-[var(--text-secondary)] mt-1">
                {`${j.facility} · ${j.format === "bank" ? "Bank format" : "General format"} · ${new Date(j.createdAt).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}`}
              </p>
              {j.message && <p className="text-[13.5px] leading-relaxed text-[var(--text-primary)] mt-2 whitespace-pre-line">{j.message}</p>}
              <div className="flex gap-2 mt-3">
                {j.status === "done" && (
                  <a href={`/api/cma/jobs/${j.id}/result`} className="flex-1 rounded-xl py-2.5 text-center text-[14px] font-semibold text-white" style={{ background: "#0e9d6e" }}>
                    Download CMA
                  </a>
                )}
                <button onClick={() => remove(j.id)} className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-[14px] text-[var(--text-secondary)]">
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {ok.admin && (
        <section className={card}>
          <h2 className="font-display text-[19px] text-[var(--text-primary)]">Approved officers</h2>
          <p className="text-[13px] text-[var(--text-secondary)] mt-1">One email per line. Only these people (and you) can use CMA preparation.</p>
          <textarea className={`${input} min-h-[140px] mt-3 font-mono text-[13px]`} value={allow} onChange={(e) => setAllow(e.target.value)} />
          <button onClick={saveAllow} disabled={!!busy} className="mt-3 w-full rounded-2xl py-3 text-[15px] font-semibold text-white" style={{ background: "var(--navy)" }}>
            Save list
          </button>
        </section>
      )}
    </div>
  );
}
