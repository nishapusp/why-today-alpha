/**
 * CMA what-if scenarios (2026-12-31).
 *
 * After preparing a CMA, the scheduled run uploads a small "model": the
 * year-wise figures of the estimated and projected years. On /cma the officer
 * changes the levers (promoter funds, non-current assets sold, drawings,
 * margins, limits, accepted sales) and this file recalculates the assessment,
 * drawing power and ratios in the browser, as many times as they like. A
 * chosen scenario goes back to the queue and the next run rebuilds the CMA
 * with it. Pure arithmetic: no server or AI calls. Amounts in Rs lakh.
 *
 * The recalculation is a quick estimate on top of the prepared CMA: the
 * prepared figures stay the base, and each lever moves them the way the
 * runbook does (funds first pay creditors down to the floor, then sit as
 * cash; a funding gap is carried by creditors up to the cap, beyond that it
 * shows as negative cash). The final CMA rebuilt by the run is the record.
 */

export interface CmaModelYear {
  label: string; // "FY27 EST."
  sales: number;
  ebitda: number; // operating profit before interest and depreciation
  dep: number;
  intWc: number; // interest on WC limits
  intTl: number; // interest on term loans
  pat: number;
  drawings: number; // drawings / withdrawals in the year
  minDrawings: number; // already drawn (e.g. provisional months), cannot be undone
  principal: number; // term-loan principal repaid in the year
  nw: number; // tangible net worth (capital)
  quasi: number; // unsecured loans treated as quasi equity
  usl: number; // other unsecured loans (term liabilities)
  tlLt: number; // term loans: long-term part
  otherTl: number; // other term liabilities
  netBlock: number; // incl. CWIP
  nca: number; // non-current assets (investments, deposits, others)
  inventory: number; // total, including whrStock
  whrStock: number; // stock pledged under WHR limits (part of inventory)
  receivables: number;
  otherCa: number;
  cash: number;
  bank: number; // WC bank borrowings
  creditors: number; // creditors for purchases
  cmtl: number; // term-loan instalments due within a year
  otherCl: number;
}
export interface CmaModelLimit {
  name: string; // "CC", "EPC", "WHR"
  amount: number;
  whr?: boolean; // drawn only against warehouse stock
}
export interface CmaModel {
  method: "fbf" | "mpbf2";
  business: "trader" | "manufacturer" | "service";
  stockMargin: number; // %
  debtorMargin: number; // %
  whrMargin: number; // %
  credMinDays: number; // floor for creditors (days of cost of sales) when funds pay them down
  credMaxDays: number; // cap for creditors when they carry a funding gap
  limits: CmaModelLimit[];
  years: CmaModelYear[]; // estimated / projected years, in order
  note?: string;
}

export interface CmaScenario {
  name: string;
  funds: number; // promoter funds brought in by the end of the first year
  fundsAs: "capital" | "quasi"; // capital, or subordinated unsecured loans (quasi equity)
  ncaSold: number; // non-current assets sold / brought back by the end of the first year
  drawingsPct: number; // % of PAT; -1 = as in the CMA
  stockMargin: number;
  debtorMargin: number;
  whrMargin: number;
  limits: CmaModelLimit[];
  sales: number[]; // per year; 0 = as in the CMA
  useFunds: "creditors" | "cash"; // pay creditors down first, or keep as cash
  sentAt?: string; // when sent for the final CMA
  appliedAt?: string; // when the run uploaded a CMA built with it
}

export interface CmaYearResult {
  label: string;
  sales: number;
  pat: number;
  nw: number;
  inventory: number;
  whrStock: number;
  receivables: number;
  creditors: number;
  cash: number;
  bank: number;
  nwc: number;
  wcg: number;
  assessed: number; // FBF (first method) or MPBF II
  dp: number;
  cr: number;
  tolTnw: number;
  tolTnwQuasi: number;
  iscr: number;
  dscr: number | null;
}
export interface CmaCheck {
  name: string;
  norm: string;
  ok: boolean;
  detail: string;
}
export interface CmaResult {
  years: CmaYearResult[];
  checks: CmaCheck[];
  allOk: boolean;
  limitTotal: number;
}

const r2 = (x: number) => Math.round(x * 100) / 100;
const sum = (a: number[]) => a.reduce((s, x) => s + x, 0);

export function baseScenario(m: CmaModel): CmaScenario {
  const y0 = m.years[0];
  const pct = y0 && y0.pat > 0 ? Math.round(((y0.drawings / y0.pat) * 100) * 10) / 10 : -1;
  return {
    name: "As prepared",
    funds: 0,
    fundsAs: "capital",
    ncaSold: 0,
    drawingsPct: pct >= 0 && pct <= 100 ? pct : -1,
    stockMargin: m.stockMargin,
    debtorMargin: m.debtorMargin,
    whrMargin: m.whrMargin,
    limits: m.limits.map((l) => ({ ...l })),
    sales: m.years.map(() => 0),
    useFunds: "creditors",
  };
}

export const crNorm = (m: CmaModel) => (m.method === "fbf" ? 1.17 : 1.25);
export const tolNorm = (m: CmaModel) => (m.method === "fbf" ? (m.business === "trader" ? 5 : 4) : 4);

/** Recalculate every year for a scenario. */
export function runScenario(m: CmaModel, s: CmaScenario): CmaResult {
  const baseWhrLimit = sum(m.limits.filter((l) => l.whr).map((l) => l.amount));
  const newWhrLimit = sum(s.limits.filter((l) => l.whr).map((l) => Math.max(0, l.amount)));
  const limitTotal = sum(s.limits.map((l) => Math.max(0, l.amount)));
  let retained = 0; // extra profit kept in the business, cumulative
  const years: CmaYearResult[] = [];
  m.years.forEach((y, i) => {
    const sales = s.sales[i] > 0 ? s.sales[i] : y.sales;
    const k = y.sales > 0 ? sales / y.sales : 1;
    const ebitda = y.ebitda * k;
    const bank = limitTotal;
    const intWc = y.bank > 0 ? (y.intWc * bank) / y.bank : y.intWc;
    const pat = y.pat + (ebitda - y.ebitda) - (intWc - y.intWc);
    const drawings = s.drawingsPct >= 0 ? Math.max(y.minDrawings, (Math.max(0, pat) * s.drawingsPct) / 100) : y.drawings + Math.max(0, pat - y.pat) * (y.pat > 0 ? y.drawings / y.pat : 0);
    retained += pat - y.pat - (drawings - y.drawings);
    const nw = y.nw + retained + (s.fundsAs === "capital" ? s.funds : 0);
    const quasi = y.quasi + (s.fundsAs === "quasi" ? s.funds : 0);
    // Stock: trading part moves with sales; WHR stock follows the WHR limit and its margin.
    const whrStock = newWhrLimit > 0 ? newWhrLimit / (1 - Math.min(90, s.whrMargin) / 100) : baseWhrLimit > 0 ? 0 : y.whrStock;
    const trading = (y.inventory - y.whrStock) * k;
    const inventory = trading + whrStock;
    const receivables = y.receivables * k;
    const otherCa = y.otherCa * k;
    const nca = Math.max(0, y.nca - s.ncaSold);
    // Balance: cash - creditors = liabilities (other than creditors) - assets (other than cash).
    const liabEx = nw + quasi + y.usl + y.tlLt + y.otherTl + bank + y.cmtl + y.otherCl;
    const assetEx = y.netBlock + nca + inventory + receivables + otherCa;
    const d = liabEx - assetEx;
    const cost = Math.max(0, sales - ebitda);
    const floor = Math.min(y.creditors * k, (cost * m.credMinDays) / 365);
    const cap = Math.max(y.creditors * k, (cost * m.credMaxDays) / 365);
    let creditors = y.creditors * k; // holding level of the CMA
    let cash = d + creditors;
    const target = y.cash * k; // working cash balance of the CMA
    if (cash > target && s.useFunds === "creditors") {
      const pay = Math.min(cash - target, Math.max(0, creditors - floor)); // pay suppliers faster first
      creditors -= pay;
      cash -= pay;
    } else if (cash < target) {
      const take = Math.min(target - cash, Math.max(0, cap - creditors)); // creditors carry a gap up to the cap
      creditors += take;
      cash += take;
    }
    const ca = inventory + receivables + otherCa + cash;
    const cl = bank + creditors + y.cmtl + y.otherCl;
    const nwc = ca - cl;
    const wcg = ca - (cl - bank);
    const assessed = m.method === "fbf" ? wcg - Math.max(0.25 * wcg, nwc) : 0.75 * wcg - nwc;
    const paid = Math.max(0, inventory - creditors);
    const whrPart = Math.min(whrStock, paid);
    const dp = whrPart * (1 - s.whrMargin / 100) + (paid - whrPart) * (1 - s.stockMargin / 100) + receivables * (1 - s.debtorMargin / 100);
    const tol = cl + y.tlLt + y.otherTl + y.usl + quasi;
    const dscrDen = y.principal + y.intTl;
    years.push({
      label: y.label,
      sales: r2(sales),
      pat: r2(pat),
      nw: r2(nw),
      inventory: r2(inventory),
      whrStock: r2(whrStock),
      receivables: r2(receivables),
      creditors: r2(creditors),
      cash: r2(cash),
      bank: r2(bank),
      nwc: r2(nwc),
      wcg: r2(wcg),
      assessed: r2(assessed),
      dp: r2(dp),
      cr: cl > 0 ? r2(ca / cl) : 0,
      tolTnw: nw > 0 ? r2(tol / nw) : 99,
      tolTnwQuasi: nw + quasi > 0 ? r2((tol - quasi) / (nw + quasi)) : 99,
      iscr: intWc + y.intTl > 0 ? r2(ebitda / (intWc + y.intTl)) : 99,
      dscr: dscrDen > 0.01 ? r2((pat + y.dep + y.intTl) / dscrDen) : null,
    });
  });
  // Checks on the assessment years (the first two) and DSCR over all years.
  const ay = years.slice(0, 2);
  const fmt = (v: number) => v.toLocaleString("en-IN", { maximumFractionDigits: 0 });
  const fmt2 = (v: number) => v.toFixed(2);
  const ds = years.map((y) => y.dscr).filter((x): x is number => x !== null);
  const checks: CmaCheck[] = [
    {
      name: m.method === "fbf" ? "Assessed bank finance (FBF)" : "MPBF (second method)",
      norm: "≥ limits",
      ok: ay.every((y) => y.assessed >= y.bank - 0.5),
      detail: ay.map((y) => `${y.label}: ${fmt(y.assessed)}`).join(" · "),
    },
    {
      name: "Drawing power",
      norm: "≥ limits",
      ok: ay.every((y) => y.dp >= y.bank - 0.5),
      detail: ay.map((y) => `${y.label}: ${fmt(y.dp)}`).join(" · "),
    },
    { name: "Current ratio", norm: `≥ ${crNorm(m)}`, ok: ay.every((y) => y.cr >= crNorm(m) - 0.005), detail: ay.map((y) => `${y.label}: ${fmt2(y.cr)}`).join(" · ") },
    {
      name: "TOL/TNW (with quasi equity)",
      norm: `≤ ${tolNorm(m)}`,
      ok: ay.every((y) => y.tolTnwQuasi <= tolNorm(m) + 0.005),
      detail: ay.map((y) => `${y.label}: ${fmt2(y.tolTnwQuasi)}`).join(" · "),
    },
    { name: "Interest cover (ISCR)", norm: "≥ 2", ok: ay.every((y) => y.iscr >= 1.995), detail: ay.map((y) => `${y.label}: ${fmt2(y.iscr)}`).join(" · ") },
    {
      name: "DSCR (term loans)",
      norm: "avg ≥ 1.5, min ≥ 1.25",
      ok: ds.length === 0 || (sum(ds) / ds.length >= 1.495 && Math.min(...ds) >= 1.245),
      detail: ds.length ? `avg ${fmt2(sum(ds) / ds.length)}, min ${fmt2(Math.min(...ds))}` : "no term loans",
    },
    { name: "Cash", norm: "not negative", ok: years.every((y) => y.cash >= -0.5), detail: years.map((y) => `${y.label}: ${fmt(y.cash)}`).join(" · ") },
  ];
  return { years, checks, allOk: checks.every((c) => c.ok), limitTotal };
}

/**
 * Smallest promoter funds (or non-current assets sold, which work the same way)
 * that make the assessment, drawing power and cash meet the limits, with the
 * scenario's other levers. Funds go to creditors first. null if not reachable.
 */
export function minFunds(m: CmaModel, s: CmaScenario): number | null {
  const meets = (f: number) => {
    const res = runScenario(m, { ...s, funds: f, useFunds: "creditors" });
    return res.checks.filter((c) => c.name !== "Interest cover (ISCR)" && c.name !== "DSCR (term loans)" && !c.name.startsWith("TOL") && c.name !== "Current ratio").every((c) => c.ok);
  };
  if (meets(0)) return 0;
  let lo = 0;
  let hi = 20000;
  if (!meets(hi)) return null;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (meets(mid)) hi = mid;
    else lo = mid;
  }
  return Math.ceil(hi);
}

const n = (v: unknown, lo = -1e6, hi = 1e7) => {
  const x = typeof v === "number" ? v : parseFloat(String(v ?? ""));
  return Number.isFinite(x) ? Math.min(hi, Math.max(lo, Math.round(x * 100) / 100)) : 0;
};
const t = (v: unknown, len: number) => (typeof v === "string" ? v.trim().slice(0, len) : "");
type O = Record<string, unknown>;

function cleanLimits(v: unknown): CmaModelLimit[] {
  return (Array.isArray(v) ? v.slice(0, 8) : [])
    .map((x) => {
      const o = (x || {}) as O;
      return { name: t(o.name, 20) || "Limit", amount: n(o.amount, 0), ...(o.whr ? { whr: true } : {}) };
    });
}

/** Validate a model uploaded by the worker. */
export function cleanModel(v: unknown): CmaModel | null {
  if (!v || typeof v !== "object") return null;
  const o = v as O;
  const keys: (keyof CmaModelYear)[] = [
    "sales", "ebitda", "dep", "intWc", "intTl", "pat", "drawings", "minDrawings", "principal", "nw", "quasi", "usl", "tlLt", "otherTl",
    "netBlock", "nca", "inventory", "whrStock", "receivables", "otherCa", "cash", "bank", "creditors", "cmtl", "otherCl",
  ];
  const years = (Array.isArray(o.years) ? o.years.slice(0, 10) : []).map((y) => {
    const yo = (y || {}) as O;
    const out = { label: t(yo.label, 24) } as CmaModelYear;
    for (const k of keys) (out as unknown as Record<string, number>)[k] = n(yo[k]);
    return out;
  });
  if (years.length === 0) return null;
  return {
    method: o.method === "mpbf2" ? "mpbf2" : "fbf",
    business: o.business === "manufacturer" || o.business === "service" ? o.business : "trader",
    stockMargin: n(o.stockMargin, 0, 90) || 25,
    debtorMargin: n(o.debtorMargin, 0, 90) || 25,
    whrMargin: n(o.whrMargin, 0, 90) || 25,
    credMinDays: n(o.credMinDays, 0, 365),
    credMaxDays: n(o.credMaxDays, 0, 365),
    limits: cleanLimits(o.limits),
    years,
    ...(t(o.note, 500) ? { note: t(o.note, 500) } : {}),
  };
}

/** Validate a scenario sent by the officer. */
export function cleanScenario(v: unknown, m: CmaModel): CmaScenario | null {
  if (!v || typeof v !== "object") return null;
  const o = v as O;
  const lim = cleanLimits(o.limits);
  return {
    name: t(o.name, 40) || "Scenario",
    funds: n(o.funds, 0, 100000),
    fundsAs: o.fundsAs === "quasi" ? "quasi" : "capital",
    ncaSold: n(o.ncaSold, 0, 100000),
    drawingsPct: o.drawingsPct === -1 ? -1 : n(o.drawingsPct, 0, 100),
    stockMargin: n(o.stockMargin, 0, 90),
    debtorMargin: n(o.debtorMargin, 0, 90),
    whrMargin: n(o.whrMargin, 0, 90),
    limits: lim.length ? lim : m.limits,
    sales: m.years.map((_, i) => (Array.isArray(o.sales) ? n(o.sales[i], 0) : 0)),
    useFunds: o.useFunds === "cash" ? "cash" : "creditors",
  };
}
