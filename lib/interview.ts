import questionsFile from "@/data/interview/questions.json";
import banksFile from "@/data/interview/banks.json";
import changesFile from "@/data/interview/changes.json";

/**
 * Interview prep (/interview-prep): promotion-interview questions with full
 * explanations, and bank results compared with peers.
 *
 * Content lives in data/interview/*.json. Validate every edit with
 * `node scripts/validate-interview.js`. See data/interview/README.md.
 */
export type InterviewTopic = "credit" | "ecl" | "capital" | "risk" | "performance" | "developments" | "compliance" | "digital" | "forex" | "schemes" | "treasury" | "vigilance" | "leadership";

export type InterviewQuestion = {
  id: string;
  topic: InterviewTopic;
  scales: number[]; // scale being interviewed for, 1-5
  q: string;
  options: { t: string; why: string; ok: boolean }[];
  detail: string[];
  say: string;
  followUps: { q: string; a: string }[];
  sources: { name: string; url: string }[];
  usesBankData?: boolean; // figures come from the bank comparison pages
};

export type MetricKey =
  | "netProfit" | "nii" | "operatingProfit" | "nim" | "roa" | "roe" | "costToIncome" | "gnpa"
  | "nnpa" | "pcr" | "casa" | "crar" | "cet1" | "advances" | "deposits" | "cdRatio";

export type InterviewBank = {
  id: string;
  name: string;
  group: "psb" | "private";
  metrics: Record<MetricKey, { now: number | null; yearAgo: number | null }>;
  highlights: string[];
  notes: string[];
  sources: { name: string; url: string; primary: boolean }[];
};

export const QUESTIONS = questionsFile.questions as InterviewQuestion[];
export const BANKS = banksFile.banks as InterviewBank[];
export const BANKS_META = {
  quarterEnded: banksFile.quarterEnded,
  yearAgo: banksFile.yearAgo,
  nextUpdate: banksFile.nextUpdate,
};
export const CHANGES = changesFile.groups;
export const CHECKED_ON = questionsFile.checkedOn;

export const TOPICS: { id: InterviewTopic; name: string }[] = [
  { id: "credit", name: "Credit and recovery" },
  { id: "ecl", name: "ECL and Ind AS" },
  { id: "capital", name: "Basel and capital" },
  { id: "risk", name: "Risk and liquidity" },
  { id: "performance", name: "Bank performance" },
  { id: "developments", name: "Last 12 months" },
  { id: "compliance", name: "KYC and compliance" },
  { id: "digital", name: "Digital and cyber security" },
  { id: "forex", name: "Foreign exchange and trade" },
  { id: "schemes", name: "Farm loans and schemes" },
  { id: "treasury", name: "Treasury and economy" },
  { id: "vigilance", name: "Vigilance and staff matters" },
  { id: "leadership", name: "Situations and leadership" },
];

export const SCALES = [
  { s: 1, name: "Scale I", sub: "Clerk to officer" },
  { s: 2, name: "Scale II", sub: "Manager" },
  { s: 3, name: "Scale III", sub: "Senior Manager" },
  { s: 4, name: "Scale IV", sub: "Chief Manager" },
  { s: 5, name: "Scale V", sub: "Assistant General Manager" },
];

export type Metric = {
  key: MetricKey;
  name: string;
  unit: "cr" | "%";
  better?: "high" | "low"; // absent: neither direction is clearly better
  what: string;
};

export const METRICS: Metric[] = [
  { key: "netProfit", name: "Net profit", unit: "cr", better: "high", what: "What is left after costs, provisions and tax." },
  { key: "operatingProfit", name: "Operating profit", unit: "cr", better: "high", what: "Profit before provisions and tax." },
  { key: "nii", name: "Net interest income", unit: "cr", better: "high", what: "Interest earned minus interest paid." },
  { key: "advances", name: "Gross advances", unit: "cr", better: "high", what: "Total loans given." },
  { key: "deposits", name: "Total deposits", unit: "cr", better: "high", what: "Money placed by customers." },
  { key: "nim", name: "Net interest margin", unit: "%", better: "high", what: "Net interest income as a share of earning assets." },
  { key: "roa", name: "Return on assets", unit: "%", better: "high", what: "Yearly profit for every ₹100 of assets." },
  { key: "roe", name: "Return on equity", unit: "%", better: "high", what: "Yearly profit for every ₹100 of owners' money." },
  { key: "costToIncome", name: "Cost to income", unit: "%", better: "low", what: "Operating cost for every ₹100 earned." },
  { key: "gnpa", name: "Gross NPA", unit: "%", better: "low", what: "Bad loans as a share of all loans." },
  { key: "nnpa", name: "Net NPA", unit: "%", better: "low", what: "Bad loans left after provisions." },
  { key: "pcr", name: "Provision coverage", unit: "%", better: "high", what: "Share of bad loans already provided for." },
  { key: "casa", name: "CASA share", unit: "%", better: "high", what: "Low-cost current and savings deposits." },
  { key: "crar", name: "Capital adequacy (CRAR)", unit: "%", better: "high", what: "Total capital against risk-weighted assets." },
  { key: "cet1", name: "CET1", unit: "%", better: "high", what: "The strongest part of capital." },
  { key: "cdRatio", name: "Credit-deposit ratio", unit: "%", what: "Loans for every ₹100 of deposits." },
];

export const scaleName = (s: number) => SCALES.find((x) => x.s === s)?.name ?? "";
export const topicName = (t: InterviewTopic) => TOPICS.find((x) => x.id === t)?.name ?? "";
export const getQuestion = (id: string) => QUESTIONS.find((q) => q.id === id) ?? null;
export const getBank = (id: string) => BANKS.find((b) => b.id === id) ?? null;

/** "Scale II to IV", "All scales" */
export function scaleRange(scales: number[]): string {
  const s = [...scales].sort((a, b) => a - b);
  if (s.length === 5) return "All scales";
  if (s.length === 1) return scaleName(s[0]);
  return `${scaleName(s[0])} to ${scaleName(s[s.length - 1]).replace("Scale ", "")}`;
}

export function formatMetric(v: number | null, unit: "cr" | "%"): string {
  if (v === null) return "Not found";
  if (unit === "%") return `${v.toFixed(2)}%`;
  const n = Math.round(Math.abs(v)).toLocaleString("en-IN");
  return `${v < 0 ? "Loss of " : ""}₹${n} cr`;
}

/** Change on the year: percentage growth for amounts, percentage points for ratios. */
export function changeText(m: { now: number | null; yearAgo: number | null }, unit: "cr" | "%"): string | null {
  if (m.now === null || m.yearAgo === null) return null;
  if (unit === "%") {
    const d = Math.round((m.now - m.yearAgo) * 100) / 100;
    return d === 0 ? "No change" : `${d > 0 ? "Up" : "Down"} ${Math.abs(d).toFixed(2)} points`;
  }
  if (m.yearAgo <= 0) return null;
  const p = (m.now / m.yearAgo - 1) * 100;
  return `${p >= 0 ? "Up" : "Down"} ${Math.abs(p).toFixed(1)}%`;
}

/** Middle value (median) of a group, leaving out missing figures. */
export function middle(key: MetricKey, group: "psb" | "private", except?: string): number | null {
  const v = BANKS.filter((b) => b.group === group && b.id !== except)
    .map((b) => b.metrics[key].now)
    .filter((x): x is number => x !== null)
    .sort((a, b) => a - b);
  if (v.length < 3) return null;
  const mid = Math.floor(v.length / 2);
  return v.length % 2 ? v[mid] : (v[mid - 1] + v[mid]) / 2;
}

/** A spoken answer to "tell us about your bank", built only from figures we hold. */
export function bankAnswer(b: InterviewBank): string[] {
  const m = b.metrics;
  const out: string[] = [];
  const profitGrowth = changeText(m.netProfit, "cr");
  if (m.netProfit.now !== null)
    out.push(
      profitGrowth
        ? `Our net profit for the ${BANKS_META.quarterEnded} quarter was ${formatMetric(m.netProfit.now, "cr")}, ${profitGrowth.toLowerCase()} on the year.`
        : `Our net profit for the ${BANKS_META.quarterEnded} quarter was ${formatMetric(m.netProfit.now, "cr")}, against ${m.netProfit.yearAgo !== null && m.netProfit.yearAgo < 0 ? "a loss" : "a lower figure"} a year earlier.`
    );
  const adv = changeText(m.advances, "cr");
  const dep = changeText(m.deposits, "cr");
  if (adv && dep) out.push(`Advances were ${adv.toLowerCase()} and deposits ${dep.toLowerCase()}.`);
  else if (dep) out.push(`Deposits were ${dep.toLowerCase()}.`);
  if (m.nim.now !== null)
    out.push(`Net interest margin was ${m.nim.now.toFixed(2)}%${m.nim.yearAgo !== null ? `, against ${m.nim.yearAgo.toFixed(2)}% a year earlier` : ""}.`);
  if (m.gnpa.now !== null && m.nnpa.now !== null)
    out.push(
      `Gross NPA was ${m.gnpa.now.toFixed(2)}%${m.gnpa.yearAgo !== null ? `, from ${m.gnpa.yearAgo.toFixed(2)}%` : ""}, and net NPA ${m.nnpa.now.toFixed(2)}%.`
    );
  if (m.crar.now !== null) out.push(`Capital adequacy was ${m.crar.now.toFixed(2)}%, above the 11.5% minimum with the buffer.`);
  return out;
}

/** One strength and one point to watch, against the middle public and private bank. */
export function strengthAndWatch(b: InterviewBank): { strength: string | null; watch: string | null } {
  // Coverage is left out (banks define it differently), as are rupee amounts (size, not quality).
  const keys: MetricKey[] = ["roa", "costToIncome", "gnpa", "nim", "casa", "cet1"];
  const scored = keys
    .map((k) => {
      const def = METRICS.find((x) => x.key === k)!;
      const mid = middle(k, b.group, b.id);
      const now = b.metrics[k].now;
      if (mid === null || now === null) return null;
      const gap = ((now - mid) / mid) * (def.better === "low" ? -1 : 1);
      return { def, mid, now, gap };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, c) => c.gap - a.gap);
  const peers = b.group === "psb" ? "public sector bank" : "private bank";
  const line = (x: (typeof scored)[number]) =>
    `${x.def.name} of ${x.now.toFixed(2)}%, against ${x.mid.toFixed(2)}% at the middle ${peers} in this list.`;
  const top = scored[0];
  const low = scored[scored.length - 1];
  return { strength: top && top.gap > 0.02 ? line(top) : null, watch: low && low.gap < -0.02 ? line(low) : null };
}
