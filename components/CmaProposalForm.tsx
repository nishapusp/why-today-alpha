"use client";

// Structured questions for a CMA request (2026-12-20). Mirrors CmaProposal in lib/cma.ts
// (kept separate because lib/cma.ts is server-only). Amounts in Rs lakh.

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
export const emptyProposal = (): Proposal => ({ type: "wc", wc: [newWc()], tl: [], existing: [], stockMargin: "25", debtorMargin: "25" });

const input =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-[14.5px] text-[var(--text-primary)] outline-none focus:border-[var(--gold)]";
const lab = "block text-[12px] font-semibold text-[var(--text-secondary)] mb-1";
const sub = "rounded-2xl border border-[var(--border)] p-3.5 mt-3";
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
  loansFile,
  onLoansFile,
}: {
  value: Proposal;
  onChange: (p: Proposal) => void;
  loansFile: File | null;
  onLoansFile: (f: File | null) => void;
}) {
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

      <div className="mt-5">
        <label className="block text-[13px] font-semibold text-[var(--text-secondary)] mb-1">Existing term loans / unsecured business loans (optional)</label>
        <p className="text-[12px] text-[var(--text-secondary)]">
          Used for instalments due in the next 12 months (CMTL). Skip if the documents show them. If an unsecured loan&apos;s tenor is not
          known, 36 months is taken.
        </p>
        <div className={sub}>
          <span className="block text-[13.5px] font-semibold text-[var(--text-primary)]">Upload a table instead</span>
          <p className="text-[12px] text-[var(--text-secondary)] mt-1">
            Excel or CSV with one loan per row: lender type, secured/unsecured, sanctioned, outstanding, month opened, tenor, EMI or fixed,
            rate.{" "}
            <a href="/cma-existing-loans-template.csv" download className="font-semibold underline">
              Download the template
            </a>
          </p>
          <input
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={(e) => onLoansFile(e.target.files?.[0] ?? null)}
            className="mt-2 block w-full text-[13.5px] text-[var(--text-secondary)] file:mr-3 file:rounded-xl file:border-0 file:px-3.5 file:py-2 file:font-semibold file:text-white file:bg-[var(--navy)]"
          />
          {loansFile && (
            <p className="text-[12.5px] text-[var(--text-secondary)] mt-1.5">
              {`${loansFile.name} · ${(loansFile.size / 1024).toFixed(0)} KB `}
              <button type="button" className={rmBtn} onClick={() => onLoansFile(null)}>
                Remove
              </button>
            </p>
          )}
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
      </div>
    </div>
  );
}
