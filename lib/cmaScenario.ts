/**
 * CMA what-if scenarios (2026-12-31).
 *
 * After preparing a CMA, the scheduled run uploads a small "model": the
 * year-wise figures of the estimated and projected years. On /cma the officer
 * changes the levers (promoter funds, non-current assets sold, drawings,
 * margins, limits, accepted sales, holding levels, profit margin, WC interest
 * rate, and the terms of a new term loan) and this file recalculates the
 * assessment, drawing power and ratios in the browser, as many times as they
 * like. A chosen scenario goes back to the queue and the next run rebuilds the
 * CMA with it. Pure arithmetic: no server or AI calls. Amounts in Rs lakh.
 *
 * Both assessment methods are worked out every time: Union Bank format (FBF,
 * first method; current ratio 1.17; TOL/TNW 5 traders / 4 others) and the
 * general format (MPBF II, second method; current ratio 1.25; TOL/TNW 4).
 *
 * The recalculation is a quick estimate on top of the prepared CMA: the
 * prepared figures stay the base, and each lever moves them the way the
 * runbook does (funds first pay creditors down to the floor, then sit as
 * cash; a funding gap is carried by creditors up to the cap, beyond that it
 * shows as negative cash). The final CMA rebuilt by the run is the record.
 */

export interface CmaModelYear {
  label: string; // "FY27 EST."
  end?: string; // "YYYY-MM" balance-sheet month (needed for new term-loan levers)
  sales: number;
  ebitda: number; // operating profit before interest and depreciation
  dep: number;
  intWc: number; // interest on WC limits
  intTl: number; // interest on term loans (all, incl. new)
  pat: number;
  drawings: number; // drawings / withdrawals in the year
  minDrawings: number; // already drawn (e.g. provisional months), cannot be undone
  principal: number; // term-loan principal repaid in the year (all, incl. new)
  nw: number; // tangible net worth (capital)
  quasi: number; // unsecured loans treated as quasi equity
  usl: number; // other unsecured loans (term liabilities)
  tlLt: number; // term loans: long-term part (all, incl. new)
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
  cmtl: number; // term-loan instalments due within a year (all, incl. new)
  otherCl: number;
}
export interface CmaModelLimit {
  name: string; // "CC", "EPC", "WHR"
  amount: number;
  whr?: boolean; // drawn only against warehouse stock
}
/** A new term loan in the proposal, with the terms the CMA was built on. */
export interface CmaTl {
  name: string;
  amount: number;
  rate: number; // % p.a.
  tenorMonths: number; // incl. moratorium
  moratoriumMonths: number;
  repayment: "fixed" | "emi";
  firstMonth: string; // "YYYY-MM": first month (of moratorium, or of repayment if none)
}
export interface CmaModel {
  method: "fbf" | "mpbf2"; // format chosen by the officer: "fbf" = Union Bank format
  business: "trader" | "manufacturer" | "service";
  stockMargin: number; // %
  debtorMargin: number; // %
  whrMargin: number; // %
  wcRate?: number; // % p.a. WC interest rate the CMA used (default 10)
  auditedPat?: number; // PAT of the latest audited year: projected PAT must be above it (pilot owner's default)
  credMinDays: number; // floor for creditors (days of cost of sales) when funds pay them down
  credMaxDays: number; // cap for creditors when they carry a funding gap
  limits: CmaModelLimit[];
  newTl?: CmaTl[]; // new term loans in the proposal (terms the CMA used)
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
  // Added 31-Dec-26 (optional: older saved scenarios lack them)
  stockDays?: number; // trading stock, days of cost of sales; 0 = as in the CMA
  debtorDays?: number; // receivables, days of sales; 0 = as in the CMA
  creditorDays?: number; // creditors fixed at this level (cash absorbs the rest); 0 = balancing as in the CMA
  ebitdaPct?: number; // EBITDA % of sales, all years; 0 = as in the CMA
  wcRate?: number; // WC interest rate % p.a.; 0 = as in the CMA
  tl?: CmaTl[]; // new term-loan terms (same order as model.newTl)
  sentAt?: string; // when sent for the final CMA
  appliedAt?: string; // when the run uploaded a CMA built with it
}

export type CmaFormat = "fbf" | "mpbf2";
export interface CmaYearResult {
  label: string;
  sales: number;
  ebitda: number;
  pat: number;
  nw: number;
  inventory: number;
  whrStock: number;
  receivables: number;
  creditors: number;
  cash: number;
  bank: number;
  tl: number; // term loans outstanding (long-term part + CMTL)
  nwc: number;
  wcg: number;
  fbf: number; // first method (Union Bank format)
  mpbf2: number; // second method (general format)
  dp: number;
  cr: number;
  tolTnw: number;
  tolTnwQuasi: number;
  iscr: number;
  dscr: number | null;
  stockDays: number;
  debtorDays: number;
  creditorDays: number;
}
export interface CmaCheck {
  key: "assess" | "dp" | "cr" | "tol" | "iscr" | "dscr" | "pat" | "cash";
  name: string;
  norm: string;
  ok: boolean;
  detail: string;
}
export interface CmaResult {
  years: CmaYearResult[];
  checks: Record<CmaFormat, CmaCheck[]>;
  allOk: Record<CmaFormat, boolean>;
  limitTotal: number;
}

const r2 = (x: number) => Math.round(x * 100) / 100;
const sum = (a: number[]) => a.reduce((s, x) => s + x, 0);

export function baseScenario(m: CmaModel): CmaScenario {
  const y0 = m.years[0];
  const pct = y0 && y0.pat > 0 ? Math.round((y0.drawings / y0.pat) * 1000) / 10 : -1;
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
    stockDays: 0,
    debtorDays: 0,
    creditorDays: 0,
    ebitdaPct: 0,
    wcRate: 0,
    tl: (m.newTl || []).map((x) => ({ ...x })),
  };
}

export const crNorm = (f: CmaFormat) => (f === "fbf" ? 1.17 : 1.25);
export const tolNorm = (m: CmaModel, f: CmaFormat) => (f === "fbf" ? (m.business === "trader" ? 5 : 4) : 4);
export const FORMAT_NAME: Record<CmaFormat, string> = { fbf: "Union Bank format (FBF)", mpbf2: "General format (MPBF II)" };

// ── Term-loan schedule (same method as the worker's loan_schedule.py) ──
const mIndex = (ym: string) => {
  const [y, mo] = ym.split("-").map(Number);
  return y * 12 + (mo - 1);
};
export interface TlYear {
  interest: number; // in the financial year ending at `end`
  principal: number;
  balance: number; // at `end`
  cmtl: number; // principal due in the 12 months after `end`
}
/** Year-wise interest, principal, balance and CMTL of one loan at the given balance-sheet months. */
export function tlSchedule(l: CmaTl, ends: string[]): TlYear[] {
  const start = /^\d{4}-\d{2}$/.test(l.firstMonth) ? mIndex(l.firstMonth) : NaN;
  const out = ends.map(() => ({ interest: 0, principal: 0, balance: 0, cmtl: 0 }));
  if (!Number.isFinite(start) || l.amount <= 0 || l.tenorMonths <= 0) return out;
  const r = l.rate / 1200;
  const mor = Math.min(l.moratoriumMonths, l.tenorMonths - 1);
  const n = l.tenorMonths - mor;
  const emi = r > 0 ? (l.amount * r) / (1 - Math.pow(1 + r, -n)) : l.amount / n;
  const fixed = l.amount / n;
  const rows: { m: number; int: number; prin: number; bal: number }[] = [];
  let bal = l.amount;
  for (let k = 0; k < l.tenorMonths && bal > 1e-6; k++) {
    const int = bal * r;
    const prin = k < mor ? 0 : Math.min(bal, l.repayment === "emi" ? emi - int : fixed);
    bal -= prin;
    rows.push({ m: start + k, int, prin, bal });
  }
  const endIdx = ends.map((e) => (/^\d{4}-\d{2}$/.test(e) ? mIndex(e) : NaN));
  endIdx.forEach((e, i) => {
    if (!Number.isFinite(e)) return;
    const prevEnd = i > 0 && Number.isFinite(endIdx[i - 1]) ? endIdx[i - 1] : e - 12;
    for (const row of rows) {
      if (row.m > prevEnd && row.m <= e) {
        out[i].interest += row.int;
        out[i].principal += row.prin;
      }
      if (row.m > e && row.m <= e + 12) out[i].cmtl += row.prin;
    }
    const last = rows.filter((row) => row.m <= e).pop();
    out[i].balance = e < start ? 0 : last ? last.bal : l.amount;
    if (e < start) out[i].balance = 0;
  });
  return out;
}

/** Recalculate every year for a scenario, for both formats. */
export function runScenario(m: CmaModel, s: CmaScenario): CmaResult {
  const baseWhrLimit = sum(m.limits.filter((l) => l.whr).map((l) => l.amount));
  const newWhrLimit = sum(s.limits.filter((l) => l.whr).map((l) => Math.max(0, l.amount)));
  const limitTotal = sum(s.limits.map((l) => Math.max(0, l.amount)));
  const baseRate = m.wcRate || 10;
  const rate = s.wcRate && s.wcRate > 0 ? s.wcRate : baseRate;
  // New term loans: difference between the scenario's terms and the CMA's, year by year.
  const ends = m.years.map((y) => y.end || "");
  const tlDelta = m.years.map(() => ({ interest: 0, principal: 0, balance: 0, cmtl: 0 }));
  (m.newTl || []).forEach((base, j) => {
    const sc = s.tl?.[j];
    if (!sc || !ends.every(Boolean)) return;
    const a = tlSchedule(base, ends);
    const b = tlSchedule({ ...base, ...sc, firstMonth: base.firstMonth, name: base.name }, ends);
    a.forEach((x, i) => {
      tlDelta[i].interest += b[i].interest - x.interest;
      tlDelta[i].principal += b[i].principal - x.principal;
      tlDelta[i].balance += b[i].balance - x.balance;
      tlDelta[i].cmtl += b[i].cmtl - x.cmtl;
    });
  });
  let retained = 0; // extra profit kept in the business, cumulative
  const years: CmaYearResult[] = [];
  m.years.forEach((y, i) => {
    const sales = s.sales[i] > 0 ? s.sales[i] : y.sales;
    const k = y.sales > 0 ? sales / y.sales : 1;
    const ebitda = s.ebitdaPct && s.ebitdaPct > 0 ? (sales * s.ebitdaPct) / 100 : y.ebitda * k;
    const bank = limitTotal;
    const intWc = (y.bank > 0 ? (y.intWc * bank) / y.bank : y.intWc) * (rate / baseRate);
    const intTl = y.intTl + tlDelta[i].interest;
    const principal = y.principal + tlDelta[i].principal;
    const cmtl = y.cmtl + tlDelta[i].cmtl;
    const tlLt = y.tlLt + (tlDelta[i].balance - tlDelta[i].cmtl);
    const pat = y.pat + (ebitda - y.ebitda) - (intWc - y.intWc) - (intTl - y.intTl);
    const drawings =
      s.drawingsPct >= 0
        ? Math.max(y.minDrawings, (Math.max(0, pat) * s.drawingsPct) / 100)
        : y.drawings + Math.max(0, pat - y.pat) * (y.pat > 0 ? y.drawings / y.pat : 0);
    retained += pat - y.pat - (drawings - y.drawings);
    const nw = y.nw + retained + (s.fundsAs === "capital" ? s.funds : 0);
    const quasi = y.quasi + (s.fundsAs === "quasi" ? s.funds : 0);
    const cost = Math.max(1e-9, sales - ebitda);
    const baseCost = Math.max(1e-9, y.sales - y.ebitda);
    // Stock: trading part at the CMA's (or the scenario's) days; WHR stock follows the WHR limit and its margin.
    const whrStock = newWhrLimit > 0 ? newWhrLimit / (1 - Math.min(90, s.whrMargin) / 100) : baseWhrLimit > 0 ? 0 : y.whrStock;
    const baseStockDays = ((y.inventory - y.whrStock) / baseCost) * 365;
    const stockDays = s.stockDays && s.stockDays > 0 ? s.stockDays : baseStockDays;
    const trading = (cost * stockDays) / 365;
    const inventory = trading + whrStock;
    const baseDebtorDays = y.sales > 0 ? (y.receivables / y.sales) * 365 : 0;
    const debtorDays = s.debtorDays && s.debtorDays > 0 ? s.debtorDays : baseDebtorDays;
    const receivables = (sales * debtorDays) / 365;
    const otherCa = y.otherCa * k;
    const nca = Math.max(0, y.nca - s.ncaSold);
    // Balance: cash - creditors = liabilities (other than creditors) - assets (other than cash).
    const liabEx = nw + quasi + y.usl + tlLt + y.otherTl + bank + cmtl + y.otherCl;
    const assetEx = y.netBlock + nca + inventory + receivables + otherCa;
    const d = liabEx - assetEx;
    const target = y.cash * k; // working cash balance of the CMA
    let creditors: number;
    let cash: number;
    if (s.creditorDays && s.creditorDays > 0) {
      creditors = (cost * s.creditorDays) / 365; // fixed by the officer; cash takes the rest
      cash = d + creditors;
    } else {
      const floor = Math.min(y.creditors * k, (cost * m.credMinDays) / 365);
      const cap = Math.max(y.creditors * k, (cost * m.credMaxDays) / 365);
      creditors = y.creditors * k; // holding level of the CMA
      cash = d + creditors;
      if (cash > target && s.useFunds === "creditors") {
        const pay = Math.min(cash - target, Math.max(0, creditors - floor)); // pay suppliers faster first
        creditors -= pay;
        cash -= pay;
      } else if (cash < target) {
        const take = Math.min(target - cash, Math.max(0, cap - creditors)); // creditors carry a gap up to the cap
        creditors += take;
        cash += take;
      }
    }
    const ca = inventory + receivables + otherCa + cash;
    const cl = bank + creditors + cmtl + y.otherCl;
    const nwc = ca - cl;
    const wcg = ca - (cl - bank);
    const paid = Math.max(0, inventory - creditors);
    const whrPart = Math.min(whrStock, paid);
    const dp = whrPart * (1 - s.whrMargin / 100) + (paid - whrPart) * (1 - s.stockMargin / 100) + receivables * (1 - s.debtorMargin / 100);
    const tol = cl + tlLt + y.otherTl + y.usl + quasi;
    const dscrDen = principal + intTl;
    years.push({
      label: y.label,
      sales: r2(sales),
      ebitda: r2(ebitda),
      pat: r2(pat),
      nw: r2(nw),
      inventory: r2(inventory),
      whrStock: r2(whrStock),
      receivables: r2(receivables),
      creditors: r2(creditors),
      cash: r2(cash),
      bank: r2(bank),
      tl: r2(tlLt + cmtl),
      nwc: r2(nwc),
      wcg: r2(wcg),
      fbf: r2(wcg - Math.max(0.25 * wcg, nwc)), // WCG - higher of (25% of WCG, NWC)
      mpbf2: r2(wcg - Math.max(0.25 * ca, nwc)), // as the CMA template: WCG - higher of (25% of total current assets, NWC)
      dp: r2(dp),
      cr: cl > 0 ? r2(ca / cl) : 0,
      tolTnw: nw > 0 ? r2(tol / nw) : 99,
      tolTnwQuasi: nw + quasi > 0 ? r2((tol - quasi) / (nw + quasi)) : 99,
      iscr: intWc + intTl > 0 ? r2(ebitda / (intWc + intTl)) : 99,
      dscr: dscrDen > 0.01 ? r2((pat + y.dep + intTl) / dscrDen) : null,
      stockDays: r2(stockDays),
      debtorDays: r2(debtorDays),
      creditorDays: r2((creditors / cost) * 365),
    });
  });
  const checks = { fbf: makeChecks(m, years, "fbf"), mpbf2: makeChecks(m, years, "mpbf2") };
  return { years, checks, allOk: { fbf: checks.fbf.every((c) => c.ok), mpbf2: checks.mpbf2.every((c) => c.ok) }, limitTotal };
}

function makeChecks(m: CmaModel, years: CmaYearResult[], f: CmaFormat): CmaCheck[] {
  // Assessment years: the first two; DSCR and cash over all years.
  const ay = years.slice(0, 2);
  const fmt = (v: number) => v.toLocaleString("en-IN", { maximumFractionDigits: 0 });
  const fmt2 = (v: number) => v.toFixed(2);
  const ds = years.map((y) => y.dscr).filter((x): x is number => x !== null);
  const assessed = (y: CmaYearResult) => (f === "fbf" ? y.fbf : y.mpbf2);
  return [
    {
      key: "assess",
      name: f === "fbf" ? "Assessed bank finance (FBF)" : "MPBF (second method)",
      norm: "≥ limits",
      ok: ay.every((y) => assessed(y) >= y.bank - 0.5),
      detail: ay.map((y) => `${y.label}: ${fmt(assessed(y))}`).join(" · "),
    },
    { key: "dp", name: "Drawing power", norm: "≥ limits", ok: ay.every((y) => y.dp >= y.bank - 0.5), detail: ay.map((y) => `${y.label}: ${fmt(y.dp)}`).join(" · ") },
    { key: "cr", name: "Current ratio", norm: `≥ ${crNorm(f)}`, ok: ay.every((y) => y.cr >= crNorm(f) - 0.005), detail: ay.map((y) => `${y.label}: ${fmt2(y.cr)}`).join(" · ") },
    {
      key: "tol",
      name: "TOL/TNW (with quasi equity)",
      norm: `≤ ${tolNorm(m, f)}`,
      ok: ay.every((y) => y.tolTnwQuasi <= tolNorm(m, f) + 0.005),
      detail: ay.map((y) => `${y.label}: ${fmt2(y.tolTnwQuasi)}`).join(" · "),
    },
    { key: "iscr", name: "Interest cover (ISCR)", norm: "≥ 2", ok: ay.every((y) => y.iscr >= 1.995), detail: ay.map((y) => `${y.label}: ${fmt2(y.iscr)}`).join(" · ") },
    {
      key: "dscr",
      name: "DSCR (term loans)",
      norm: "avg ≥ 1.5, min ≥ 1.25",
      ok: ds.length === 0 || (sum(ds) / ds.length >= 1.495 && Math.min(...ds) >= 1.245),
      detail: ds.length ? `avg ${fmt2(sum(ds) / ds.length)}, min ${fmt2(Math.min(...ds))}` : "no term loans",
    },
    {
      // Pilot owner's default (31-Dec-26): every projected PAT above the latest audited PAT, and not
      // falling from one projected year to the next (2% tolerance). Positive in any case.
      key: "pat",
      name: "Profit after tax",
      norm: m.auditedPat !== undefined ? `above last audited (${fmt(m.auditedPat)}), not falling` : "positive, not falling",
      ok: years.every((y, i) => y.pat > Math.max(0, m.auditedPat ?? 0) && (i === 0 || y.pat >= years[i - 1].pat * 0.98)),
      detail: years.map((y) => `${y.label}: ${fmt(y.pat)}`).join(" · "),
    },
    { key: "cash", name: "Cash", norm: "not negative", ok: years.every((y) => y.cash >= -0.5), detail: years.map((y) => `${y.label}: ${fmt(y.cash)}`).join(" · ") },
  ];
}

/**
 * Smallest promoter funds (or non-current assets sold, which work the same way)
 * that make the assessment (for the given format), drawing power and cash meet
 * the limits, with the scenario's other levers. Funds go to creditors first.
 * null if not reachable.
 */
export function minFunds(m: CmaModel, s: CmaScenario, f: CmaFormat = m.method): number | null {
  const meets = (x: number) =>
    runScenario(m, { ...s, funds: x, useFunds: "creditors" })
      .checks[f].filter((c) => c.key === "assess" || c.key === "dp" || c.key === "cash")
      .every((c) => c.ok);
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
const ym = (v: unknown) => (typeof v === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(v) ? v : "");
type O = Record<string, unknown>;

function cleanLimits(v: unknown): CmaModelLimit[] {
  return (Array.isArray(v) ? v.slice(0, 8) : []).map((x) => {
    const o = (x || {}) as O;
    return { name: t(o.name, 20) || "Limit", amount: n(o.amount, 0), ...(o.whr ? { whr: true } : {}) };
  });
}
function cleanTl(v: unknown): CmaTl[] {
  return (Array.isArray(v) ? v.slice(0, 6) : []).map((x, i) => {
    const o = (x || {}) as O;
    return {
      name: t(o.name, 30) || `Term loan ${i + 1}`,
      amount: n(o.amount, 0),
      rate: n(o.rate, 0, 40),
      tenorMonths: Math.round(n(o.tenorMonths, 1, 360)),
      moratoriumMonths: Math.round(n(o.moratoriumMonths, 0, 60)),
      repayment: o.repayment === "emi" ? "emi" : "fixed",
      firstMonth: ym(o.firstMonth),
    };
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
  const years = (Array.isArray(o.years) ? o.years.slice(0, 12) : []).map((y) => {
    const yo = (y || {}) as O;
    const out = { label: t(yo.label, 24) } as CmaModelYear;
    if (ym(yo.end)) out.end = ym(yo.end);
    for (const k of keys) (out as unknown as Record<string, number>)[k] = n(yo[k]);
    return out;
  });
  if (years.length === 0) return null;
  const newTl = cleanTl(o.newTl).filter((x) => x.amount > 0 && x.firstMonth);
  return {
    method: o.method === "mpbf2" ? "mpbf2" : "fbf",
    business: o.business === "manufacturer" || o.business === "service" ? o.business : "trader",
    stockMargin: n(o.stockMargin, 0, 90) || 25,
    debtorMargin: n(o.debtorMargin, 0, 90) || 25,
    whrMargin: n(o.whrMargin, 0, 90) || 25,
    ...(n(o.wcRate, 0, 40) ? { wcRate: n(o.wcRate, 0, 40) } : {}),
    ...(o.auditedPat !== undefined && o.auditedPat !== null && o.auditedPat !== "" ? { auditedPat: n(o.auditedPat) } : {}),
    credMinDays: n(o.credMinDays, 0, 365),
    credMaxDays: n(o.credMaxDays, 0, 365),
    limits: cleanLimits(o.limits),
    ...(newTl.length ? { newTl } : {}),
    years,
    ...(t(o.note, 500) ? { note: t(o.note, 500) } : {}),
  };
}

/** Validate a scenario sent by the officer. */
export function cleanScenario(v: unknown, m: CmaModel): CmaScenario | null {
  if (!v || typeof v !== "object") return null;
  const o = v as O;
  const lim = cleanLimits(o.limits);
  const tl = cleanTl(o.tl).map((x, i) => ({ ...x, name: m.newTl?.[i]?.name || x.name, firstMonth: m.newTl?.[i]?.firstMonth || x.firstMonth }));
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
    stockDays: n(o.stockDays, 0, 720),
    debtorDays: n(o.debtorDays, 0, 720),
    creditorDays: n(o.creditorDays, 0, 720),
    ebitdaPct: n(o.ebitdaPct, 0, 60),
    wcRate: n(o.wcRate, 0, 40),
    ...(m.newTl?.length ? { tl: tl.slice(0, m.newTl.length) } : {}),
  };
}
