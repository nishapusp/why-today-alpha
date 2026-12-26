#!/usr/bin/env node
// Run from the site checkout (main): node ../desk/apply-desk.js ../desk/desk-out/edition.json
// Writes the desk edition to data/edition.json, adds a Pexels photo to each story,
// and folds the edition's vocabulary into data/glossary.json.
const fs = require("fs");
const path = require("path");

async function main() {
  const src = process.argv[2];
  const ed = JSON.parse(fs.readFileSync(src, "utf8"));
  const site = process.cwd();

  const key = process.env.PEXELS_API_KEY;
  if (key) {
    const { fetchPexelsImage } = require(path.join(site, "scripts", "generate-edition.js"));
    for (const s of ed.stories) {
      if (s.headlineImage) continue;
      try {
        const img = await fetchPexelsImage(s, key);
        if (img) s.headlineImage = img;
      } catch (e) {
        console.log(`no photo for ${s.slug}: ${e.message}`);
      }
    }
  } else {
    console.log("PEXELS_API_KEY not set: stories published without photos");
  }

  fs.writeFileSync(path.join(site, "data", "edition.json"), JSON.stringify(ed, null, 2) + "\n");

  const gPath = path.join(site, "data", "glossary.json");
  let glossary = [];
  try { glossary = JSON.parse(fs.readFileSync(gPath, "utf8")); } catch { /* none yet */ }
  const known = new Set(glossary.map((g) => String(g.term).toLowerCase().trim()));
  let added = 0;
  for (const v of ed.vocabulary || []) {
    if (!v || !v.term || !v.definition) continue;
    const k = String(v.term).toLowerCase().trim();
    if (known.has(k)) continue;
    glossary.push({ term: String(v.term).trim(), definition: String(v.definition).trim(), dateAdded: ed.date });
    known.add(k);
    added++;
  }
  if (added) fs.writeFileSync(gPath, JSON.stringify(glossary, null, 1) + "\n");
  console.log(`applied ${ed.stories.length} stories for ${ed.date}; ${added} glossary terms added`);
}

main().catch((e) => { console.error(e); process.exit(1); });
