#!/usr/bin/env node
// Validates a Bankers' Desk day file. Usage: node validate.js desk/2026-12-19.json
// Exits 1 with a list of problems. Run before every push (the sync
// workflow runs it too and refuses to publish an invalid file).
const fs = require("fs");
const path = require("path");

const file = process.argv[2];
if (!file) { console.error("usage: node validate.js desk/YYYY-MM-DD.json"); process.exit(2); }
const errs = [];
const err = (m) => errs.push(m);
let day;
try { day = JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { console.error("not valid JSON: " + e.message); process.exit(1); }

const words = (t) => String(t || "").trim().split(/\s+/).filter(Boolean).length;
const str = (v) => typeof v === "string" && v.trim().length > 0;
const isUrl = (u) => { try { return new URL(u).protocol === "https:"; } catch { return false; } };

if (!/^\d{4}-\d{2}-\d{2}$/.test(day.date || "")) err("date must be YYYY-MM-DD");
if (path.basename(file) !== `${day.date}.json`) err(`file name must be ${day.date}.json`);
if (!str(day.generatedAt) || Number.isNaN(Date.parse(day.generatedAt))) err("generatedAt must be an ISO timestamp");
if (!Array.isArray(day.stories) || day.stories.length < 3 || day.stories.length > 10) err("stories: 3 to 10 items");

// slugs already used on earlier days must not repeat
const used = new Set();
for (const f of fs.readdirSync(path.dirname(file))) {
  if (!f.endsWith(".json") || f === path.basename(file)) continue;
  try { for (const s of JSON.parse(fs.readFileSync(path.join(path.dirname(file), f), "utf8")).stories || []) used.add(s.slug); } catch {}
}

const seen = new Set();
(day.stories || []).forEach((s, i) => {
  const at = `story ${i + 1} (${s && s.slug})`;
  if (!s || typeof s !== "object") return err(`${at}: not an object`);
  if (!/^[a-z0-9-]{3,120}$/.test(s.slug || "")) err(`${at}: slug must be lowercase-hyphenated`);
  if (seen.has(s.slug)) err(`${at}: duplicate slug`); seen.add(s.slug);
  if (used.has(s.slug)) err(`${at}: slug already used on an earlier day`);
  if (s.date !== day.date) err(`${at}: date must equal the day's date`);
  for (const k of ["kind", "headline", "dek", "whatChanged", "forBankers"]) if (!str(s[k])) err(`${at}: ${k} missing`);
  if (words(s.headline) > 16) err(`${at}: headline over 16 words`);
  if (words(s.dek) > 40) err(`${at}: dek over 40 words`);
  if (!Array.isArray(s.atAGlance) || s.atAGlance.length !== 3 || !s.atAGlance.every(str)) err(`${at}: atAGlance must be exactly 3 strings`);
  if (words(s.whatChanged) < 120 || words(s.whatChanged) > 450) err(`${at}: whatChanged should be 120-450 words (is ${words(s.whatChanged)})`);
  if (words(s.forBankers) < 40) err(`${at}: forBankers under 40 words`);
  if (s.keyNumbers && (!Array.isArray(s.keyNumbers) || s.keyNumbers.length > 4 || !s.keyNumbers.every((n) => str(n.value) && str(n.label)))) err(`${at}: keyNumbers 0-4 of {value,label}`);
  if (s.actionPoints && (!Array.isArray(s.actionPoints) || s.actionPoints.length > 6 || !s.actionPoints.every(str))) err(`${at}: actionPoints up to 6 strings`);
  if (s.appliesTo && (!Array.isArray(s.appliesTo) || !s.appliesTo.every(str))) err(`${at}: appliesTo must be strings`);
  const tm = s.timeMachine || {};
  if (!str(tm.today) || !str(tm.future)) err(`${at}: timeMachine.today and .future required`);
  if (!Array.isArray(tm.pastEvents) || tm.pastEvents.length < 2 || tm.pastEvents.length > 6) err(`${at}: timeMachine.pastEvents 2-6 items`);
  else tm.pastEvents.forEach((e, j) => { if (!str(e.period) || !str(e.headline) || !str(e.detail)) err(`${at}: pastEvents[${j}] needs period, headline, detail`); });
  if (!Array.isArray(s.sources) || s.sources.length < 2) err(`${at}: at least 2 sources`);
  else s.sources.forEach((src, j) => { if (!str(src.name) || !isUrl(src.url)) err(`${at}: sources[${j}] needs name and https url`); });
});

if (errs.length) { console.error(`✗ ${file}: ${errs.length} problem(s)\n - ` + errs.join("\n - ")); process.exit(1); }
console.log(`✓ ${file}: ${day.stories.length} stories valid`);
