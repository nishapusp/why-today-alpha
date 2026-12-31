"use client";

import { useMemo, useState } from "react";
import { baseScenario, minFunds, runScenario, FORMAT_NAME, type CmaFormat, type CmaModel, type CmaScenario, type CmaTl } from "@/lib/cmaScenario";

// What-if scenarios on a finished CMA (2026-12-31). The officer changes the levers and every result is
// recalculated here in the browser, as often as they like; a few can be saved, and one sent back so the
// next run rebuilds the CMA with it. Mobile-first.

const input =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-[14.5px] text-[var(--text-primary)] outline-none focus:border-[var(--gold)]";
const lab = "block text-[12px] font-semibold text-[var(--text-secondary)] mb-1";
const box = "mt-2.5 rounded-xl border border-[var(--border)] px-3 py-2.5";
const summ = "flex cursor-pointer list-none items-center justify-between text-[13px] font-semibold text-[var(--text-primary)] [&::-webkit-details-marker]:hidden";
const chev = "text-[var(--text-secondary)] transition-transform group-open:rotate-180";
const fmt = (v: number) => v.toLocaleString("en-IN", { maximumFractionDigits: 0 });
const num = (s: string) => {
  const x = parseFloat(s);
  return Number.isFinite(x) ? x : 0;
};

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className={lab}>{label}</span>
      {children}
    </label>
  );
}

export default function CmaScenarioPanel({
  jobId,
  model,
  saved,
  sent,
  canSend,
  onDone,
}: {
  jobId: string;
  model: CmaModel;
  saved: CmaScenario[];
  sent?: CmaScenario;
  canSend: boolean;
  onDone: () => Promise<void> | void;
}) {
  const [open, setOpen] = useState(false);
  const [s, setS] = useState<CmaScenario>(() => baseScenario(model));
  const [busy, setBusy] = useState("");
  const [err, setErr] = useState("");
  const [need, setNeed] = useState<number | null | undefined>(undefined);
  const res = useMemo(() => runScenario(model, s), [model, s]);
  const base = useMemo(() => runScenario(model, baseScenario(model)), [model]);
  // Union Bank format: both methods can be viewed; general format: MPBF II only.
  const formats: CmaFormat[] = model.method === "fbf" ? ["fbf", "mpbf2"] : ["mpbf2"];
  const [fmtSel, setFmtSel] = useState<CmaFormat>(model.method);
  const checks = res.checks[fmtSel];
  const tls = model.newTl || [];
  const setTl = (i: number, p: Partial<CmaTl>) => set({ tl: tls.map((b, k) => ({ ...b, ...(s.tl?.[k] || {}), ...(k === i ? p : {}) })) });
  const y0 = base.years[0];
  const hasWhr = s.limits.some((l) => l.whr);
  const set = (p: Partial<CmaScenario>) => {
    setS((x) => ({ ...x, ...p }));
    setNeed(undefined);
  };

  async function post(body: object, ok: string) {
    setErr("");
    setBusy(ok);
    try {
      const r = await fetch(`/api/cma/jobs/${jobId}/scenario`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Could not save.");
      await onDone();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy("");
    }
  }

  if (!open)
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-3 w-full rounded-xl border border-[var(--navy)] py-2.5 text-[14px] font-semibold text-[var(--navy)]"
      >
        Try scenarios (what-if)
      </button>
    );

  const rows: [string, (y: (typeof res.years)[number]) => string][] = [
    ["Sales", (y) => fmt(y.sales)],
    ["PAT", (y) => fmt(y.pat)],
    ["Net worth", (y) => fmt(y.nw)],
    ["Inventory", (y) => fmt(y.inventory)],
    ...(hasWhr ? ([["of which WHR stock", (y) => fmt(y.whrStock)]] as [string, (y: (typeof res.years)[number]) => string][]) : []),
    ["Receivables", (y) => fmt(y.receivables)],
    ["Creditors", (y) => fmt(y.creditors)],
    ["Cash", (y) => fmt(y.cash)],
    ...((tls.length || res.years.some((y) => y.tl > 0) ? [["Term loans", (y) => fmt(y.tl)]] : []) as [string, (y: (typeof res.years)[number]) => string][]),
    ["Stock days", (y) => y.stockDays.toFixed(0)],
    ["Debtor days", (y) => y.debtorDays.toFixed(0)],
    ["Creditor days", (y) => y.creditorDays.toFixed(0)],
    ["EBITDA", (y) => fmt(y.ebitda)],
    ["WC limits", (y) => fmt(y.bank)],
    ["NWC", (y) => fmt(y.nwc)],
    ...((model.method === "fbf" ? [["FBF (Union Bank)", (y) => fmt(y.fbf)]] : []) as [string, (y: (typeof res.years)[number]) => string][]),
    ["MPBF II", (y) => fmt(y.mpbf2)],
    ["Drawing power", (y) => fmt(y.dp)],
    ["Current ratio", (y) => y.cr.toFixed(2)],
    ["TOL/TNW (quasi)", (y) => y.tolTnwQuasi.toFixed(2)],
    ["ISCR", (y) => y.iscr.toFixed(2)],
    ["DSCR", (y) => (y.dscr === null ? "–" : y.dscr.toFixed(2))],
  ];

  return (
    <div className="mt-3 rounded-2xl border border-[var(--border)] p-3.5">
      <div className="flex items-center justify-between">
        <span className="text-[14.5px] font-semibold text-[var(--text-primary)]">What-if scenarios</span>
        <button type="button" className="text-[12.5px] underline text-[var(--text-secondary)]" onClick={() => setOpen(false)}>
          Close
        </button>
      </div>
      <p className="text-[12px] leading-relaxed text-[var(--text-secondary)] mt-1">
        Change a figure and the results update at once (Rs lakh, quick estimate). Send the scenario you want to get the CMA rebuilt with it.
      </p>
      {sent?.sentAt && (
        <p className="text-[12.5px] mt-2 text-[var(--text-primary)]">
          {`Last sent: "${sent.name}" (${new Date(sent.sentAt).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })})${sent.appliedAt ? ", built into the current CMA" : ", waiting for the next run"}.`}
        </p>
      )}

      <div className="grid grid-cols-2 gap-2.5 mt-3">
        <F label="Promoter funds brought in">
          <input className={input} inputMode="decimal" value={s.funds || ""} placeholder="0" onChange={(e) => set({ funds: num(e.target.value) })} />
        </F>
        <F label="Brought in as">
          <select className={input} value={s.fundsAs} onChange={(e) => set({ fundsAs: e.target.value as CmaScenario["fundsAs"] })}>
            <option value="capital">Capital</option>
            <option value="quasi">Subordinated unsecured loan</option>
          </select>
        </F>
        <F label="Non-current assets sold / brought back">
          <input className={input} inputMode="decimal" value={s.ncaSold || ""} placeholder="0" onChange={(e) => set({ ncaSold: num(e.target.value) })} />
        </F>
        <F label="Drawings (% of PAT)">
          <input
            className={input}
            inputMode="decimal"
            value={s.drawingsPct < 0 ? "" : String(s.drawingsPct)}
            placeholder="as in CMA"
            onChange={(e) => set({ drawingsPct: e.target.value.trim() === "" ? -1 : Math.min(100, Math.max(0, num(e.target.value))) })}
          />
        </F>
      </div>

      <details className={`${box} group`}>
        <summary className={summ}>
          {`Margins and use of funds · ${s.stockMargin}% / ${s.debtorMargin}%${hasWhr ? ` / WHR ${s.whrMargin}%` : ""}`}
          <span className={chev}>▾</span>
        </summary>
        <div className="grid grid-cols-2 gap-2.5 mt-2.5">
        <F label="Stock margin %">
          <input className={input} inputMode="decimal" value={String(s.stockMargin)} onChange={(e) => set({ stockMargin: num(e.target.value) })} />
        </F>
        <F label="Book-debt margin %">
          <input className={input} inputMode="decimal" value={String(s.debtorMargin)} onChange={(e) => set({ debtorMargin: num(e.target.value) })} />
        </F>
        {hasWhr && (
          <F label="WHR margin %">
            <input className={input} inputMode="decimal" value={String(s.whrMargin)} onChange={(e) => set({ whrMargin: num(e.target.value) })} />
          </F>
        )}
        <F label="Use of the funds">
          <select className={input} value={s.useFunds} onChange={(e) => set({ useFunds: e.target.value as CmaScenario["useFunds"] })}>
            <option value="creditors">Pay creditors first</option>
            <option value="cash">Keep as cash</option>
          </select>
        </F>
        </div>
      </details>

      <details className={`${box} group`}>
        <summary className={summ}>
          {`Limits · total ${fmt(res.limitTotal)}`}
          <span className={chev}>▾</span>
        </summary>
        <div className="grid grid-cols-2 gap-2.5 mt-2.5">
        {s.limits.map((l, i) => (
          <F key={`${l.name}-${i}`} label={`${l.name}${l.whr ? " (against warehouse stock)" : ""}`}>
            <input
              className={input}
              inputMode="decimal"
              value={String(l.amount)}
              onChange={(e) => set({ limits: s.limits.map((x, k) => (k === i ? { ...x, amount: num(e.target.value) } : x)) })}
            />
          </F>
        ))}
        </div>
      </details>

      <details className={`${box} group`}>
        <summary className={summ}>
          {`Sales accepted${s.sales.some((v) => v > 0) ? " · changed" : " · as in CMA"}`}
          <span className={chev}>▾</span>
        </summary>
        <div className="grid grid-cols-2 gap-2.5 mt-2.5">
        {model.years.map((y, i) => (
          <F key={y.label} label={y.label}>
            <input
              className={input}
              inputMode="decimal"
              value={s.sales[i] ? String(s.sales[i]) : ""}
              placeholder={fmt(y.sales)}
              onChange={(e) => set({ sales: s.sales.map((v, k) => (k === i ? num(e.target.value) : v)) })}
            />
          </F>
        ))}
        </div>
      </details>

      <details className={`${box} group`}>
        <summary className={summ}>
          {`Holding levels${s.stockDays || s.debtorDays || s.creditorDays ? " · changed" : " · as in CMA"}`}
          <span className={chev}>▾</span>
        </summary>
        <p className="text-[12px] text-[var(--text-secondary)] mt-2">Days, for every year (blank = as in CMA). Creditors left blank keep balancing the cash.</p>
        <div className="grid grid-cols-3 gap-2.5 mt-2">
          <F label="Stock (days of cost)">
            <input className={input} inputMode="decimal" value={s.stockDays || ""} placeholder={y0 ? y0.stockDays.toFixed(0) : ""} onChange={(e) => set({ stockDays: num(e.target.value) })} />
          </F>
          <F label="Debtors (days of sales)">
            <input className={input} inputMode="decimal" value={s.debtorDays || ""} placeholder={y0 ? y0.debtorDays.toFixed(0) : ""} onChange={(e) => set({ debtorDays: num(e.target.value) })} />
          </F>
          <F label="Creditors (days of cost)">
            <input className={input} inputMode="decimal" value={s.creditorDays || ""} placeholder={y0 ? y0.creditorDays.toFixed(0) : ""} onChange={(e) => set({ creditorDays: num(e.target.value) })} />
          </F>
        </div>
      </details>

      <details className={`${box} group`}>
        <summary className={summ}>
          {`Profit margin and interest${s.ebitdaPct || s.wcRate ? " · changed" : " · as in CMA"}`}
          <span className={chev}>▾</span>
        </summary>
        <div className="grid grid-cols-2 gap-2.5 mt-2.5">
          <F label="EBITDA % of sales (all years)">
            <input
              className={input}
              inputMode="decimal"
              value={s.ebitdaPct || ""}
              placeholder={y0 && y0.sales ? ((y0.ebitda / y0.sales) * 100).toFixed(2) : ""}
              onChange={(e) => set({ ebitdaPct: num(e.target.value) })}
            />
          </F>
          <F label="WC interest % p.a.">
            <input className={input} inputMode="decimal" value={s.wcRate || ""} placeholder={String(model.wcRate || 10)} onChange={(e) => set({ wcRate: num(e.target.value) })} />
          </F>
        </div>
      </details>

      {tls.map((b, i) => {
        const t = { ...b, ...(s.tl?.[i] || {}) };
        const changed = t.amount !== b.amount || t.rate !== b.rate || t.tenorMonths !== b.tenorMonths || t.moratoriumMonths !== b.moratoriumMonths || t.repayment !== b.repayment;
        return (
          <details key={b.name + i} className={`${box} group`}>
            <summary className={summ}>
              {`${b.name} · ${fmt(t.amount)}, ${t.tenorMonths} m${changed ? " · changed" : ""}`}
              <span className={chev}>▾</span>
            </summary>
            <div className="grid grid-cols-2 gap-2.5 mt-2.5">
              <F label="Amount">
                <input className={input} inputMode="decimal" value={String(t.amount)} onChange={(e) => setTl(i, { amount: num(e.target.value) })} />
              </F>
              <F label="Interest % p.a.">
                <input className={input} inputMode="decimal" value={String(t.rate)} onChange={(e) => setTl(i, { rate: num(e.target.value) })} />
              </F>
              <F label="Tenor incl. moratorium (months)">
                <input className={input} inputMode="numeric" value={String(t.tenorMonths)} onChange={(e) => setTl(i, { tenorMonths: Math.max(1, Math.round(num(e.target.value))) })} />
              </F>
              <F label="Moratorium (months)">
                <input className={input} inputMode="numeric" value={String(t.moratoriumMonths)} onChange={(e) => setTl(i, { moratoriumMonths: Math.max(0, Math.round(num(e.target.value))) })} />
              </F>
              <F label="Repayment">
                <select className={input} value={t.repayment} onChange={(e) => setTl(i, { repayment: e.target.value as CmaTl["repayment"] })}>
                  <option value="fixed">Fixed principal + interest</option>
                  <option value="emi">EMI</option>
                </select>
              </F>
            </div>
            <p className="text-[12px] text-[var(--text-secondary)] mt-2">Project cost stays as in the CMA: a smaller loan means more promoter margin, a larger one less.</p>
          </details>
        );
      })}

      <div className="flex gap-2 mt-3">
        <button
          type="button"
          className="flex-1 rounded-xl py-2.5 text-[13.5px] font-semibold text-white"
          style={{ background: "var(--navy)" }}
          onClick={() => setNeed(minFunds(model, s, fmtSel))}
        >
          Minimum funds needed
        </button>
        <button
          type="button"
          className="rounded-xl border border-[var(--border)] px-3 py-2.5 text-[13.5px] text-[var(--text-secondary)]"
          onClick={() => {
            setS(baseScenario(model));
            setNeed(undefined);
          }}
        >
          Reset
        </button>
      </div>
      {need !== undefined && (
        <div className="mt-2 rounded-xl p-3 text-[13px] leading-relaxed" style={{ background: "#3767c914" }}>
          {need === null
            ? "These limits cannot be met with promoter funds alone at these figures. Try lower limits or other sales."
            : need === 0
              ? "No extra funds are needed: the assessment, drawing power and cash already meet the limits."
              : `About ${fmt(need)} lakh of promoter funds (or more non-current assets sold; they work the same way), on top of what is entered and used to pay creditors, makes the assessment, drawing power and cash meet the limits. Interest cover, DSCR and the other ratios are shown below.`}
          {need !== null && need > 0 && (
            <button type="button" className="block mt-2 underline font-semibold" onClick={() => set({ funds: need, useFunds: "creditors" })}>
              Use this amount
            </button>
          )}
        </div>
      )}

      {formats.length > 1 && (
        <div className="mt-3 grid grid-cols-2 rounded-xl border border-[var(--border)] p-0.5 text-[12.5px] font-semibold">
          {formats.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => {
                setFmtSel(f);
                setNeed(undefined);
              }}
              className="rounded-lg py-1.5"
              style={fmtSel === f ? { background: "var(--navy)", color: "white" } : { color: "var(--text-secondary)" }}
            >
              {FORMAT_NAME[f]}
            </button>
          ))}
        </div>
      )}
      <ul className="mt-3 space-y-1.5">
        {checks.map((c) => (
          <li key={c.name} className="text-[13px] leading-snug">
            <span className="font-bold" style={{ color: c.ok ? "#0e9d6e" : "#c93b3b" }}>
              {c.ok ? "✓ " : "✗ "}
            </span>
            <span className="font-semibold text-[var(--text-primary)]">{`${c.name} (${c.norm})`}</span>
            <span className="block text-[12px] text-[var(--text-secondary)] pl-4">{c.detail}</span>
          </li>
        ))}
      </ul>
      <p className="text-[12px] mt-2 text-[var(--text-secondary)]">{`${FORMAT_NAME[fmtSel]} · total limits ${fmt(res.limitTotal)} · ${checks.filter((c) => c.ok).length} of ${checks.length} norms met`}</p>

      <details className={`${box} group`}>
        <summary className={summ}>
          Year-wise figures
          <span className={chev}>▾</span>
        </summary>
      <div className="mt-2.5 overflow-x-auto">
        <table className="text-[12px] text-[var(--text-primary)] border-collapse">
          <thead>
            <tr>
              <th className="text-left pr-3 py-1 font-semibold sticky left-0 bg-[var(--surface)]">Rs lakh</th>
              {res.years.map((y) => (
                <th key={y.label} className="text-right px-2 py-1 font-semibold whitespace-nowrap">
                  {y.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, f]) => (
              <tr key={name} className="border-t border-[var(--border)]">
                <td className="pr-3 py-1 whitespace-nowrap sticky left-0 bg-[var(--surface)]">{name}</td>
                {res.years.map((y) => (
                  <td key={y.label} className="text-right px-2 py-1 tabular-nums">
                    {f(y)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </details>

      <details className={`${box} group`}>
        <summary className={summ}>
          {`Save or load scenarios${saved.length ? ` · ${saved.length} saved` : ""}`}
          <span className={chev}>▾</span>
        </summary>
        <div className="mt-2.5">
      <div className="grid grid-cols-[1fr_auto] gap-2">
        <input className={input} value={s.name} maxLength={40} onChange={(e) => setS({ ...s, name: e.target.value })} placeholder="Scenario name" />
        <button
          type="button"
          disabled={!!busy}
          className="rounded-xl border border-[var(--navy)] px-3 text-[13.5px] font-semibold text-[var(--navy)] disabled:opacity-60"
          onClick={() => post({ action: "save", scenario: s }, "Saving…")}
        >
          Save
        </button>
      </div>
      {saved.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {saved.map((x) => (
            <li key={x.name} className="flex items-center gap-1 rounded-full border border-[var(--border)] pl-3 pr-1 py-0.5 text-[12.5px]">
              <button
                type="button"
                className="underline"
                onClick={() => {
                  setS({ ...baseScenario(model), ...x, sales: model.years.map((_, i) => x.sales?.[i] || 0) });
                  setNeed(undefined);
                }}
              >
                {x.name}
              </button>
              <button type="button" aria-label={`Delete ${x.name}`} className="px-1.5 text-[var(--text-secondary)]" onClick={() => post({ action: "delete", name: x.name }, "Deleting…")}>
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
        </div>
      </details>
      {err && <p className="text-[13px] text-[#c93b3b] mt-2">{err}</p>}
      <button
        type="button"
        disabled={!!busy || !canSend}
        className="mt-3 w-full rounded-2xl py-3 text-[14.5px] font-semibold text-white disabled:opacity-60"
        style={{ background: "#0e9d6e" }}
        onClick={() => {
          if (window.confirm(`Send "${s.name}" for the final CMA? The CMA will be rebuilt with these figures in the next run, and the funds, sales and limits become preconditions in its notes.`))
            post({ action: "send", scenario: s }, "Sending…");
        }}
      >
        {busy || "Send this scenario for the final CMA"}
      </button>
    </div>
  );
}
