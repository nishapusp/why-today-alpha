#!/usr/bin/env node
// Uploads openings.json to Netlify Blobs (store why-today-careers, key latest).
// The site reads it at request time, so publishing needs no deploy.
const fs = require("fs");
const { getStore } = require("@netlify/blobs");

(async () => {
  const d = JSON.parse(fs.readFileSync("openings.json", "utf8"));
  const store = getStore({ name: "why-today-careers", siteID: process.env.NETLIFY_SITE_ID, token: process.env.NETLIFY_AUTH_TOKEN });
  await store.set("latest", JSON.stringify(d));
  console.log(`synced ${d.date}: ${d.jobs.length} openings`);
})().catch((e) => { console.error(e); process.exit(1); });
