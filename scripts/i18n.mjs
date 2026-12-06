#!/usr/bin/env node
// Translation workflow for the HCFM site. No automatic translation anywhere:
// French text is written and signed off by people, through a spreadsheet.
//
//   npm run i18n:check                 status of every page and content file
//   npm run i18n:export                one CSV per content file -> translations/fr/
//   npm run i18n:export -- --open      only rows that still need work
//   npm run i18n:export -- --ns home   only the given content file(s), comma separated
//   npm run i18n:export -- --sep ";"   semicolon-separated (French-locale Excel)
//   npm run i18n:import -- translations/fr/home.csv [more files...]
//
// Spreadsheet columns:
//   key      where the text lives (do not edit)
//   status   missing | draft | reviewed | stale. Type "reviewed" to sign a row off.
//   english  the current English (do not edit; used to detect English changes)
//   french   the translation
//   notes    free text for the reviewer; ignored on import
//   hash     fingerprint of the English at export time (do not edit)
//
// On import, every non-empty French cell is saved. A row marked "reviewed" is signed
// off against the English it was reviewed against. If the English on the site has
// changed since the export, the text is saved but NOT signed off, and the row is listed.
//
// Hashing and flattening must match app/lib/i18n/content.js exactly.

import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, mkdtempSync, rmSync } from "node:fs";
import { join, dirname, resolve, basename } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT = join(ROOT, "content");
const LOCALE = "fr";
const REVIEW_FILE = join(CONTENT, LOCALE, "_review.json");
const STATUSES = ["missing", "draft", "reviewed", "stale"];

// ---- shared with content.js -------------------------------------------------

const hashText = (text) => createHash("sha1").update(String(text)).digest("hex").slice(0, 12);

function flatten(obj, prefix = "", out = {}) {
  if (typeof obj === "string") out[prefix] = obj;
  else if (Array.isArray(obj)) obj.forEach((v, i) => flatten(v, prefix ? `${prefix}.${i}` : String(i), out));
  else if (obj && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj)) if (!k.startsWith("_")) flatten(v, prefix ? `${prefix}.${k}` : k, out);
  }
  return out;
}

// ---- files ------------------------------------------------------------------

const readJson = (file, fallback) => (existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : fallback);
const writeJson = (file, data) => writeFileSync(file, JSON.stringify(data, null, 2) + "\n", "utf8");

const namespaces = readdirSync(join(CONTENT, "en"))
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.slice(0, -5))
  .sort();

const en = Object.fromEntries(namespaces.map((ns) => [ns, readJson(join(CONTENT, "en", `${ns}.json`))]));
const tr = Object.fromEntries(namespaces.map((ns) => [ns, readJson(join(CONTENT, LOCALE, `${ns}.json`), {})]));
const review = readJson(REVIEW_FILE, {});

// routes.js is an ES module in a package without "type": "module"; load a copy as .mjs
// so this script works on any Node version.
async function loadRoutes() {
  const dir = mkdtempSync(join(tmpdir(), "hcfm-i18n-"));
  try {
    const file = join(dir, "routes.mjs");
    writeFileSync(file, readFileSync(join(ROOT, "app/lib/i18n/routes.js"), "utf8"));
    return (await import(pathToFileURL(file).href)).routes;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// ---- status -----------------------------------------------------------------

function blocks(ns) {
  const source = flatten(en[ns], ns);
  const target = flatten(tr[ns], ns);
  return Object.entries(source).map(([key, english]) => {
    const french = target[key] || "";
    let status = "missing";
    if (french.trim()) {
      const rec = review[key];
      status = !rec ? "draft" : rec.source === hashText(english) ? "reviewed" : "stale";
    }
    return { key, english, french, status };
  });
}

function orphans(ns) {
  const source = flatten(en[ns], ns);
  return Object.keys(flatten(tr[ns], ns)).filter((k) => !(k in source));
}

const count = (list) => {
  const c = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  list.forEach((b) => c[b.status]++);
  return c;
};

async function check() {
  const routes = await loadRoutes();
  const pad = (s, n) => String(s).padEnd(n);
  const head = `${pad("", 26)}${pad("blocks", 8)}${STATUSES.map((s) => pad(s, 10)).join("")}`;

  console.log(`\nContent files (${LOCALE})\n${head}`);
  for (const ns of namespaces) {
    const c = count(blocks(ns));
    const total = Object.values(c).reduce((a, b) => a + b, 0);
    console.log(`${pad(ns, 26)}${pad(total, 8)}${STATUSES.map((s) => pad(c[s], 10)).join("")}`);
  }

  console.log(`\nPages (${LOCALE}): a page goes live once every block it uses has been signed off`);
  for (const r of routes) {
    const c = count(r.ns.flatMap(blocks));
    const total = Object.values(c).reduce((a, b) => a + b, 0);
    const todo = c.missing + c.draft;
    const state = todo ? `not live (${todo} of ${total} blocks to go)` : c.stale ? `LIVE, ${c.stale} block(s) to re-check` : "LIVE";
    console.log(`${pad(r[LOCALE], 34)}${state}`);
  }

  const lost = namespaces.flatMap(orphans);
  const unknownReviews = Object.keys(review).filter((k) => !namespaces.some((ns) => k in flatten(en[ns], ns)));
  if (lost.length) console.log(`\nFrench text with no English counterpart (safe to delete):\n  ${lost.join("\n  ")}`);
  if (unknownReviews.length) console.log(`\nSign-offs for keys that no longer exist:\n  ${unknownReviews.join("\n  ")}`);

  const broken = namespaces.flatMap((ns) =>
    blocks(ns)
      .filter((b) => b.french.trim())
      .map((b) => [b.key, markupProblem(b.english, b.french)])
      .filter(([, problem]) => problem)
  );
  if (broken.length) {
    console.log(`\nFrench text whose links, {placeholders} or **bold**/*italic* markers differ from the English:`);
    broken.forEach(([k, problem]) => console.log(`  ${k}: ${problem}`));
    process.exitCode = 1;
  }
  console.log("");
}

// The French must keep the same link targets, {placeholders} and emphasis markers as the
// English, or links break and placeholders show up as raw text on the page.
function markupProblem(english, french) {
  const sig = (t) => ({
    links: (t.match(/\]\(([^)]+)\)/g) || []).sort().join(" "),
    placeholders: (t.match(/\{\w+\}/g) || []).sort().join(" "),
    bold: (t.match(/\*\*/g) || []).length,
    italic: (t.replace(/\*\*/g, "").match(/\*/g) || []).length,
  });
  const a = sig(english), b = sig(french);
  return Object.keys(a)
    .filter((k) => a[k] !== b[k])
    .map((k) => `${k} (en: ${a[k] || "none"} / fr: ${b[k] || "none"})`)
    .join("; ");
}

// ---- CSV --------------------------------------------------------------------

const COLUMNS = ["key", "status", "english", "french", "notes", "hash"];

function toCsv(rows, sep) {
  const cell = (v) => {
    const s = String(v ?? "");
    return /["\r\n]/.test(s) || s.includes(sep) || /^\s|\s$/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return "﻿" + [COLUMNS, ...rows.map((r) => COLUMNS.map((c) => r[c]))].map((r) => r.map(cell).join(sep)).join("\r\n") + "\r\n";
}

function parseCsv(text) {
  text = text.replace(/^﻿/, "");
  const firstLine = text.slice(0, text.search(/\r?\n|$/));
  const sep = [",", ";", "\t"].sort((a, b) => firstLine.split(b).length - firstLine.split(a).length)[0];
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"' && cell === "") quoted = true;
    else if (ch === sep) { row.push(cell); cell = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += ch;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  const header = rows.shift().map((h) => h.trim().toLowerCase());
  return rows
    .filter((r) => r.some((c) => c.trim()))
    .map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ""])));
}

// ---- export -----------------------------------------------------------------

function arg(name) {
  const i = process.argv.indexOf(name);
  return i > -1 ? process.argv[i + 1] : undefined;
}

function exportCsv() {
  const only = arg("--ns")?.split(",").map((s) => s.trim());
  const sep = arg("--sep") === "tab" ? "\t" : arg("--sep") || ",";
  const open = process.argv.includes("--open");
  const outDir = join(ROOT, "translations", LOCALE);
  mkdirSync(outDir, { recursive: true });

  for (const ns of only || namespaces) {
    if (!en[ns]) { console.error(`Unknown content file: ${ns}`); process.exitCode = 1; continue; }
    const rows = blocks(ns)
      .filter((b) => !open || b.status !== "reviewed")
      .map((b) => ({ ...b, notes: "", hash: hashText(b.english) }));
    if (!rows.length) { console.log(`${ns}: nothing to do`); continue; }
    const file = join(outDir, `${ns}.csv`);
    writeFileSync(file, toCsv(rows, sep), "utf8");
    console.log(`${ns}: ${rows.length} rows -> ${file}`);
  }
}

// ---- French typography --------------------------------------------------------

// French puts a non-breaking space before : ; ? ! % and inside « ». Reviewers type ordinary
// spaces (or none inside guillemets), so lines can break in the wrong place. This only turns
// an ordinary space that is already there into the right non-breaking one, and adds the space
// inside « » if missing. It never adds a space before : ? etc., so links, {placeholders} and
// times such as 10:30 are untouched. Typography only: no words are changed.
const NBSP = "\u00A0"; // before the colon and inside guillemets
const NNBSP = "\u202F"; // narrow, before ; ? ! %
export function frenchSpacing(text) {
  return text
    .replace(/[ \u00A0\u202F]+:/g, NBSP + ":")
    .replace(/[ \u00A0\u202F]+([;?!%])/g, NNBSP + "$1")
    .replace(/«[ \u00A0\u202F]*/g, "«" + NBSP)
    .replace(/[ \u00A0\u202F]*»/g, NBSP + "»");
}

// ---- import -----------------------------------------------------------------

// Put a value at "ns.a.0.b" inside the French tree, shaping arrays/objects like the English.
function setPath(nsTree, enTree, path, value) {
  let node = nsTree, model = enTree;
  for (let i = 0; i < path.length; i++) {
    const p = Array.isArray(model) ? Number(path[i]) : path[i];
    if (i === path.length - 1) { node[p] = value; return; }
    const nextModel = model[p];
    if (node[p] == null || typeof node[p] !== "object") node[p] = Array.isArray(nextModel) ? [] : {};
    node = node[p];
    model = nextModel;
  }
}

function importCsv(files) {
  if (!files.length) { console.error("Give one or more CSV files to import."); process.exit(1); }
  const sourceIndex = Object.assign({}, ...namespaces.map((ns) => flatten(en[ns], ns)));
  const touched = new Set();
  const report = { saved: 0, signed: 0, unsigned: 0, skipped: [], englishChanged: [] };

  for (const file of files) {
    const raw = readFileSync(file);
    const text = raw.toString("utf8");
    if (text.includes("�")) {
      console.error(`${file}: not saved as UTF-8, so accents would be damaged. In Excel use "Save As > CSV UTF-8".`);
      process.exit(1);
    }
    const rows = parseCsv(text);
    if (!rows.length || !("key" in rows[0]) || !("french" in rows[0])) {
      console.error(`${file}: needs at least the columns "key" and "french".`);
      process.exit(1);
    }

    for (const row of rows) {
      const key = row.key.trim();
      const french = frenchSpacing(row.french.replace(/\r\n/g, "\n"));
      if (!french.trim()) continue;
      if (!(key in sourceIndex)) { report.skipped.push(key); continue; }

      const [ns, ...path] = key.split(".");
      setPath(tr[ns], en[ns], path, french);
      touched.add(ns);
      report.saved++;

      const current = hashText(sourceIndex[key]);
      const reviewedAgainst = (row.hash || "").trim() || current;
      const wantsSignOff = row.status?.trim().toLowerCase() === "reviewed";
      if (wantsSignOff && reviewedAgainst === current) {
        review[key] = { source: current };
        report.signed++;
      } else {
        if (wantsSignOff) report.englishChanged.push(key);
        // New or changed French without a valid sign-off is a draft again.
        const prev = flatten(readJson(join(CONTENT, LOCALE, `${ns}.json`), {}), ns)[key];
        if (prev !== french || wantsSignOff) delete review[key];
        report.unsigned++;
      }
    }
  }

  for (const ns of touched) writeJson(join(CONTENT, LOCALE, `${ns}.json`), tr[ns]);
  const sorted = Object.fromEntries(Object.keys(review).sort().map((k) => [k, review[k]]));
  writeJson(REVIEW_FILE, sorted);

  console.log(`Saved ${report.saved} French blocks (${report.signed} signed off, ${report.unsigned} left as draft).`);
  if (report.englishChanged.length)
    console.log(`\nMarked reviewed, but the English has changed since export (saved as draft, re-export to review):\n  ${report.englishChanged.join("\n  ")}`);
  if (report.skipped.length) console.log(`\nUnknown keys, skipped:\n  ${report.skipped.join("\n  ")}`);
  console.log("\nRun `npm run i18n:check` to see which pages are now live.");
}

// ---- main -------------------------------------------------------------------

const [cmd, ...rest] = process.argv.slice(2);
if (cmd === "check") await check();
else if (cmd === "export") exportCsv();
else if (cmd === "import") importCsv(rest.filter((a) => !a.startsWith("--")).map((f) => resolve(f)));
else {
  console.log("Usage: node scripts/i18n.mjs check | export [--open] [--ns a,b] [--sep ;] | import <file.csv>...");
  process.exitCode = 1;
}
