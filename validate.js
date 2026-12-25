#!/usr/bin/env node
// Validates a reviewed edition (review/edition.json) against the base edition it was made from.
// usage: node validate.js review/edition.json [base-edition.json]
const fs = require("fs");
const CATS = ["Banking", "Economy", "Technology", "World", "Policy", "Corporate", "IPO", "Startups", "AI"];
const SENT = ["positive", "caution", "critical", "neutral"];
const REQ = ["headline", "slug", "category", "summary", "quickRead", "whatHappened", "whyToday", "whyCare", "whatNext",
  "deepDiveRead", "knowledgeChain", "ifYoureWondering", "officialSources", "readMinutes", "sentiment", "review"];
const errs = [];
const bad = (m) => errs.push(m);
const ed = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const base = process.argv[3] ? JSON.parse(fs.readFileSync(process.argv[3], "utf8")) : null;
if (!/^\d{4}-\d{2}-\d{2}$/.test(ed.date || "")) bad("date missing or not YYYY-MM-DD");
if (base && base.date !== ed.date) bad(`date ${ed.date} differs from the base edition ${base.date}`);
for (const k of ["themeTitle", "themeDescription", "numberValue", "numberLabel"]) if (!ed[k]) bad(`edition.${k} missing`);
if (!Array.isArray(ed.stories) || ed.stories.length < 6) bad("fewer than 6 stories");
const slugs = new Set();
let added = 0;
for (const [i, s] of (ed.stories || []).entries()) {
  const at = `story ${i + 1} (${s.slug || "?"})`;
  for (const k of REQ) if (s[k] === undefined || s[k] === "" || s[k] === null) bad(`${at}: ${k} missing`);
  if (!/^[a-z0-9-]{3,90}$/.test(s.slug || "")) bad(`${at}: slug must be lower-case letters, digits and hyphens`);
  if (slugs.has(s.slug)) bad(`${at}: duplicate slug`);
  slugs.add(s.slug);
  if (!CATS.includes(s.category)) bad(`${at}: category ${s.category} not one of ${CATS.join(", ")}`);
  if (!SENT.includes(s.sentiment)) bad(`${at}: sentiment ${s.sentiment}`);
  if (!Array.isArray(s.keyNumbers || []) || !(s.keyNumbers || []).every((n) => n.label && n.value)) bad(`${at}: keyNumbers need label and value`);
  if (s.review && s.review.status === "added" && !(s.keyNumbers || []).length) bad(`${at}: an added story needs keyNumbers`);
  if (!Array.isArray(s.officialSources) || s.officialSources.length < 1) bad(`${at}: at least one source`);
  for (const o of s.officialSources || []) if (!/^https:\/\//.test(o.url || "") || !o.label) bad(`${at}: source needs a label and an https url`);
  for (const q of s.quiz || []) if (!Array.isArray(q.options) || q.options.length < 2 || !(q.answerIndex >= 0 && q.answerIndex < q.options.length)) bad(`${at}: quiz question malformed`);
  const r = s.review || {};
  if (!["verified", "corrected", "added"].includes(r.status)) bad(`${at}: review.status must be verified, corrected or added`);
  if (!/^\d{4}-\d{2}-\d{2}T/.test(r.checkedAt || "")) bad(`${at}: review.checkedAt (ISO time) missing`);
  if (!Array.isArray(r.checkedSources) || r.checkedSources.length < 1) bad(`${at}: review.checkedSources missing`);
  if (r.status === "added") added++;
  if (base && r.status !== "added" && !base.stories.some((b) => b.slug === s.slug)) bad(`${at}: not in the base edition but status is not "added"`);
}
if (added > 3) bad(`${added} stories added; at most 3 per review`);
if (base) {
  const removed = base.stories.filter((b) => !slugs.has(b.slug)).map((b) => b.slug);
  if (removed.length) console.log(`removed: ${removed.join(", ")}`);
  if (removed.length > Math.ceil(base.stories.length / 2)) bad(`removes ${removed.length} of ${base.stories.length} stories; more than half needs a person to look`);
}
if (errs.length) { console.error("INVALID:\n- " + errs.join("\n- ")); process.exit(1); }
console.log(`valid: ${ed.date}, ${ed.stories.length} stories (${added} added)`);
