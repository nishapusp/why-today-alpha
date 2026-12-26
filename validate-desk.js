#!/usr/bin/env node
// Validates a Claude desk edition (desk-out/edition.json) before it replaces today's edition.
// usage: node validate-desk.js desk-out/edition.json [--date YYYY-MM-DD]
const fs = require("fs");
const CATS = ["Banking", "Economy", "Technology", "World", "Policy", "Corporate", "IPO", "Startups", "AI"];
const SENT = ["positive", "caution", "critical", "neutral"];
const REQ = ["headline", "whatsappHeadline", "notificationHeadline", "slug", "category", "summary", "quickRead",
  "whatHappened", "whyToday", "whyCare", "whatNext", "deepDiveRead", "keyNumbers", "knowledgeChain",
  "ifYoureWondering", "officialSources", "quiz", "timeMachine", "readMinutes", "sentiment", "generatedAt", "desk", "social"];
const SECTIONS = ["## Background", "## The numbers in context", "## What it means", "## What to watch"];
const errs = [];
const bad = (m) => errs.push(m);
const words = (t) => String(t || "").trim().split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

const file = process.argv[2];
const di = process.argv.indexOf("--date");
const today = di > 0 ? process.argv[di + 1]
  : new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
const ed = JSON.parse(fs.readFileSync(file, "utf8"));

if (ed.date !== today) bad(`date ${ed.date} is not today in India (${today})`);
for (const k of ["themeTitle", "themeDescription", "numberValue", "numberLabel"]) if (!ed[k]) bad(`edition.${k} missing`);
if (!Array.isArray(ed.vocabulary) || ed.vocabulary.length < 3 || !ed.vocabulary.every((v) => v.term && v.definition)) bad("vocabulary needs 3-5 {term, definition}");
const n = (ed.stories || []).length;
if (n < 6 || n > 12) bad(`${n} stories; expected 6-12 (target 10)`);

const slugs = new Set();
for (const [i, s] of (ed.stories || []).entries()) {
  const at = `story ${i + 1} (${s.slug || "?"})`;
  for (const k of REQ) if (s[k] === undefined || s[k] === "" || s[k] === null) bad(`${at}: ${k} missing`);
  if (s.review) bad(`${at}: remove the review field; the review run adds it`);
  if (!/^[a-z0-9-]{3,90}$/.test(s.slug || "")) bad(`${at}: slug must be lower-case letters, digits and hyphens`);
  if (slugs.has(s.slug)) bad(`${at}: duplicate slug`);
  slugs.add(s.slug);
  if (!CATS.includes(s.category)) bad(`${at}: category ${s.category}`);
  if (!SENT.includes(s.sentiment)) bad(`${at}: sentiment ${s.sentiment}`);
  if ((s.headline || "").length > 110) bad(`${at}: headline longer than 110 characters`);
  if (words(s.whatsappHeadline) > 10) bad(`${at}: whatsappHeadline over 9 words`);
  if (words(s.notificationHeadline) > 8) bad(`${at}: notificationHeadline over 7 words`);
  const qw = words(s.quickRead);
  if (qw < 40 || qw > 110) bad(`${at}: quickRead ${qw} words (aim 60-90)`);
  const dw = words(s.deepDiveRead);
  if (dw < 330 || dw > 750) bad(`${at}: deepDiveRead ${dw} words (aim 400-600)`);
  for (const h of SECTIONS) if (!(s.deepDiveRead || "").includes(h)) bad(`${at}: deepDiveRead lacks "${h}"`);
  if (!/^Background:/.test(s.whyToday || "")) bad(`${at}: whyToday should start with "Background:"`);
  const kn = s.keyNumbers || [];
  if (!Array.isArray(kn) || kn.length < 3 || kn.length > 4 || !kn.every((x) => x.label && x.value)) bad(`${at}: 3-4 keyNumbers with label and value`);
  if (!kn.some((x) => x.previousValue || x.trendNote)) bad(`${at}: keyNumbers give no comparison or context`);
  if (!Array.isArray(s.officialSources) || s.officialSources.length < 2) bad(`${at}: at least 2 sources`);
  for (const o of s.officialSources || []) if (!/^https:\/\//.test(o.url || "") || !o.label) bad(`${at}: source needs a label and an https url`);
  const qz = s.quiz || [];
  if (qz.length !== 3) bad(`${at}: quiz needs 3 questions`);
  for (const q of qz) if (!Array.isArray(q.options) || q.options.length !== 4 || !(q.answerIndex >= 0 && q.answerIndex < 4) || !q.explanation) bad(`${at}: quiz question needs 4 options, answerIndex and explanation`);
  if (qz.length === 3 && qz.every((q) => q.answerIndex === qz[0].answerIndex)) bad(`${at}: vary the quiz answer positions`);
  const tm = s.timeMachine || {};
  if (!tm.today || !tm.future || !Array.isArray(tm.pastEvents) || tm.pastEvents.length < 3 || tm.pastEvents.length > 6
    || !tm.pastEvents.every((e) => e.period && e.headline && e.detail)) bad(`${at}: timeMachine needs today, future and 3-6 pastEvents`);
  if (s.chart) {
    const c = s.chart;
    if (!c.title || !c.takeaway || !Array.isArray(c.labels) || !Array.isArray(c.values) || c.labels.length !== c.values.length
      || c.labels.length < 3 || c.labels.length > 6 || !c.values.every((v) => typeof v === "number" && isFinite(v))) bad(`${at}: chart malformed`);
  }
  const so = s.social || {};
  const len = (k, max) => { if (!so[k] || String(so[k]).length > max) bad(`${at}: social.${k} missing or over ${max} chars`); };
  len("heroKicker", 40); len("heroValue", 12); len("heroLabel", 120); len("hook", 90); len("watch", 120);
  if (!Array.isArray(so.insights) || so.insights.length !== 3 || !so.insights.every((t) => t && String(t).length <= 120)) bad(`${at}: social.insights needs 3 lines of <= 120 chars`);
  if (s.chart) { len("chartTitle", 60); len("chartTakeaway", 160); len("chartSource", 90); }
  if (!Array.isArray(s.knowledgeChain) || s.knowledgeChain.length < 3) bad(`${at}: knowledgeChain needs 3-5 terms`);
  if (!Array.isArray(s.ifYoureWondering) || s.ifYoureWondering.length < 2 || !s.ifYoureWondering.every((q) => q.q && q.a)) bad(`${at}: ifYoureWondering needs 2-3 q/a`);
  if (!/^\d{4}-\d{2}-\d{2}T/.test(s.generatedAt || "")) bad(`${at}: generatedAt must be an ISO time`);
}
const banking = (ed.stories || []).filter((s) => s.category === "Banking").length;
if (n >= 6 && banking < 2) bad(`only ${banking} Banking stories; the desk standard asks for at least 3`);

if (errs.length) { console.error("INVALID:\n- " + errs.join("\n- ")); process.exit(1); }
console.log(`valid: ${ed.date}, ${n} stories (${banking} Banking)`);
