"use client";

// Structured questions for a CMA request (2026-12-20). Mirrors CmaProposal in lib/cma.ts
// (kept separate because lib/cma.ts is server-only). Amounts in Rs lakh.

import { useState, type ChangeEvent } from "react";
import { prepareFiles } from "@/lib/cmaImage";

export type Wc = { name: string; existing: string; proposed: string; roi: string };
export type Tl = {
  purpose: string; amount: string; roi: string; tenorMonths: string; moratoriumMonths: string;
  repayment: "emi" | "fixed"; startMonth: string; land: string; building: string; plant: string;
};
export type Ex = {
  lender: "our" | "other"; kind: "secured" | "unsecured"; amount: string; outstanding: string;
  openMonth: string; tenorMonths: string; repayment: "emi" | "fixed"; roi: string;
};
export type Proposal = {
  type: "wc" | "wc_tl" | "tl"; wc: Wc[]; tl: Tl[]; existing: Ex[]; stockMargin: string; debtorMargin: string;
  // Sales that decide the projections (2026-12-31): sales accepted by the officer for the current and next year,
  // used in the CMA as given; and current-year sales till date.
  salesAccCurrent: string; salesAccNext: string; salesTillDate: string; salesTillMonth: string;
};

export const newWc = (): Wc => ({ name: "CC", existing: "", proposed: "", roi: "10" });
export const newTl = (): Tl => ({
  purpose: "", amount: "", roi: "10", tenorMonths: "84", moratoriumMonths: "6", repayment: "fixed",
  startMonth: "", land: "", building: "", plant: "",
});
export const newEx = (): Ex => ({
  lender: "other", kind: "unsecured", amount: "", outstanding: "", openMonth: "", tenorMonths: "", repayment: "emi", roi: "",
});
// Uploaded table of existing loans goes with the documents under this file-name prefix.
export const LOANS_TABLE_PREFIX = "existing-loans-table_";
export const emptyProposal = (): Proposal => ({ type: "wc", wc: [newWc()], tl: [], existing: [], stockMargin: "25", debtorMargin: "25",
  salesAccCurrent: "", salesAccNext: "", salesTillDate: "", salesTillMonth: "",
});

const input =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-[14.5px] text-[var(--text-primary)] outline-none focus:border-[var(--gold)]";
const lab = "block text-[12px] font-semibold text-[var(--text-secondary)] mb-1";
const sub = "rounded-2xl border border-[var(--border)] p-3.5 mt-3";
// Collapsible optional sections (2026-12-31): closed by default to keep the form short.
const summ = "flex cursor-pointer list-none items-center justify-between text-[13.5px] font-semibold text-[var(--text-primary)] [&::-webkit-details-marker]:hidden";
const chev = "text-[var(--text-secondary)] transition-transform group-open:rotate-180";
const chip = (on: boolean) =>
  `rounded-full px-3.5 py-2 text-[13px] font-semibold border ${on ? "text-white bg-[var(--navy)] border-[var(--navy)]" : "text-[var(--text-secondary)] border-[var(--border)]"}`;
const addBtn = "mt-3 text-[13px] font-semibold text-[var(--navy)] dark:text-[var(--gold-light)]";
const rmBtn = "text-[12px] font-semibold text-[#c93b3b]";

function F({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label className={lab}>{label}</label>
      {children}
    </div>
  );
}

export default function CmaProposalForm({
  value: p,
  onChange,
  loansFiles,
  onLoansFiles,
  takenNames = [],
}: {
  value: Proposal;
  onChange: (p: Proposal) => void;
  loansFiles: File[];
  onLoansFiles: (f: File[]) => void;
  takenNames?: string[];
}) {
  const [preparing, setPreparing] = useState(false);
  // Loans table: Excel/CSV, or photos of a repayment schedule / CIBIL loan list.
  async function addLoans(e: ChangeEvent<HTMLInputElement>, fromCamera = false) {
    const list = e.target.files ? Array.from(e.target.files) : [];
    e.target.value = "";
    if (list.length === 0) return;
    setPreparing(true);
    try {
      const out = await prepareFiles(list, [...takenNames, ...loansFiles.map((f) => f.name)], fromCamera);
      onLoansFiles([...loansFiles, ...out]);
    } finally {
      setPreparing(false);
    }
  }
  const set = (patch: Partial<Proposal>) => onChange({ ...p, ...patch });
  const setType = (type: Proposal["type"]) =>
    set({
      type,
      wc: type === "tl" ? [] : p.wc.length ? p.wc : [newWc()],
      tl: type === "wc" ? [] : p.tl.length ? p.tl : [newTl()],
    });
  const upd = <K extends "wc" | "tl" | "existing">(k: K, i: number, patch: Partial<Proposal[K][number]>) =>
    set({ [k]: p[k].map((x, j) => (j === i ? { ...x, ...patch } : x)) } as Partial<Proposal>);
  const del = (k: "wc" | "tl" | "existing", i: number) => set({ [k]: p[k].filter((_, j) => j !== i) } as Partial<Proposal>);

  return (
    <div className="mt-4">
      <label className="block text-[13px] font-semibold text-[var(--text-secondary)] mb-1.5">What is being proposed?</label>
      <div className="flex flex-wrap gap-2">
        {([["wc", "Working capital only"], ["wc_tl", "Working capital + term loan"], ["tl", "Term loan only"]] as const).map(([k, t]) => (
          <button key={k} type="button" className={chip(p.type === k)} onClick={() => setType(k)}>
            {t}
          </button>
        ))}
      </div>

      {p.type !== "tl" && (
        <>
          {p.wc.map((w, i) => (
            <div key={`wc${i}`} className={sub}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[13.5px] font-semibold text-[var(--text-primary)]">{`Working capital limit ${p.wc.length > 1 ? i + 1 : ""}`}</span>
                {p.wc.length > 1 && <button type="button" className={rmBtn} onClick={() => del("wc", i)}>Remove</button>}
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <F label="Type"><input className={input} value={w.name} placeholder="CC" onChange={(e) => upd("wc", i, { name: e.target.value })} /></F>
                <F label="Interest % p.a."><input className={input} inputMode="decimal" value={w.roi} onChange={(e) => upd("wc", i, { roi: e.target.value })} /></F>
                <F label="Existing limit (lakh, 0 if new)"><input className={input} inputMode="decimal" value={w.existing} onChange={(e) => upd("wc", i, { existing: e.target.value })} /></F>
                <F label="Limit requested (lakh)"><input className={input} inputMode="decimal" value={w.proposed} onChange={(e) => upd("wc", i, { proposed: e.target.value })} /></F>
              </div>
            </div>
          ))}
          <button type="button" className={addBtn} onClick={() => set({ wc: [...p.wc, newWc()] })}>+ Another working capital limit</button>
          <div className="grid grid-cols-2 gap-2.5 mt-3">
            <F label="Stock margin % (for DP)"><input className={input} inputMode="decimal" value={p.stockMargin} onChange={(e) => set({ stockMargin: e.target.value })} /></F>
            <F label="Book-debt margin % (for DP)"><input className={input} inputMode="decimal" value={p.debtorMargin} onChange={(e) => set({ debtorMargin: e.target.value })} /></F>
          </div>
        </>
      )}

      {p.type !== "wc" && (
        <>
          {p.tl.map((t, i) => (
            <div key={`tl${i}`} className={sub}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[13.5px] font-semibold text-[var(--text-primary)]">{`New term loan ${p.tl.length > 1 ? i + 1 : ""}`}</span>
                {p.tl.length > 1 && <button type="button" className={rmBtn} onClick={() => del("tl", i)}>Remove</button>}
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <F label="Purpose" className="col-span-2"><input className={input} value={t.purpose} placeholder="e.g. new machinery" onChange={(e) => upd("tl", i, { purpose: e.target.value })} /></F>
                <F label="Loan amount (lakh)"><input className={input} inputMode="decimal" value={t.amount} onChange={(e) => upd("tl", i, { amount: e.target.value })} /></F>
                <F label="Interest % p.a."><input className={input} inputMode="decimal" value={t.roi} onChange={(e) => upd("tl", i, { roi: e.target.value })} /></F>
                <F label="Tenor incl. moratorium (months)"><input className={input} inputMode="numeric" value={t.tenorMonths} onChange={(e) => upd("tl", i, { tenorMonths: e.target.value })} /></F>
                <F label="Moratorium (months)"><input className={input} inputMode="numeric" value={t.moratoriumMonths} onChange={(e) => upd("tl", i, { moratoriumMonths: e.target.value })} /></F>
                <F label="Repayment">
                  <select className={input} value={t.repayment} onChange={(e) => upd("tl", i, { repayment: e.target.value as Tl["repayment"] })}>
                    <option value="fixed">Fixed principal + interest</option>
                    <option value="emi">EMI</option>
                  </select>
                </F>
                <F label="First disbursement (month)"><input className={input} type="month" value={t.startMonth} onChange={(e) => upd("tl", i, { startMonth: e.target.value })} /></F>
              </div>
              <p className="text-[12px] text-[var(--text-secondary)] mt-3 mb-1.5">Project cost (lakh). Land is not depreciated; the rest is TL + your margin.</p>
              <div className="grid grid-cols-3 gap-2.5">
                <F label="Land"><input className={input} inputMode="decimal" value={t.land} onChange={(e) => upd("tl", i, { land: e.target.value })} /></F>
                <F label="Building"><input className={input} inputMode="decimal" value={t.building} onChange={(e) => upd("tl", i, { building: e.target.value })} /></F>
                <F label="Plant & others"><input className={input} inputMode="decimal" value={t.plant} onChange={(e) => upd("tl", i, { plant: e.target.value })} /></F>
              </div>
            </div>
          ))}
          <button type="button" className={addBtn} onClick={() => set({ tl: [...p.tl, newTl()] })}>+ Another term loan</button>
        </>
      )}

      <details className={`${sub} group`}>
        <summary className={summ}>
          Sales accepted (optional)
          <span className={chev}>▾</span>
        </summary>
        <p className="text-[12px] text-[var(--text-secondary)] mt-2">
          Sales you have accepted for the current and next year are used in the CMA exactly as given. Leave them blank and
          the CMA works sales out from the current year&apos;s run-rate and the audited trend. GST returns (GSTR-1/3B) or a
          provisional P&amp;L can go with the documents.
        </p>
        <div className="grid grid-cols-2 gap-2.5 mt-2.5">
          <F label="Sales accepted by you, current year (lakh)"><input className={input} inputMode="decimal" value={p.salesAccCurrent} onChange={(e) => set({ salesAccCurrent: e.target.value })} /></F>
          <F label="Sales accepted by you, next year (lakh)"><input className={input} inputMode="decimal" value={p.salesAccNext} onChange={(e) => set({ salesAccNext: e.target.value })} /></F>
          <F label="Sales this year till date (lakh)"><input className={input} inputMode="decimal" value={p.salesTillDate} onChange={(e) => set({ salesTillDate: e.target.value })} /></F>
          <F label="Till the end of (month)"><input className={input} type="month" value={p.salesTillMonth} onChange={(e) => set({ salesTillMonth: e.target.value })} /></F>
        </div>
      </details>

      <details className={`${sub} group`} open={p.existing.length > 0 || loansFiles.length > 0}>
        <summary className={summ}>
          Existing term loans / unsecured loans (optional)
          <span className={chev}>▾</span>
        </summary>
        <p className="text-[12px] text-[var(--text-secondary)] mt-2">
          Used for instalments due in the next 12 months (CMTL). Skip if the documents show them. If an unsecured loan&apos;s tenor is not
          known, 36 months is taken.
        </p>
        <div className={sub}>
          <span className="block text-[13.5px] font-semibold text-[var(--text-primary)]">Upload a table instead</span>
          <p className="text-[12px] text-[var(--text-secondary)] mt-1">
            Excel or CSV with one loan per row, or a photo / screenshot of a loan schedule or CIBIL loan list (one page per photo): lender type, secured/unsecured, sanctioned, outstanding, month opened, tenor, EMI or fixed,
            rate.{" "}
            <a href="/cma-existing-loans-template.csv" download className="font-semibold underline">
              Download the template
            </a>
          </p>
          <div className="mt-2 flex gap-2">
            <label className="flex-1 cursor-pointer rounded-xl py-2 text-center text-[13.5px] font-semibold text-white" style={{ background: "var(--navy)" }}>
              Choose file
              <input type="file" multiple accept=".xlsx,.xls,.csv,.pdf,.jpg,.jpeg,.png,.webp,.heic,.heif,image/*" className="hidden" onChange={(e) => addLoans(e)} />
            </label>
            <label className="flex-1 cursor-pointer rounded-xl border border-[var(--navy)] py-2 text-center text-[13.5px] font-semibold text-[var(--navy)]">
              Take photo
              <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => addLoans(e, true)} />
            </label>
          </div>
          {preparing && <p className="text-[12.5px] text-[var(--text-secondary)] mt-1.5">Preparing photo…</p>}
          {loansFiles.map((f, i) => (
            <p key={`${f.name}-${i}`} className="text-[12.5px] text-[var(--text-secondary)] mt-1.5">
              {`${f.name} · ${(f.size / 1024).toFixed(0)} KB `}
              <button type="button" className={rmBtn} onClick={() => onLoansFiles(loansFiles.filter((_, k) => k !== i))}>
                Remove
              </button>
            </p>
          ))}
        </div>
        {p.existing.map((x, i) => (
          <div key={`ex${i}`} className={sub}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[13.5px] font-semibold text-[var(--text-primary)]">{`Existing loan ${i + 1}`}</span>
              <button type="button" className={rmBtn} onClick={() => del("existing", i)}>Remove</button>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <F label="Lender">
                <select className={input} value={x.lender} onChange={(e) => upd("existing", i, { lender: e.target.value as Ex["lender"] })}>
                  <option value="other">Other bank / NBFC</option>
                  <option value="our">Our bank</option>
                </select>
              </F>
              <F label="Security">
                <select className={input} value={x.kind} onChange={(e) => upd("existing", i, { kind: e.target.value as Ex["kind"] })}>
                  <option value="unsecured">Unsecured</option>
                  <option value="secured">Secured</option>
                </select>
              </F>
              <F label="Sanctioned (lakh)"><input className={input} inputMode="decimal" value={x.amount} onChange={(e) => upd("existing", i, { amount: e.target.value })} /></F>
              <F label="Outstanding now (lakh)"><input className={input} inputMode="decimal" value={x.outstanding} onChange={(e) => upd("existing", i, { outstanding: e.target.value })} /></F>
              <F label="Opened (month)"><input className={input} type="month" value={x.openMonth} onChange={(e) => upd("existing", i, { openMonth: e.target.value })} /></F>
              <F label="Tenor (months)">
                <input
                  className={input}
                  inputMode="numeric"
                  placeholder={x.kind === "unsecured" ? "36 if not known" : ""}
                  value={x.tenorMonths}
                  onChange={(e) => upd("existing", i, { tenorMonths: e.target.value })}
                />
              </F>
              <F label="Repayment">
                <select className={input} value={x.repayment} onChange={(e) => upd("existing", i, { repayment: e.target.value as Ex["repayment"] })}>
                  <option value="emi">EMI</option>
                  <option value="fixed">Fixed principal + interest</option>
                </select>
              </F>
              <F label="Interest % p.a. (if known)"><input className={input} inputMode="decimal" value={x.roi} onChange={(e) => upd("existing", i, { roi: e.target.value })} /></F>
            </div>
          </div>
        ))}
        <button type="button" className={addBtn} onClick={() => set({ existing: [...p.existing, newEx()] })}>+ Add an existing loan</button>
      </details>
    </div>
  );
}
