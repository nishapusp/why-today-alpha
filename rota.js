#!/usr/bin/env node
// Which sites to search today.
//   node rota.js                 lists the groups due today (IST), most overdue first
//   node rota.js done <id> ...   marks groups as checked and sets their next date
const fs = require("fs"), path = require("path");
const file = path.join(__dirname, "rota.json");
const d = JSON.parse(fs.readFileSync(file, "utf8"));
const today = process.env.ROTA_TODAY || new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
const add = (s, n) => new Date(Date.parse(s) + n * 864e5).toISOString().slice(0, 10);
const [cmd, ...ids] = process.argv.slice(2);
if (cmd === "done") {
  const bad = ids.filter((id) => !d.groups.some((g) => g.id === id));
  if (!ids.length || bad.length) { console.error("unknown or missing group id: " + bad.join(", ")); process.exit(1); }
  for (const g of d.groups) if (ids.includes(g.id)) { g.last = today; g.next = add(today, g.every); }
  fs.writeFileSync(file, '{\n "groups": [\n' + d.groups.map((g) => "  " + JSON.stringify(g)).join(",\n") + "\n ]\n}\n");
  console.log("marked " + ids.join(", "));
} else {
  const due = d.groups.filter((g) => g.next <= today).sort((a, b) => a.next.localeCompare(b.next) || a.every - b.every);
  console.log(`Due ${today}:`);
  for (const g of due) console.log(`- ${g.id} (every ${g.every}d, last ${g.last || "not yet"}): ${g.sites.join(", ")}`);
}
