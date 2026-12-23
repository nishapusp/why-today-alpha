#!/usr/bin/env node
// Validates openings.json. Exits 1 with a list of problems. Run before every
// push; the sync workflow runs it too and refuses to publish an invalid file.
const fs = require("fs");
const errs = [];
const err = (m) => errs.push(m);
let d;
try { d = JSON.parse(fs.readFileSync(process.argv[2] || "openings.json", "utf8")); } catch (e) { console.error("not valid JSON: " + e.message); process.exit(1); }

const str = (v) => typeof v === "string" && v.trim().length > 0;
const words = (t) => String(t || "").trim().split(/\s+/).filter(Boolean).length;
const date = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v || "") && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0, 10) === v;
const url = (u) => { try { return new URL(u).protocol === "https:"; } catch { return false; } };
// Apply and notice links must go to the employer or IBPS, never to a job tracker.
const TRACKERS = /freejobalert|adda247|bankersadda|testbook|sarkari|oliveboard|mahendras|hellobanker|naukri|linkedin|indeed|govtjob|jobalert|piyushai|pw\.live|drive\.google|bit\.ly|t\.me/i;
const TAGS = ["exam", "lateral", "contract", "deputation", "senior"];
const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

if (!date(d.date)) err("date must be YYYY-MM-DD");
if (Number.isNaN(Date.parse(d.generatedAt || ""))) err("generatedAt must be an ISO timestamp");
if (!Array.isArray(d.jobs) || !d.jobs.length || d.jobs.length > 60) err("jobs: 1 to 60 items");
const slugs = new Set(), advts = new Set();
(d.jobs || []).forEach((j, i) => {
  const at = `job ${i + 1} (${j && j.slug})`;
  if (!/^[a-z0-9-]{3,120}$/.test(j.slug || "")) err(`${at}: slug must be lowercase-hyphenated`);
  if (slugs.has(j.slug)) err(`${at}: duplicate slug`); slugs.add(j.slug);
  if (advts.has(j.org + j.advt)) err(`${at}: same employer and advertisement listed twice`); advts.add(j.org + j.advt);
  for (const k of ["org", "post", "advt", "whoFor", "summary", "verifiedNote"]) if (!str(j[k])) err(`${at}: ${k} missing`);
  if (!Number.isInteger(j.posts) || j.posts < 1) err(`${at}: posts must be a whole number`);
  if (words(j.whoFor) > 12) err(`${at}: whoFor over 12 words`);
  if (words(j.summary) > 60) err(`${at}: summary over 60 words`);
  if (!Array.isArray(j.tags) || !j.tags.length || !j.tags.every((t) => TAGS.includes(t))) err(`${at}: tags must be from ${TAGS}`);
  for (const k of ["opensOn", "lastDate", "verifiedOn"]) if (!date(j[k])) err(`${at}: ${k} must be a real date`);
  if (j.opensOn > j.lastDate) err(`${at}: opensOn is after lastDate`);
  if (j.verifiedOn > today) err(`${at}: verifiedOn is in the future`);
  if ((Date.parse(today) - Date.parse(j.lastDate)) / 864e5 > 14) err(`${at}: closed more than 14 days ago, remove it`);
  if (!Array.isArray(j.facts) || j.facts.length < 3 || j.facts.length > 6 || !j.facts.every((f) => str(f.label) && str(f.value))) err(`${at}: facts 3-6 of {label,value,note?}`);
  if (!Array.isArray(j.eligibility) || j.eligibility.length < 2 || !j.eligibility.every((e) => str(e.label) && str(e.text))) err(`${at}: eligibility needs at least 2 of {label,text}`);
  if (!Array.isArray(j.documents) || j.documents.length < 2 || !j.documents.every((e) => str(e.name))) err(`${at}: documents needs at least 2 of {name,spec?}`);
  if (Array.isArray(j.documents) && new Set(j.documents.map((x) => x.name)).size !== j.documents.length) err(`${at}: document names must be unique`);
  if (!Array.isArray(j.beforeYouApply) || !j.beforeYouApply.every(str)) err(`${at}: beforeYouApply must be a list of strings`);
  if (!["online", "post", "email"].includes(j.applyMode)) err(`${at}: applyMode online|post|email`);
  if (!["notice", "cross"].includes(j.verified)) err(`${at}: verified notice|cross`);
  for (const k of ["applyUrl", "noticeUrl"]) { if (!url(j[k])) err(`${at}: ${k} must be https`); else if (TRACKERS.test(j[k])) err(`${at}: ${k} must be the employer's own site`); }
  if (j.check) {
    const c = j.check;
    if (!str(c.scope) || !str(c.question) || !date(c.asOn)) err(`${at}: check needs scope, question, asOn`);
    if (!Array.isArray(c.options) || c.options.length < 2 || !c.options.every((o) => str(o.label) && typeof o.ok === "boolean") || !c.options.some((o) => o.ok) || !c.options.some((o) => !o.ok)) err(`${at}: check.options needs at least one ok and one not ok`);
    for (const k of ["minAge", "maxAge"]) if (c[k] !== undefined && !Number.isInteger(c[k])) err(`${at}: check.${k} must be a whole number`);
  }
});
if (d.featured && !slugs.has(d.featured)) err("featured must be one of the slugs");
if (errs.length) { console.error(`✗ ${errs.length} problem(s)\n - ` + errs.join("\n - ")); process.exit(1); }
console.log(`✓ ${d.jobs.length} openings valid`);
