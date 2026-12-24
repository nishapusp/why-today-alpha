#!/usr/bin/env node
// Checks data/interview/*.json. Run after every edit: node scripts/validate-interview.js
const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "data", "interview");
const read = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
const { questions } = read("questions.json");
const { banks } = read("banks.json");
const errs = [];
const TOPICS = ["credit", "ecl", "capital", "risk", "performance", "developments", "compliance", "digital", "forex", "schemes", "treasury", "vigilance", "leadership"];
const https = (u) => { try { return new URL(u).protocol === "https:"; } catch { return false; } };
const ids = new Set();
for (const q of questions) {
  const e = (m) => errs.push(`${q.id}: ${m}`);
  if (!/^[a-z0-9-]{3,60}$/.test(q.id) || ids.has(q.id)) e("bad or duplicate id");
  ids.add(q.id);
  if (!TOPICS.includes(q.topic)) e("unknown topic");
  if (!q.scales.length || q.scales.some((s) => ![1, 2, 3, 4, 5].includes(s))) e("scales must be 1-5");
  if (q.options.length < 4 || q.options.length > 5) e("needs 4-5 options");
  if (q.options.filter((o) => o.ok).length !== 1) e("needs exactly one right option");
  if (q.options.some((o) => !o.t || !o.why)) e("every option needs text and a reason");
  if (q.detail.length < 2 || !q.say || q.followUps.length < 2) e("needs detail, a spoken answer and 2 follow-ups");
  if (q.sources.some((s) => !https(s.url))) e("source links must be https");
}
const longest = questions.filter((q) => {
  const right = q.options.find((o) => o.ok);
  return right && q.options.every((o) => o.t.length <= right.t.length);
}).length;
if (longest > questions.length / 2) errs.push(`the right option is the longest in ${longest} of ${questions.length} questions, which gives it away`);
for (const g of read("changes.json").groups)
  for (const c of g.items) {
    if (!ids.has(c.question)) errs.push(`changes: "${c.title}" links to a missing question`);
    if (!https(c.source.url)) errs.push(`changes: "${c.title}" needs an https source`);
  }
for (const b of banks) {
  const m = b.metrics;
  const e = (t) => errs.push(`${b.id}: ${t}`);
  for (const t of ["now", "yearAgo"]) {
    if (m.gnpa[t] != null && m.nnpa[t] != null && m.nnpa[t] >= m.gnpa[t]) e(`net NPA is not below gross NPA (${t})`);
    if (m.cet1[t] != null && m.crar[t] != null && m.cet1[t] >= m.crar[t]) e(`CET1 is not below CRAR (${t})`);
    if (m.operatingProfit[t] != null && m.netProfit[t] > m.operatingProfit[t]) e(`net profit above operating profit (${t})`);
  }
  if (!b.sources.length || b.sources.some((s) => !https(s.url))) e("needs https sources");
}
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
const n = (s) => questions.filter((q) => q.scales.includes(s)).length;
console.log(`✓ ${questions.length} questions (by scale I-V: ${[1, 2, 3, 4, 5].map(n).join(", ")}), ${banks.length} banks`);
