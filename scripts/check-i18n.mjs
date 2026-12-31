// Verifies src/i18n/mm.json has exactly the same keys as src/i18n/en.json.
// Run with: npm run check:i18n
import fs from "node:fs";

const load = (f) => JSON.parse(fs.readFileSync(new URL(`../src/i18n/${f}`, import.meta.url), "utf8"));
const flatten = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([k, v]) =>
    typeof v === "object" && v !== null ? flatten(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );

const en = new Set(flatten(load("en.json")));
const mm = new Set(flatten(load("mm.json")));
const missing = [...en].filter((k) => !mm.has(k));
const extra = [...mm].filter((k) => !en.has(k));

if (missing.length || extra.length) {
  if (missing.length) console.error("Missing in mm.json:\n  " + missing.join("\n  "));
  if (extra.length) console.error("Extra in mm.json:\n  " + extra.join("\n  "));
  process.exit(1);
}
console.log(`i18n OK — ${en.size} keys match in en.json and mm.json`);
