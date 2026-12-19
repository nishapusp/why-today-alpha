#!/usr/bin/env node
/**
 * Writes to Netlify Blobs (store "why-today-quick-reads", key "feed") —
 * the Quick Reads swipe feed: a much larger pool of near-1-minute-read
 * cards, distinct from the 10-12 flagship deep-dive stories in
 * data/edition.json.
 *
 * REDESIGNED 2026-07-15 from an earlier git-committed-JSON version: that
 * approach meant every refresh was a full Netlify deploy (15 credits
 * each), competing directly with the flagship pipeline for the same
 * ~1,000 credit/month Personal-tier budget the flagship 2x/day schedule
 * already spends ~900 of. Blobs decouples this feed's refresh cadence
 * entirely from deploy credits. Served to the site via
 * app/api/quick-reads/route.ts, which reads from the SAME store using
 * Netlify's auto-injected runtime context (no explicit siteID/token
 * needed there, unlike here).
 *
 * ENRICHMENT (added 2026-07-15, second pass): the original version was
 * purely extractive — headline + raw RSS snippet, no LLM call — to avoid
 * competing with the flagship pipeline for Gemini's scarce free-tier
 * daily REQUEST quota. Real-world testing showed RSS snippets are too
 * thin/duplicate-of-headline too often to give genuine "quick read"
 * value (Inshorts-style — a real few-sentence summary, not just a
 * retitled headline). Added ONE batched, ungrounded Gemini call per run
 * (enrichWithSummaries below) that writes a short blurb AND a smarter
 * image-search query for the whole selected batch together — same
 * per-batch-not-per-story cost reasoning already established for the
 * flagship pipeline's RSS-seeded search mode. This DOES reopen shared
 * quota exposure that the original zero-LLM design avoided, which is
 * why the workflow's run frequency was reduced from every 20 min to
 * every 60 min in the same change (see generate-quick-reads.yml) —
 * bounds it to a modest, predictable daily add rather than an unbounded
 * one. Fails open: if this call fails for any reason (quota, network),
 * the run still publishes using the plain extractive snippet and the
 * keyword-based image query exactly as before, rather than blocking.
 *
 * DESIGN PRINCIPLE (unchanged): reuses fetchRssHeadlines() from
 * generate-edition.js — the SAME cross-outlet-deduped pool already built
 * for RSS-seeding. corroboratedBy (how many outlets independently
 * covered it) is the ranking signal for "major", reusing data that's
 * already computed for free rather than needing a new heuristic.
 *
 * Deliberately excludes anything already covered by today's flagship
 * edition (via isSameEvent) — a reader shouldn't see the same event once
 * as a shallow card and once as a deep dive; if it's flagship-covered,
 * the deep version is strictly better and the shallow one adds nothing.
 *
 * Usage: node scripts/generate-quick-reads.js
 * Env: PEXELS_API_KEY (optional — items without a fetchable image still
 *      publish, just without a picture), GEMINI_API_KEY (optional — items
 *      still publish with the plain extractive snippet if unset or the
 *      call fails), QUICK_READS_LIMIT (default 40), NETLIFY_SITE_ID +
 *      NETLIFY_AUTH_TOKEN (required — this script runs in GitHub Actions,
 *      not on Netlify's own infra, so Blobs needs explicit credentials
 *      here; see the Netlify docs on getStore() outside a Function/Edge
 *      Function context for why).
 */

const fs = require("fs");
const path = require("path");
const { getStore } = require("@netlify/blobs");
const {
  fetchRssHeadlines,
  fetchPexelsImage,
  isSameEvent,
  extractJson,
  GEMINI_API_BASE,
  MODEL,
  FALLBACK_MODEL,
  API_KEY,
  describeQuotaViolations,
} = require("./generate-edition.js");
const { fetchStorySources } = require("./verify-edition.js");

// Batched enrichment: one ungrounded Gemini call per run writes a short
// Inshorts-style blurb (2-3 plain sentences, not a repeated headline) and
// a smarter 2-4 word image-search query for EVERY selected item together
// — same per-batch cost as one item, not per-item cost. No search tool
// needed (all context is already in hand from RSS), so responseMimeType
// JSON mode is available directly, unlike the flagship pipeline's
// search-grounded calls.
async function enrichWithSummaries(items) {
  if (!API_KEY) throw new Error("GEMINI_API_KEY not set");

  const numbered = items
    .map((it, i) => `${i}. HEADLINE: ${it.title}\n   EXISTING SNIPPET: ${it.snippet || "(none)"}`)
    .join("\n");

  const prompt = `For each of the ${items.length} Indian financial/economic news items below, write:
1. "blurb": a genuine 4-6 sentence summary, approximately 85 words (no fewer than 65, no more than 120) — Inshorts-style: crisp, factual, plain English, NOT a repeat or rewording of the headline. Give enough real substance to stand alone as a complete quick read — who/what/how much/why it matters/what happens next — not just a single thin restatement. Base it on the headline and existing snippet; if the existing snippet is thin, use your knowledge of the topic and typical context to write a sensible, cautious summary — do not invent specific numbers/figures not implied by the headline or snippet. This rule applies just as strictly to NAMED PEOPLE holding a role or office (a minister, governor, CEO, chairperson) — who currently holds a position changes over time and this call has no live search to confirm it. Only name a specific person if the headline or existing snippet ALREADY names them. If you need to refer to the role but the source text doesn't name who holds it, use the role/title alone ("the RBI Governor said...", "the company's CEO announced...") — never fill in a specific name from memory, which may be outdated.
2. "imageQuery": 2-4 words for a stock-photo search that will find a photo genuinely relevant to the STORY'S SUBJECT (a company, an industry, a place, a financial concept) — never pick words that are literally true of the headline's phrasing but would mislead an image search (e.g. avoid "toll" from "death toll", "baker" from a company named "Baker Hughes", "live" from "Live updates"). When the headline doesn't suggest a clear concrete visual, use a safe generic financial term (e.g. "stock market india", "indian rupee currency", "bank building finance").

Items:
${numbered}

Return ONLY a JSON object of the exact shape {"items": [...]}, where "items" is an array of ${items.length} objects in the same order as the items above, each with exactly "blurb" and "imageQuery" string fields. No other text, no markdown fences.`;

  // 2026-07-16: swapped order after checking the actual usage dashboard —
  // MODEL (gemini-3.5-flash) has only 20 requests/day free-tier, while
  // FALLBACK_MODEL (gemini-3.1-flash-lite) has 500/day. This call runs
  // hourly (up to 24x/day) and is a lightweight summarization task, not
  // creative generation needing the stronger model — it was very likely
  // the single largest consumer of the scarce 20 RPD budget, competing
  // with the flagship pipeline and manual story regeneration for it.
  //
  // 2026-07-17: this loop used to try each model exactly ONCE with no
  // retry — found via a real report of Quick Reads reverting to bare
  // "More on this X story from Y" placeholders. Root cause: if
  // FALLBACK_MODEL (normally healthy at ~26/500 that day) hit even a
  // brief transient rate blip — plausible given how much else was
  // running concurrently that day — this gave up on it immediately and
  // fell through to MODEL, which the dashboard showed was ALREADY OVER
  // its daily cap (31/20) — so the fallback was itself doomed too,
  // losing enrichment for the entire run. Backported the same fix
  // already proven working in regenerate-story.js: a short-window (RPM)
  // failure now waits briefly and retries the SAME model up to 3 times
  // before switching; only a genuine long-window (RPD) failure switches
  // models immediately, since waiting doesn't help a daily cap but does
  // help a transient spike.
  const models = [FALLBACK_MODEL, MODEL];
  const maxRetriesPerModel = 3;
  let lastErr;

  for (const model of models) {
    let attempt = 0;
    while (attempt <= maxRetriesPerModel) {
      try {
        const res = await fetch(`${GEMINI_API_BASE}/${model}:generateContent`, {
          method: "POST",
          headers: { "x-goog-api-key": API_KEY, "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: { maxOutputTokens: Math.min(65536, items.length * 300 + 2000), responseMimeType: "application/json" },
          }),
          signal: AbortSignal.timeout(120000),
        });

        if (!res.ok) {
          const bodyText = await res.text();
          const err = new Error(`HTTP ${res.status}: ${bodyText}`);
          err.status = res.status;
          err.body = bodyText;
          throw err;
        }

        const data = await res.json();
        const candidate = data.candidates?.[0];
        // Same thought-part filter as the flagship pipeline — gemini-3.5-flash
        // can return a "thought": true part alongside the real JSON answer.
        const text = candidate?.content?.parts?.filter((p) => !p.thought).map((p) => p.text || "").join("") ?? "";
        const parsedRaw = JSON.parse(extractJson(text));
        // extractJson (shared with the flagship pipeline) finds the first
        // "{" and balance-matches to its "}" — it's built for object-shaped
        // responses. A bare top-level array's first "{" is actually inside
        // its first element, so extractJson would silently return just that
        // one item, not the whole array (confirmed by reproducing this
        // exact failure against the real function before fixing it) — that
        // is why the prompt above asks for {"items": [...]} instead of a
        // bare array. Still handles a bare array leniently here in case a
        // model ignores the wrapping instruction anyway.
        const parsed = Array.isArray(parsedRaw) ? parsedRaw : parsedRaw?.items;
        if (!Array.isArray(parsed) || parsed.length !== items.length) {
          throw new Error(`Expected ${items.length} items, got ${Array.isArray(parsed) ? parsed.length : typeof parsed}`);
        }
        return parsed;
      } catch (e) {
        lastErr = e;
        if (e.status === 429) {
          const quota = describeQuotaViolations(e.body || "");
          if (!quota.isLongWindow) {
            attempt++;
            if (attempt <= maxRetriesPerModel) {
              const waitMs = 8000 * attempt;
              console.warn(`${model} hit a short-term rate limit — waiting ${Math.round(waitMs / 1000)}s and retrying the same model (${attempt}/${maxRetriesPerModel})...`);
              await new Promise((r) => setTimeout(r, waitMs));
              continue;
            }
          }
        } else if (!e.status) {
          // 2026-07-17: e.status is only set on HTTP-level failures above —
          // no status means this is a JSON.parse failure or the "Expected
          // N items" shape-mismatch check, i.e. a genuinely SUCCESSFUL API
          // response that just came back malformed. Found via a real run:
          // gemini-3.1-flash-lite returned 200 OK with truncated/invalid
          // JSON ("Expected double-quoted property name..."), and this
          // used to fall through to the fallback model immediately with no
          // retry at all — the exact same class of bug already fixed in
          // regenerate-story.js (a malformed response is often a one-off
          // LLM glitch, not a systemic failure, so it's worth retrying the
          // SAME model before giving up on it). Reuses the same retry
          // budget/backoff as the short-window-429 case above.
          attempt++;
          if (attempt <= maxRetriesPerModel) {
            const waitMs = 3000 * attempt;
            console.warn(`${model} returned malformed JSON (${e.message}) — retrying the same model (${attempt}/${maxRetriesPerModel})...`);
            await new Promise((r) => setTimeout(r, waitMs));
            continue;
          }
        }
        console.warn(`enrichWithSummaries failed on ${model}: ${e.message}`);
        break; // move to the next model
      }
    }
  }
  throw lastErr;
}

const EDITION_PATH = path.join(__dirname, "..", "data", "edition.json");
const LIMIT = parseInt(process.env.QUICK_READS_LIMIT || "40", 10);

function quickReadsStore() {
  const siteID = process.env.NETLIFY_SITE_ID;
  const token = process.env.NETLIFY_AUTH_TOKEN;
  if (!siteID || !token) {
    throw new Error(
      "NETLIFY_SITE_ID and NETLIFY_AUTH_TOKEN must be set — Blobs needs explicit credentials when called from outside Netlify's own Functions/Edge runtime (e.g. from GitHub Actions, as this script does)."
    );
  }
  return getStore({ name: "why-today-quick-reads", siteID, token });
}

// Strict keyword classifier — REDESIGNED 2026-07-15 per explicit scope:
// "only geopolitical and very big news which can potentially affect
// economy/finance/banking, global as well as local." The original version
// had two problems, both found by auditing the first real run: (1) "World"
// matched on bare "global"/"world"/"us "/"china" with no requirement that
// the story actually be economically relevant, which is how a Bangkok bar
// fire and an Argentina-England World Cup match got in; (2) unmatched
// items fell through to a default "Economy" category rather than being
// dropped, which is how an Ebola outbreak and a CBSE exam-marking dispute
// ended up mislabeled as financial content rather than excluded outright.
// Both fixed here: every category now requires an actual, specific
// financial/economic/banking signal (no bare "world"/"government"), and
// there is NO default — an item matching nothing is dropped from the pool
// in main(), not waved through under a fallback label.
const CATEGORY_KEYWORDS = {
  Banking: ["bank", "rbi", "npa", "lending", "deposit", "loan", "credit", "nbfc", "cooperative bank"],
  IPO: ["ipo", "drhp", "public issue", "gmp", "listing gain", "listing premium", "subscri", "stock market debut"],
  Startups: ["startup", "funding round", "unicorn", "seed round", "series a", "series b", "venture capital", "venture funding"],
  AI: ["artificial intelligence funding", "ai startup", "ai investment", "ai regulation", "ai chip", "generative ai", "ai university", "sovereign ai"],
  Corporate: [
    "quarterly result", "q1 result", "q2 result", "q3 result", "q4 result", "earnings", "net profit", "revenue",
    "merger", "acquisition", "shares surge", "shares jump", "shares fall", "stock price",
    // Capital investment / expansion news — missed "Dalmia Bharat lays
    // foundation stone for ₹3100 cr second plant" in testing; a large
    // crore-denominated capex commitment is real corporate/economic news
    // even without a quarterly-earnings frame.
    "crore investment", "cr investment", "foundation stone", "capex", "expansion plan", "new plant",
  ],
  // Requires an actual economic-policy signal — bare "government" or
  // "bill" (which also matches e.g. a citizen-services bill) is too loose.
  Policy: ["monetary policy", "fiscal policy", "union budget", "gst", "tax reform", "trade policy", "rbi policy", "mpc decision", "divestment", "disinvestment", "sebi"],
  // Geopolitical ONLY when tied to a clear economic/market-impact signal
  // OR a major conflict/flashpoint region — wars and military escalation
  // are near-universally market-moving (oil, defense stocks, currency,
  // trade routes) even when a specific headline doesn't use financial
  // vocabulary itself. Testing against the real 07-15 run caught this:
  // a Trump/Iran bombing-threat story was wrongly dropped under the
  // original narrower list — exactly the "big geopolitical news that can
  // affect economy" case this whole redesign exists for.
  World: [
    "sanctions", "tariff", "trade war", "embargo", "oil price", "opec", "supply chain", "blockade",
    "central bank", "federal reserve", "interest rate decision", "global recession", "energy crisis",
    "currency crisis", "shipping route", "strait of hormuz",
    "iran", "israel", "gaza", "ukraine", "russia", "ceasefire", "military strike", "invasion",
    "conflict escalation", "diplomatic crisis", "missile strike",
  ],
  Economy: [
    "inflation", "gdp", "trade deficit", "forex", "rupee", "sensex", "nifty", "stock market", "stocks",
    "economic growth", "recession", "unemployment rate", "fiscal deficit", "current account",
    "repo rate", "wholesale price", "consumer price",
    // Stock-movement vocabulary — near-exclusively financial in headline
    // usage; missed "Glenmark Pharmaceuticals Ltd soars 0.08%" without
    // these. "buzzing stocks" already covered by "stocks" above.
    "soars", "surges", "rallies", "plunges", "tumbles", "slips",
  ],
};

function guessCategory(text) {
  const lower = ` ${text.toLowerCase()} `;
  for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some((kw) => lower.includes(kw))) return cat;
  }
  return null; // no confident match — dropped by the caller, not defaulted
}

// Google News RSS titles bake the publisher name onto the end (e.g.
// "SBI Funds IPO subscribed 1.25x - India Infoline") — redundant since
// `source` already carries that, and it looks broken in a headline. Only
// strips when the suffix matches the item's own `source` field (allowing
// for minor punctuation like a trailing ".com"), so a genuine title
// ending in " - Details" or similar (seen on direct-publisher feeds,
// which don't have this problem) is never touched.
function stripSourceSuffix(headline, source) {
  if (!source) return headline;
  const escaped = source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\\\.com$/, "(\\.com)?");
  const re = new RegExp(`\\s*-\\s*${escaped}\\s*$`, "i");
  return headline.replace(re, "").trim();
}

function slugify(title, link) {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60);
  // Short hash suffix so two similarly-worded headlines on the same day
  // never collide on id — link is unique per item even when titles are
  // near-identical after slugification.
  let hash = 0;
  for (let i = 0; i < link.length; i++) hash = (hash * 31 + link.charCodeAt(i)) >>> 0;
  return `${base}-${hash.toString(36).slice(0, 6)}`;
}

function loadFlagshipHeadlines() {
  try {
    const edition = JSON.parse(fs.readFileSync(EDITION_PATH, "utf8"));
    return (edition.stories || []).map((s) => s.headline).filter(Boolean);
  } catch {
    return [];
  }
}

async function loadExistingQuickReads(store) {
  try {
    const raw = await store.get("feed", { type: "text" });
    return raw ? JSON.parse(raw) : { generatedAt: null, items: [] };
  } catch {
    return { generatedAt: null, items: [] };
  }
}

// Clean up an RSS <description> snippet: strip any leftover HTML entities/
// tags Google News sometimes includes, and trim to a true "1-minute read"
// length rather than the raw ~220-char RSS cut.
function cleanSnippet(raw) {
  return String(raw || "")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 200);
}

// ---------- Main board ("board") ----------------------------------------
// 2026-12-19: when the day's researched (flagship) stories fall short of
// BOARD_TARGET, the top Quick Reads move to the home page's main board,
// each with a short explainer shown in a pop-up. Items moved to the board
// are removed from the Quick Reads feed so the two never repeat. Explainers
// are written ONLY from the fetched original article (source-anchored), by
// the 500/day model, in one batched call per run, and reused across runs
// by item id so a story that stays on the board costs one call in total.
const BOARD_TARGET = parseInt(process.env.BOARD_TARGET || "15", 10);

// Mirrors lib/getData.ts getHomeStories(): today's edition, topped up with
// the latest archived day's stories, capped at 15. The board must count
// (and avoid repeating) everything the home page already shows above it.
function homePageStories() {
  try {
    const edition = JSON.parse(fs.readFileSync(EDITION_PATH, "utf8"));
    const today = (edition.stories || []).slice(0, 15);
    if (today.length >= 15) return today;
    const archiveDir = path.join(path.dirname(EDITION_PATH), "archive");
    const index = JSON.parse(fs.readFileSync(path.join(archiveDir, "index.json"), "utf8"));
    const entries = Array.isArray(index) ? index : index.entries || [];
    const prev = entries.find((e) => e.date !== edition.date);
    if (!prev) return today;
    const prevEdition = JSON.parse(fs.readFileSync(path.join(archiveDir, `${prev.date}.json`), "utf8"));
    const slugs = new Set(today.map((x) => x.slug));
    return [...today, ...(prevEdition.stories || []).filter((x) => !slugs.has(x.slug))].slice(0, 15);
  } catch {
    try {
      return (JSON.parse(fs.readFileSync(EDITION_PATH, "utf8")).stories || []).slice(0, 15);
    } catch {
      return [];
    }
  }
}

// The board is stricter than Quick Reads: Indian business, banking,
// markets, policy and economy first; no entertainment/sport, no live blogs,
// and world news only when it names India.
const BOARD_CATEGORIES = new Set(["Banking", "Economy", "Policy", "Corporate", "IPO", "Startups", "AI", "World"]);
const BOARD_BLOCK = /\b(box office|movie|film|bollywood|ott|trailer|web series|cricket|ipl|match|tournament|celebrity|horoscope|zodiac|recipe|weather)\b/i;
const LIVE_BLOG = /\b(live updates?|live blog|share price live|stock market live|today live)\b|\blive:/i;
// isSameEvent misses same-company follow-ups worded differently ("Carlsberg
// India IPO fully subscribed" vs "Carlsberg India IPO: brewing opportunity").
// For the board only: a shared distinctive proper noun plus one more shared
// keyword counts as the same story. A false match just leaves the item in
// Quick Reads, so erring towards exclusion is cheap.
const COMMON_NAMES = new Set(["india", "indian", "indias", "rbi", "sebi", "govt", "government", "centre", "union", "bank", "banks", "us", "usa", "uk", "china", "pm", "modi", "sensex", "nifty", "bse", "nse", "budget", "gst", "fy27", "fy28", "the", "why", "how", "what", "new", "rs", "crore", "lakh"]);
function words(h) {
  return (h || "").replace(/[’']s\b/g, "").split(/[^A-Za-z0-9]+/).filter(Boolean);
}
function sameStoryForBoard(a, b) {
  if (isSameEvent(a, b)) return true;
  const wa = words(a), wb = words(b);
  const names = (ws) => new Set(ws.filter((w) => /^[A-Z]/.test(w) && w.length >= 3 && !COMMON_NAMES.has(w.toLowerCase())).map((w) => w.toLowerCase()));
  const keys = (ws) => new Set(ws.filter((w) => w.length >= 3).map((w) => w.toLowerCase()).filter((w) => !COMMON_NAMES.has(w)));
  const na = names(wa), nb = names(wb);
  const sharedName = [...na].some((n) => nb.has(n));
  if (!sharedName) return false;
  const ka = keys(wa), kb = keys(wb);
  return [...ka].filter((k) => kb.has(k)).length >= 2;
}

function boardEligible(item) {
  const h = item.headline || "";
  if (!BOARD_CATEGORIES.has(item.category)) return false;
  if (BOARD_BLOCK.test(h) || LIVE_BLOG.test(h)) return false;
  if (item.category === "World" && !/\bindia|indian\b/i.test(`${h} ${item.snippet || ""}`)) return false;
  return true;
}

const EXPLAINER_PROMPT = `You write short explainers for Why Today, an Indian financial news publication for bankers and finance professionals.

For EACH article below, write an explainer of 150-200 words in total (count them), in three parts:
- "whatHappened": the news itself, with the key figures, names and dates the article gives: 60-80 words.
- "whyItMatters": why it matters for India's economy, markets, banks, businesses or savers, using the article's own context, reasons and quotes: 60-80 words.
- "whatNext": what to watch next (dates, decisions, deadlines the article mentions): 25-40 words. Use "" if the article gives no basis for it.
Aim for the full length whenever the article has enough detail; only go shorter when the article itself is short.

Strict rules:
- Use ONLY facts stated in that article's text. Do not add figures, names, dates or background from memory, even if you believe them to be true.
- If the article text is a paywall notice, a cookie page or otherwise not the actual report, set all three fields to "".
- Plain English, neutral tone, no headings or markdown, no hype.

Return ONLY a JSON object of the exact shape {"items": [{"id": "...", "whatHappened": "...", "whyItMatters": "...", "whatNext": "..."}]}, one entry per article, using the given ids. No other text.`;

async function writeExplainers(articles) {
  if (!API_KEY || articles.length === 0) return new Map();
  const body = articles
    .map((a) => `ARTICLE id=${a.id}\nHEADLINE: ${a.headline}\nSOURCE: ${a.source}\nTEXT:\n${a.text.slice(0, 6000)}`)
    .join("\n\n=====\n\n");
  const models = [FALLBACK_MODEL, MODEL];
  for (const model of models) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await fetch(`${GEMINI_API_BASE}/${model}:generateContent`, {
          method: "POST",
          headers: { "x-goog-api-key": API_KEY, "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: EXPLAINER_PROMPT }] },
            contents: [{ role: "user", parts: [{ text: body }] }],
            generationConfig: { maxOutputTokens: Math.min(32000, articles.length * 600 + 1000), responseMimeType: "application/json", temperature: 0.2 },
          }),
          signal: AbortSignal.timeout(120000),
        });
        if (!res.ok) {
          const bodyText = await res.text();
          const err = new Error(`HTTP ${res.status}`);
          err.status = res.status;
          err.body = bodyText;
          throw err;
        }
        const data = await res.json();
        const text = data.candidates?.[0]?.content?.parts?.filter((p) => !p.thought).map((p) => p.text || "").join("") ?? "";
        const parsed = JSON.parse(extractJson(text));
        const list = Array.isArray(parsed) ? parsed : parsed?.items;
        if (!Array.isArray(list)) throw new Error("explainer response had no items array");
        const out = new Map();
        for (const e of list) {
          const parts = ["whatHappened", "whyItMatters", "whatNext"].map((k) => (typeof e?.[k] === "string" ? e[k].trim() : ""));
          if (e?.id && parts[0] && parts[1]) {
            out.set(String(e.id), { whatHappened: parts[0], whyItMatters: parts[1], whatNext: parts[2] });
          }
        }
        return out;
      } catch (e) {
        const longWindow = e.status === 429 && describeQuotaViolations(e.body || "").isLongWindow;
        if (e.status === 429 && !longWindow && attempt < 3) {
          await new Promise((r) => setTimeout(r, 8000 * attempt));
          continue;
        }
        if (!e.status && attempt < 3) continue; // malformed JSON: retry same model
        console.warn(`Board explainers failed on ${model}: ${e.message}`);
        break; // next model
      }
    }
  }
  return new Map();
}

async function buildBoard(rankedItems, existingFeed, altLinksById = new Map()) {
  const home = homePageStories();
  const need = Math.max(0, BOARD_TARGET - home.length);
  if (need === 0) {
    console.log(`Main board: home page already shows ${BOARD_TARGET} stories — no board this run.`);
    return { board: [], rest: rankedItems };
  }
  const homeHeadlines = home.map((x) => x.headline).filter(Boolean);
  const picked = [];
  for (const item of rankedItems) {
    if (picked.length >= need) break;
    if (!boardEligible(item)) continue;
    if (homeHeadlines.some((h) => sameStoryForBoard(item.headline, h))) continue; // e.g. yesterday's carried-over story
    picked.push(item);
  }
  const pickedIds = new Set(picked.map((p) => p.id));
  const rest = rankedItems.filter((x) => !pickedIds.has(x.id));
  const previous = new Map((existingFeed.board || []).map((b) => [b.id, b]));

  // Reuse explainers from earlier runs; fetch articles only for new ones.
  const toWrite = [];
  for (const item of picked) {
    if (previous.get(item.id)?.explainer) continue;
    // Prefer a direct publisher link: Google News redirect links in their
    // current format can't be decoded, so their article can't be fetched.
    const candidates = [item.link, ...(altLinksById.get(item.id) || [])].filter(Boolean);
    const direct = candidates.filter((u) => !/news\.google\.com/.test(u));
    const urls = direct.length ? direct.slice(0, 2) : candidates.slice(0, 1);
    if (urls.length === 0) continue;
    try {
      const fetched = await fetchStorySources({ officialSources: urls.map((url) => ({ url, label: item.source })) });
      if (fetched[0]?.text) {
        toWrite.push({ id: item.id, headline: item.headline, source: item.source, text: fetched[0].text, url: fetched[0].url });
      }
    } catch {
      /* unfetchable: this card keeps its short summary */
    }
  }
  const written = await writeExplainers(toWrite);
  const resolvedUrl = new Map(toWrite.map((a) => [a.id, a.url]));

  const board = picked.map((item) => {
    const prev = previous.get(item.id);
    const explainer = prev?.explainer || written.get(item.id) || null;
    const link = prev?.link || resolvedUrl.get(item.id) || item.link;
    return { ...item, link, explainer };
  });
  const reused = board.filter((b) => previous.get(b.id)?.explainer).length;
  console.log(
    `Main board: ${board.length} item(s) to fill ${need} slot(s) (home page shows ${home.length}); explainers: ${board.filter((b) => b.explainer).length} ` +
      `(${written.size} new, ${reused} reused, ${board.length - written.size - reused} without one: article not fetchable or model skipped it).`
  );
  return { board, rest };
}

async function main() {
  const store = quickReadsStore();

  console.log("Fetching RSS pool (reusing generate-edition.js's cross-outlet-deduped fetch)...");
  const pool = await fetchRssHeadlines();
  console.log(`Pool: ${pool.length} distinct events.`);

  const flagshipHeadlines = loadFlagshipHeadlines();
  console.log(`Excluding anything matching today's ${flagshipHeadlines.length} flagship stories.`);

  const filtered = pool.filter((item) => !flagshipHeadlines.some((h) => isSameEvent(item.title, h)));

  // Attach category now (not later per-item in the loop) so the
  // no-confident-match items can be dropped BEFORE the LIMIT cap — a
  // story that doesn't clearly affect economy/finance/banking shouldn't
  // occupy one of the 40 slots just because it happened to rank high on
  // corroboration; dropping it here lets a genuinely relevant item further
  // down the pool take that slot instead.
  const categorized = filtered
    .map((item) => ({ ...item, category: guessCategory(`${item.title} ${item.snippet || ""}`) }))
    .filter((item) => item.category !== null);
  console.log(`${filtered.length} events after flagship-dedup -> ${categorized.length} with a confident financial/economic/banking or market-relevant-geopolitical match (dropped ${filtered.length - categorized.length} with no clear relevance).`);

  // Rank: multi-outlet corroboration first (the "major" signal), then
  // recency as the tiebreaker within each corroboration tier.
  categorized.sort((a, b) => {
    const corrA = (a.sources || [a.source]).length;
    const corrB = (b.sources || [b.source]).length;
    if (corrB !== corrA) return corrB - corrA;
    return b.pubMs - a.pubMs;
  });

  const selected = categorized.slice(0, LIMIT);
  console.log(`Selected top ${selected.length} (by corroboration, then recency) for enrichment + image-fetch + publish.`);

  // One batched call for the whole selection — same per-batch-not-per-
  // item cost reasoning as the flagship pipeline's RSS-seeded search.
  // Fails open: enrichment is a quality improvement, not a hard
  // dependency, so any failure here (missing key, quota, network, a
  // malformed response) falls back to the plain extractive snippet and
  // keyword-based image query for every item, exactly as before this
  // enrichment step existed — never blocks the run.
  let enrichment = null;
  if (process.env.GEMINI_API_KEY && selected.length > 0) {
    try {
      enrichment = await enrichWithSummaries(selected);
      console.log(`Enrichment succeeded: ${enrichment.length} blurbs + image queries.`);
    } catch (e) {
      console.warn(`Enrichment unavailable this run (${e.message}) — falling back to plain extractive snippets and keyword-based image queries.`);
    }
  } else {
    console.log("GEMINI_API_KEY not set — skipping enrichment, using plain extractive snippets.");
  }

  const pexelsKey = process.env.PEXELS_API_KEY;
  const existing = await loadExistingQuickReads(store);
  const existingById = new Map((existing.items || []).map((it) => [it.id, it]));

  const items = [];
  for (let idx = 0; idx < selected.length; idx++) {
    const item = selected[idx];
    const id = slugify(item.title, item.link || item.title);
    const category = item.category;
    const enriched = enrichment?.[idx];

    // Skip re-fetching an image for an item we already have from a
    // previous run (same id = same link) — keeps repeat runs cheap on
    // the Pexels quota, only new items cost a fetch.
    let image = existingById.get(id)?.image ?? null;
    if (!image && pexelsKey) {
      image = await fetchPexelsImage(
        { headline: item.title, category, imageQueryOverride: enriched?.imageQuery },
        pexelsKey
      );
    }

    const headline = stripSourceSuffix(item.title, item.source);
    let snippet;
    if (enriched?.blurb) {
      // The model was explicitly instructed not to repeat the headline,
      // so a genuine LLM-written blurb is trusted directly — no need for
      // the extractive path's redundancy check below.
      snippet = String(enriched.blurb).trim();
    } else {
      snippet = stripSourceSuffix(cleanSnippet(item.snippet), item.source);
      // Google News RSS descriptions are frequently just the title again,
      // sometimes with a trailing source name or fragment tacked on (e.g.
      // headline + " Outlook..." from an incompletely-stripped suffix) —
      // showing that as a "snippet" is redundant, not a real extra line.
      // Checks BOTH directions (previously only caught headline-starts-
      // with-snippet, missing the more common snippet-starts-with-
      // headline-plus-junk case) via a substring/overlap check rather
      // than requiring an exact match.
      const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
      const normHeadline = normalize(headline);
      const normSnippet = normalize(snippet);
      const tooSimilar =
        !normSnippet ||
        normHeadline === normSnippet ||
        normHeadline.startsWith(normSnippet) ||
        normSnippet.startsWith(normHeadline) ||
        (normSnippet.length < normHeadline.length * 1.3 && normHeadline.includes(normSnippet.slice(0, Math.floor(normSnippet.length * 0.85))));
      if (tooSimilar) snippet = "";
    }

    items.push({
      id,
      headline,
      snippet,
      category,
      source: item.source || "News",
      corroboratedBy: (item.sources || [item.source]).filter((s, i, arr) => arr.indexOf(s) === i),
      link: item.link || null,
      publishedAt: item.pubDate || null,
      image,
    });
  }

  // Top items go to the home page's main board (with explainers) when the
  // researched edition is short; they are removed from the Quick Reads
  // list so nothing appears in both places.
  const altLinksById = new Map(selected.map((it) => [slugify(it.title, it.link || it.title), it.altLinks || []]));
  const { board, rest } = await buildBoard(items, existing, altLinksById);

  const output = {
    generatedAt: new Date().toISOString(),
    items: rest,
    board,
  };

  await store.set("feed", JSON.stringify(output));
  console.log(`Wrote ${rest.length} Quick Reads + ${board.length} main-board item(s) to Netlify Blobs (store: why-today-quick-reads, key: feed).`);
  console.log(`Corroborated by 2+ outlets: ${items.filter((i) => i.corroboratedBy.length >= 2).length}/${items.length}`);
  console.log(`With image: ${items.filter((i) => i.image).length}/${items.length}`);
}

if (require.main === module) {
  main().catch((err) => {
    console.error("\nQuick Reads generation failed:", err.message);
    process.exit(1);
  });
}

module.exports = { guessCategory, slugify, cleanSnippet, buildBoard, writeExplainers };
