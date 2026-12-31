#!/usr/bin/env node
/**
 * generate-social-cards.js (2026-12-26)
 *
 * Renders a social carousel for every story in data/edition.json that has a
 * `social` block (written by the Claude edition desk): 1080x1350 PNG cards for
 * Instagram and one PDF per story for a LinkedIn document (swipe) post.
 *
 *   1. Cover   - hero number, what it means, the hook        (navy)
 *   2. Chart   - story.chart as bars, takeaway, source        (only if chart)
 *   3. Numbers - keyNumbers with previous value and context
 *   4. Meaning - three insights, what to watch, QR to the story
 *
 * Output: out/social/<date>/<slug>-<n>.png, <slug>.pdf and index.json.
 * With --upload, also publishes them to Netlify Blobs (store "why-today-social",
 * keys "<date>/<file>", plus "latest" = date), read by /api/social and /social.
 *
 * Usage: node scripts/generate-social-cards.js [--upload] [--edition path] [--out dir]
 * Env (for --upload): NETLIFY_SITE_ID, NETLIFY_AUTH_TOKEN.
 * Failure policy: a bad story is skipped with a warning; exits 0 unless nothing could render.
 */
const fs = require("fs");
const path = require("path");
const satori = require("satori").default;
const { Resvg } = require("@resvg/resvg-js");
const QRCode = require("qrcode");
const { PDFDocument } = require("pdf-lib");

const ROOT = path.join(__dirname, "..");
const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : dflt; };
const EDITION = opt("--edition", path.join(ROOT, "data", "edition.json"));
const OUT_ROOT = opt("--out", path.join(ROOT, "out", "social"));
const UPLOAD = args.includes("--upload");
const SITE = "https://whytoday.in";
const STORE = "why-today-social";

const W = 1080, H = 1350;
const ON_DARK = "#F7F3EA";
// One palette per story (2026-12-26): readers scroll past ten carousels a day, so neighbouring
// stories must not look alike. Each category has two palettes; repeats of a category alternate,
// and no two stories in a row share one. Typography and layout stay the same (the brand).
//   dark/dark2: cover background; accent: bars and highlights on dark; accentInk: accent text on light;
//   soft: accent on dark for small labels; light/paper/rule/bar: light cards.
const PALETTES = {
  navyGold:     { dark: "#0E1A3A", dark2: "#16254D", accent: "#C99536", accentInk: "#A6741F", soft: "#E9D3A6", light: "#F6F1E7", paper: "#FBF8F2", rule: "#D9CFBC", bar: "#C9CFDC" },
  tealCoral:    { dark: "#0B3B3C", dark2: "#0F4B4C", accent: "#E8714F", accentInk: "#C2502F", soft: "#F4C3B3", light: "#EEF4F1", paper: "#F8FBF9", rule: "#C9D9D3", bar: "#BFD3CD" },
  plumAmber:    { dark: "#2A1740", dark2: "#3A2156", accent: "#E8AA3D", accentInk: "#A8720F", soft: "#F1D6A6", light: "#F4F0F6", paper: "#FBF9FC", rule: "#D8CFE0", bar: "#CEC4DA" },
  midnightSky:  { dark: "#0A1F33", dark2: "#10304D", accent: "#43B2E3", accentInk: "#1F7FAD", soft: "#B8E0F2", light: "#EEF3F7", paper: "#F8FAFC", rule: "#CFDAE4", bar: "#C3D2E0" },
  forestGold:   { dark: "#12301F", dark2: "#1A422B", accent: "#D9AE35", accentInk: "#8F7112", soft: "#EDD9A0", light: "#F2F4EE", paper: "#F9FAF6", rule: "#D3D9C9", bar: "#C8D3C0" },
  burgundyRose: { dark: "#3B0F1E", dark2: "#521628", accent: "#EA9375", accentInk: "#B8583A", soft: "#F3C8B8", light: "#F7F0EF", paper: "#FCF8F7", rule: "#E2D0CD", bar: "#DCC6C2" },
  charcoalTeal: { dark: "#161A22", dark2: "#232936", accent: "#34C7AE", accentInk: "#11846F", soft: "#A9E8DC", light: "#F0F3F4", paper: "#F8FAFA", rule: "#D2DADC", bar: "#C7D1D4" },
};
const CATEGORY_PALETTES = {
  Banking: ["navyGold", "forestGold"], Economy: ["tealCoral", "midnightSky"], Policy: ["plumAmber", "navyGold"],
  World: ["midnightSky", "charcoalTeal"], Corporate: ["forestGold", "burgundyRose"], IPO: ["burgundyRose", "plumAmber"],
  Technology: ["charcoalTeal", "tealCoral"], AI: ["charcoalTeal", "plumAmber"], Startups: ["charcoalTeal", "burgundyRose"],
};
function pickPalette(category, seen, prev) {
  const list = CATEGORY_PALETTES[category] || ["navyGold", "tealCoral"];
  const n = seen[category] || 0;
  seen[category] = n + 1;
  let name = list[n % list.length];
  if (name === prev) name = list[(n + 1) % list.length];
  return name;
}
// Current story's colours (set per story in main; card builders read it).
let C = { ...PALETTES.navyGold, ink: "#1B2440", muted: "#667089" };

function el(type, style, ...children) {
  const props = { style: { display: "flex", ...style } };
  const kids = children.flat().filter((c) => c !== null && c !== undefined && c !== false && c !== "");
  if (kids.length) props.children = kids.length === 1 ? kids[0] : kids;
  return { type, props };
}
const txt = (style, s) => el("div", style, String(s));
const strip = (s) => String(s || "").replace(/\*\*(.+?)\*\*/g, "$1").trim();
// Fraunces draws "+" badly in satori: render a leading sign in Inter.
function num(style, v) {
  const m = String(v).match(/^([+\-\u2212])(.*)$/);
  if (!m) return txt(style, v);
  return el("div", { alignItems: "baseline" }, txt({ ...style, fontFamily: "Inter", fontWeight: 600, marginRight: 4 }, m[1] === "-" ? "\u2212" : m[1]), txt(style, m[2]));
}
// Shrink a display font so a string of this length fits the given width (Fraunces Black ~0.58em per char).
const fit = (s, max, width, perChar = 0.58) => Math.max(36, Math.min(max, Math.floor(width / (perChar * Math.max(1, String(s).length)))));

function fmtDate(iso) {
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).toUpperCase();
}

function header(story, date, dark) {
  const fg = dark ? ON_DARK : C.dark;
  return el("div", { width: "100%", justifyContent: "space-between", alignItems: "center", paddingBottom: 26, borderBottom: `2px solid ${dark ? "rgba(246,241,231,0.18)" : C.rule}` },
    el("div", { alignItems: "center" },
      txt({ fontFamily: "Fraunces", fontWeight: 900, fontSize: 38, color: fg, letterSpacing: -0.5 }, "Why Today"),
      el("div", { width: 10, height: 10, borderRadius: 10, backgroundColor: C.accent, marginLeft: 10, marginTop: 8 })),
    el("div", { alignItems: "center" },
      txt({ fontFamily: "Inter", fontWeight: 700, fontSize: 22, color: dark ? C.soft : C.accentInk, letterSpacing: 3 }, String(story.category).toUpperCase()),
      txt({ fontFamily: "Inter", fontWeight: 500, fontSize: 22, color: dark ? "rgba(246,241,231,0.6)" : C.muted, letterSpacing: 2, marginLeft: 18 }, fmtDate(date))));
}

function footer(i, n, dark) {
  const dots = [];
  for (let k = 1; k <= n; k++) dots.push(el("div", { width: k === i ? 34 : 12, height: 12, borderRadius: 12, marginRight: 8, backgroundColor: k === i ? C.accent : (dark ? "rgba(246,241,231,0.25)" : C.rule) }));
  return el("div", { position: "absolute", left: 80, right: 80, bottom: 64, justifyContent: "space-between", alignItems: "center" },
    el("div", { alignItems: "center" }, dots),
    txt({ fontFamily: "Inter", fontWeight: 600, fontSize: 24, color: dark ? "rgba(246,241,231,0.65)" : C.muted, letterSpacing: 1 }, "Swipe for more"));
}

const frame = (bg, ...children) => el("div", { width: W, height: H, backgroundColor: bg, flexDirection: "column", padding: "72px 80px 0 80px", position: "relative" }, ...children);
const kicker = (s) => txt({ fontFamily: "Inter", fontWeight: 700, fontSize: 24, color: C.accentInk, letterSpacing: 4, marginTop: 56 }, s);

function cover(story, so, date, i, n) {
  return frame(C.dark,
    el("div", { position: "absolute", top: -260, right: -260, width: 720, height: 720, borderRadius: 720, backgroundColor: C.dark2 }),
    header(story, date, true),
    el("div", { flexGrow: 1 }),
    el("div", { flexDirection: "column" },
      txt({ fontFamily: "Inter", fontWeight: 700, fontSize: 26, color: C.soft, letterSpacing: 4, marginBottom: 18 }, strip(so.heroKicker).toUpperCase()),
      num({ fontFamily: "Fraunces", fontWeight: 900, fontSize: fit(so.heroValue, 232, 920), color: C.accent, letterSpacing: -6, lineHeight: 1 }, strip(so.heroValue)),
      txt({ fontFamily: "Inter", fontWeight: 500, fontSize: 34, color: "rgba(246,241,231,0.85)", lineHeight: 1.35, marginTop: 22, maxWidth: 860 }, strip(so.heroLabel))),
    el("div", { flexGrow: 1, minHeight: 60 }),
    el("div", { width: 120, height: 6, backgroundColor: C.accent, marginBottom: 36 }),
    txt({ fontFamily: "Fraunces", fontWeight: 700, fontSize: strip(so.hook).length > 70 ? 58 : 68, color: ON_DARK, lineHeight: 1.12, letterSpacing: -1, maxWidth: 920 }, strip(so.hook)),
    el("div", { flexGrow: 1.3, minHeight: 150 }),
    footer(i, n, true));
}

function chartCard(story, so, date, i, n) {
  const c = story.chart;
  const max = Math.max(...c.values.map((v) => Math.abs(v)));
  const peak = c.values.indexOf(Math.max(...c.values));
  const last = c.values.length - 1;
  const plotH = 450, slot = Math.floor(920 / c.values.length), barW = Math.min(118, slot - 30);
  // Fewest decimals that show every value exactly (1.6, not 1.60), capped at 2; add the unit to
  // each label when it is a short suffix such as % (and then drop the "In %" line).
  const decimals = (v) => { const s = String(Math.round(v * 100) / 100); return s.includes(".") ? s.split(".")[1].length : 0; };
  const digits = Math.min(2, Math.max(...c.values.map(decimals)));
  const suffix = /^(%|x|bps?)$/i.test(String(c.unit || "").trim()) ? String(c.unit).trim() : "";
  const fmtV = (v) => `${v < 0 ? "\u2212" : ""}${Math.abs(v).toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: digits })}${suffix === "%" ? "%" : suffix ? " " + suffix : ""}`;
  const bars = c.values.map((v, k) => {
    const h = Math.max(8, Math.round((Math.abs(v) / max) * (plotH - 70)));
    const hot = k === peak || k === last;
    return el("div", { flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: plotH, width: slot },
      txt({ fontFamily: "Fraunces", fontWeight: 800, fontSize: hot ? 40 : 32, color: hot ? C.dark : C.muted, marginBottom: 12 }, fmtV(v)),
      el("div", { width: barW, height: h, borderRadius: "10px 10px 0 0", backgroundColor: k === last ? C.accent : (k === peak ? C.dark : C.bar) }));
  });
  const labels = c.labels.map((l, k) => txt({ width: slot, justifyContent: "center", fontFamily: "Inter", fontWeight: k === last ? 700 : 500, fontSize: 24, color: k === last ? C.dark : C.muted }, l));
  return frame(C.light,
    header(story, date, false),
    kicker("THE CHART"),
    txt({ fontFamily: "Fraunces", fontWeight: 800, fontSize: strip(so.chartTitle || c.title).length > 60 ? 52 : 60, color: C.dark, lineHeight: 1.1, letterSpacing: -1, marginTop: 14 }, strip(so.chartTitle || c.title)),
    c.unit && !suffix ? txt({ fontFamily: "Inter", fontWeight: 500, fontSize: 26, color: C.muted, marginTop: 14 }, `In ${c.unit}`) : null,
    el("div", { flexDirection: "column", marginTop: 40 },
      el("div", { alignItems: "flex-end", justifyContent: "space-between", borderBottom: `3px solid ${C.dark}` }, bars),
      el("div", { justifyContent: "space-between", marginTop: 14 }, labels)),
    el("div", { marginTop: 44, backgroundColor: C.paper, borderLeft: `8px solid ${C.accent}`, padding: "26px 30px", borderRadius: 8 },
      txt({ fontFamily: "Inter", fontWeight: 600, fontSize: 31, color: C.ink, lineHeight: 1.35 }, strip(so.chartTakeaway || c.takeaway))),
    so.chartSource ? txt({ fontFamily: "Inter", fontWeight: 500, fontSize: 20, color: C.muted, marginTop: 22 }, `Source: ${strip(so.chartSource)}`) : null,
    footer(i, n, false));
}

function numbersCard(story, so, date, i, n) {
  const rows = (story.keyNumbers || []).slice(0, 4).map((k, r) => el("div", { flexDirection: "column", flexGrow: 1, justifyContent: "center", borderTop: r ? `2px solid ${C.rule}` : "none" },
    txt({ fontFamily: "Inter", fontWeight: 700, fontSize: 22, color: C.muted, letterSpacing: 2 }, strip(k.label).toUpperCase()),
    el("div", { alignItems: "flex-end", justifyContent: "space-between", marginTop: 8 },
      num({ fontFamily: "Fraunces", fontWeight: 900, fontSize: fit(strip(k.value), 84, k.previousValue ? 560 : 900), color: C.dark, letterSpacing: -2, lineHeight: 1 }, strip(k.value)),
      k.previousValue ? el("div", { flexDirection: "column", alignItems: "flex-end", marginBottom: 6, maxWidth: 330 },
        txt({ fontFamily: "Inter", fontWeight: 500, fontSize: 20, color: C.muted, textAlign: "right" }, strip(k.previousLabel || "Before").toUpperCase()),
        num({ fontFamily: "Fraunces", fontWeight: 700, fontSize: fit(strip(k.previousValue), 40, 330, 0.55), color: C.muted, marginTop: 2 }, strip(k.previousValue))) : null),
    k.trendNote ? txt({ fontFamily: "Inter", fontWeight: 500, fontSize: 27, color: C.ink, marginTop: 10, lineHeight: 1.3 }, strip(k.trendNote)) : null));
  return frame(C.light,
    header(story, date, false),
    kicker("THE NUMBERS IN CONTEXT"),
    el("div", { flexDirection: "column", marginTop: 16, height: 1010 }, rows),
    footer(i, n, false));
}

async function meaningCard(story, so, date) {
  const qr = await QRCode.toDataURL(`${SITE}/story/${story.slug}`, { margin: 1, width: 300, color: { dark: C.dark, light: "#FFFFFF" } });
  const items = (so.insights || []).slice(0, 3).map((s, k) => el("div", { alignItems: "flex-start", marginBottom: 34 },
    txt({ fontFamily: "Fraunces", fontWeight: 900, fontSize: 54, color: C.accentInk, width: 92, lineHeight: 1 }, `0${k + 1}`),
    txt({ fontFamily: "Inter", fontWeight: 500, fontSize: 37, color: C.ink, lineHeight: 1.35, width: 820 }, strip(s))));
  return frame(C.light,
    header(story, date, false),
    kicker("WHAT IT MEANS"),
    el("div", { flexDirection: "column", marginTop: 36 }, items),
    so.watch ? el("div", { alignItems: "center", marginTop: 10, padding: "26px 28px", backgroundColor: C.paper, border: `2px solid ${C.rule}`, borderRadius: 14 },
      txt({ fontFamily: "Inter", fontWeight: 800, fontSize: 22, color: ON_DARK, backgroundColor: C.dark, padding: "8px 14px", borderRadius: 8, letterSpacing: 2, marginRight: 22 }, "WATCH"),
      txt({ fontFamily: "Inter", fontWeight: 600, fontSize: 29, color: C.ink, lineHeight: 1.3, width: 700 }, strip(so.watch))) : null,
    el("div", { position: "absolute", left: 0, right: 0, bottom: 0, height: 300, backgroundColor: C.dark, alignItems: "center", padding: "0 80px", justifyContent: "space-between" },
      el("div", { flexDirection: "column", width: 640 },
        txt({ fontFamily: "Fraunces", fontWeight: 800, fontSize: 46, color: ON_DARK, lineHeight: 1.15 }, "Read the full story"),
        txt({ fontFamily: "Inter", fontWeight: 500, fontSize: 26, color: "rgba(246,241,231,0.7)", marginTop: 12 }, "Background, history and what it means for you, every morning at whytoday.in")),
      el("div", { flexDirection: "column", alignItems: "center" },
        { type: "img", props: { src: qr, width: 200, height: 200, style: { borderRadius: 14, border: `6px solid ${ON_DARK}` } } },
        txt({ fontFamily: "Inter", fontWeight: 700, fontSize: 20, color: C.soft, letterSpacing: 2, marginTop: 10 }, "SCAN TO READ"))));
}

function validChart(c) {
  return c && Array.isArray(c.values) && Array.isArray(c.labels) && c.values.length >= 3 && c.values.length <= 6
    && c.values.length === c.labels.length && c.values.every((v) => typeof v === "number" && isFinite(v));
}

function caption(story, so) {
  const lines = [strip(so.hook), "", ...(so.insights || []).slice(0, 3).map((s) => `• ${strip(s)}`)];
  if (so.watch) lines.push("", `What to watch: ${strip(so.watch)}`);
  lines.push("", `Full story: ${SITE}/story/${story.slug}`, "", "#WhyToday #Banking #IndianEconomy #Finance");
  return lines.join("\n");
}

function loadFonts() {
  const dir = path.join(ROOT, "assets", "fonts", "social");
  const F = (f) => fs.readFileSync(path.join(dir, f));
  const fonts = [];
  // Latin + Latin-extended subsets merged into one file per weight (so ₹ renders).
  for (const w of [400, 600, 700, 800, 900]) fonts.push({ name: "Fraunces", data: F(`Fraunces-${w}.ttf`), weight: w });
  for (const w of [400, 500, 600, 700, 800]) fonts.push({ name: "Inter", data: F(`Inter-${w}.ttf`), weight: w });
  return fonts;
}

async function render(tree, fonts) {
  const svg = await satori(tree, { width: W, height: H, fonts });
  return new Resvg(svg, { fitTo: { mode: "width", value: W } }).render().asPng();
}

async function main() {
  const ed = JSON.parse(fs.readFileSync(EDITION, "utf8"));
  const date = ed.date;
  const out = path.join(OUT_ROOT, date);
  fs.mkdirSync(out, { recursive: true });
  const fonts = loadFonts();
  const index = { date, generatedAt: new Date().toISOString(), stories: [] };
  const seen = {};
  let prev = null;

  for (const story of ed.stories || []) {
    const so = story.social;
    if (!so || !so.heroValue || !so.hook || !Array.isArray(so.insights) || !(story.keyNumbers || []).length) continue;
    try {
      const palette = pickPalette(story.category, seen, prev);
      prev = palette;
      C = { ...PALETTES[palette], ink: "#1B2440", muted: "#667089" };
      const hasChart = validChart(story.chart);
      const n = hasChart ? 4 : 3;
      const trees = [cover(story, so, date, 1, n)];
      if (hasChart) trees.push(chartCard(story, so, date, 2, n));
      trees.push(numbersCard(story, so, date, hasChart ? 3 : 2, n));
      trees.push(await meaningCard(story, so, date));
      const pdf = await PDFDocument.create();
      const files = [];
      for (const [k, t] of trees.entries()) {
        const png = await render(t, fonts);
        const name = `${story.slug}-${k + 1}.png`;
        fs.writeFileSync(path.join(out, name), png);
        files.push(name);
        const img = await pdf.embedPng(png);
        pdf.addPage([W, H]).drawImage(img, { x: 0, y: 0, width: W, height: H });
      }
      const pdfName = `${story.slug}.pdf`;
      fs.writeFileSync(path.join(out, pdfName), await pdf.save());
      index.stories.push({ slug: story.slug, headline: strip(story.headline), category: story.category, palette, images: files, pdf: pdfName, caption: caption(story, so) });
      console.log(`  ✓ ${story.slug} (${files.length} cards)`);
    } catch (e) {
      console.warn(`  ✗ ${story.slug}: ${e.message}`);
    }
  }
  fs.writeFileSync(path.join(out, "index.json"), JSON.stringify(index, null, 2));
  console.log(`social cards: ${index.stories.length} stories -> ${out}`);
  if (!index.stories.length) return;

  if (UPLOAD) {
    const siteID = process.env.NETLIFY_SITE_ID, token = process.env.NETLIFY_AUTH_TOKEN;
    if (!siteID || !token) { console.warn("NETLIFY_SITE_ID / NETLIFY_AUTH_TOKEN not set: not uploaded"); return; }
    const { getStore } = require("@netlify/blobs");
    const store = getStore({ name: STORE, siteID, token });
    for (const s of index.stories) {
      for (const f of [...s.images, s.pdf]) {
        const buf = fs.readFileSync(path.join(out, f));
        await store.set(`${date}/${f}`, buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
      }
    }
    await store.set(`${date}/index.json`, JSON.stringify(index));
    await store.set("latest", date);
    console.log(`uploaded to Blobs store ${STORE} under ${date}/`);
  }
}

main().catch((e) => { console.error("social cards failed:", e); process.exit(0); });
