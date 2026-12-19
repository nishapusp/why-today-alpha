#!/usr/bin/env node
// Uploads a validated day file to Netlify Blobs (store why-today-bankers-desk):
//   latest        -> the newest day (only if this file is not older)
//   day/<date>    -> the whole day
//   story/<slug>  -> each story, for the story pages
// The site reads these at request time, so publishing needs no deploy.
const fs = require("fs");
const { getStore } = require("@netlify/blobs");

(async () => {
  const file = process.argv[2];
  const day = JSON.parse(fs.readFileSync(file, "utf8"));
  const store = getStore({ name: "why-today-bankers-desk", siteID: process.env.NETLIFY_SITE_ID, token: process.env.NETLIFY_AUTH_TOKEN });
  for (const s of day.stories) await store.set(`story/${s.slug}`, JSON.stringify(s));
  await store.set(`day/${day.date}`, JSON.stringify(day));
  const cur = await store.get("latest", { type: "json" }).catch(() => null);
  if (!cur || !cur.date || cur.date <= day.date) await store.set("latest", JSON.stringify(day));
  console.log(`synced ${day.date}: ${day.stories.length} stories${cur && cur.date > day.date ? " (latest kept at " + cur.date + ")" : ""}`);
})().catch((e) => { console.error(e); process.exit(1); });
