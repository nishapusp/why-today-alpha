#!/usr/bin/env node
/**
 * Publish the edition to Netlify Blobs so the site shows it WITHOUT a
 * production deploy (2026-12-25). Each deploy costs 15 Netlify credits and the
 * news bots used to trigger ~250 a month just to show new JSON.
 *
 * Uploads (store "why-today-edition", read by lib/editionStore.ts):
 *   edition/latest   <- data/edition.json
 *   glossary/latest  <- data/glossary.json
 *   archive/index    <- data/archive/index.json
 *   archive/<date>   <- data/archive/<date>.json  (newest ARCHIVE_DAYS, or all with --all)
 *   cards/<file>.png <- public/cards/*.png        (with --cards: renders them first)
 *   meta             <- { syncedAt, commit }      (written LAST, so readers never
 *                                                   switch to a half-written sync)
 *
 * Usage:
 *   node scripts/sync-edition-blobs.js [--cards] [--all] [--mark-skip]
 *
 *   --mark-skip  after a successful sync, if HEAD is an unpushed commit, append
 *                "[skip netlify]" to its message so the coming push does not
 *                deploy. If the sync fails, nothing is marked and the push
 *                deploys as before, so content is never lost. Always exits 0.
 *
 * Env: NETLIFY_SITE_ID, NETLIFY_AUTH_TOKEN (same secrets the digest and push
 * notification scripts use). Without them the script does nothing.
 */
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const DATA = path.join(ROOT, "data");
const CARDS = path.join(ROOT, "public", "cards");
const STORE = "why-today-edition";
const ARCHIVE_DAYS = 7;
const SKIP = "[skip netlify]";

const args = new Set(process.argv.slice(2));
const markSkip = args.has("--mark-skip");

function sh(cmd) {
  return execSync(cmd, { cwd: ROOT, stdio: ["ignore", "pipe", "pipe"] }).toString().trim();
}

async function sync() {
  const siteID = process.env.NETLIFY_SITE_ID;
  const token = process.env.NETLIFY_AUTH_TOKEN;
  if (!siteID || !token) throw new Error("NETLIFY_SITE_ID / NETLIFY_AUTH_TOKEN not set");
  const { getStore } = require("@netlify/blobs");
  const store = getStore({ name: STORE, siteID, token });

  const putFile = async (key, file) => {
    const text = fs.readFileSync(file, "utf8");
    JSON.parse(text); // never publish a broken file
    await store.set(key, text);
  };

  let n = 0;
  await putFile("edition/latest", path.join(DATA, "edition.json")); n++;
  if (fs.existsSync(path.join(DATA, "glossary.json"))) { await putFile("glossary/latest", path.join(DATA, "glossary.json")); n++; }

  const indexFile = path.join(DATA, "archive", "index.json");
  if (fs.existsSync(indexFile)) {
    await putFile("archive/index", indexFile); n++;
    const index = JSON.parse(fs.readFileSync(indexFile, "utf8"));
    const dates = (Array.isArray(index) ? index : []).map((e) => e && e.date).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d || ""));
    for (const d of args.has("--all") ? dates : dates.slice(0, ARCHIVE_DAYS)) {
      const f = path.join(DATA, "archive", `${d}.json`);
      if (fs.existsSync(f)) { await putFile(`archive/${d}`, f); n++; }
    }
  }

  if (args.has("--cards")) {
    try {
      execSync("node scripts/generate-share-cards.js", { cwd: ROOT, stdio: "inherit" });
    } catch (e) {
      console.warn(`Share cards could not be rendered (${e.message}); publishing data without new cards.`);
    }
    if (fs.existsSync(CARDS)) {
      for (const f of fs.readdirSync(CARDS)) {
        if (!/^[a-z0-9][a-z0-9-]{0,150}\.png$/.test(f)) continue;
        await store.set(`cards/${f}`, fs.readFileSync(path.join(CARDS, f)));
        n++;
      }
    }
  }

  let commit = "";
  try { commit = sh("git rev-parse --short HEAD"); } catch { /* not a git checkout */ }
  await store.setJSON("meta", { syncedAt: new Date().toISOString(), commit });
  return n;
}

function markHeadSkip() {
  // Only touch a commit that has not been pushed yet.
  let ahead = 0;
  try {
    sh("git fetch -q origin");
    ahead = Number(sh("git rev-list --count @{u}..HEAD"));
  } catch {
    return false;
  }
  if (!ahead) return false;
  const msg = sh("git log -1 --format=%B");
  if (msg.includes(SKIP)) return true;
  fs.writeFileSync(path.join(ROOT, ".git", "WT_SKIP_MSG"), `${msg.trim()} ${SKIP}\n`);
  execSync("git commit --amend --no-verify -F .git/WT_SKIP_MSG", { cwd: ROOT, stdio: "inherit" });
  return true;
}

(async () => {
  try {
    const n = await sync();
    console.log(`Edition published to Blobs (${n} items).`);
    if (markSkip) {
      console.log(markHeadSkip() ? `Marked the pending commit ${SKIP}: this push will not deploy.` : "Nothing unpushed to mark.");
    }
  } catch (e) {
    console.error(`Blobs sync failed: ${e.message}`);
    if (markSkip) {
      console.error("Leaving the commit unmarked, so the push deploys the site as before.");
      process.exit(0);
    }
    process.exit(1);
  }
})();
