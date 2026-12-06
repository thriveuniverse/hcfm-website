// Server-side access to translated content, plus the review status that decides
// whether a French page may be published.
//
// How a block is judged (a "block" is one text value in a content file):
//   missing  - no French text yet
//   draft    - French text exists but has not been signed off
//   reviewed - signed off, and the English has not changed since
//   stale    - signed off, but the English has been edited since: needs another look
//              (still published, so a typo fix in English never takes a French page offline)
//
// Sign-off is recorded in content/fr/_review.json as { key: { source: <hash of English> } }
// by `npm run i18n:import` when the reviewer marks a row "reviewed" in the spreadsheet.

import { createHash } from "node:crypto";
import { content, review } from "../../../content";
import { routeByKey } from "./routes";

export const I18N_PREVIEW = process.env.I18N_PREVIEW === "1";

export function hashText(text) {
  return createHash("sha1").update(String(text)).digest("hex").slice(0, 12);
}

// Flatten nested content into { "ns.path.to.value": "text" }.
export function flatten(obj, prefix = "", out = {}) {
  if (typeof obj === "string") {
    out[prefix] = obj;
  } else if (Array.isArray(obj)) {
    obj.forEach((v, i) => flatten(v, prefix ? `${prefix}.${i}` : String(i), out));
  } else if (obj && typeof obj === "object") {
    // Keys starting with "_" are not for translation (e.g. text already in the target language).
    for (const [k, v] of Object.entries(obj)) if (!k.startsWith("_")) flatten(v, prefix ? `${prefix}.${k}` : k, out);
  }
  return out;
}

// French over English: any French block that exists replaces the English one.
// Missing French blocks fall back to English (only ever visible in preview builds).
function overlay(en, fr) {
  if (typeof en === "string") return typeof fr === "string" && fr.trim() ? fr : en;
  if (Array.isArray(en)) return en.map((v, i) => overlay(v, Array.isArray(fr) ? fr[i] : undefined));
  if (en && typeof en === "object") {
    const out = {};
    for (const k of Object.keys(en)) out[k] = overlay(en[k], fr && typeof fr === "object" ? fr[k] : undefined);
    return out;
  }
  return en;
}

export function getContent(locale, ns) {
  const en = content.en[ns];
  if (!en) throw new Error(`Unknown content namespace: ${ns}`);
  if (locale === "en") return en;
  // Outside preview builds, unreviewed French never reaches the page: a content file is used
  // only once all of it has been signed off. (This covers 404 pages and form errors too, not
  // just whole pages.)
  if (!I18N_PREVIEW && !namespaceSignedOff(ns, locale)) return en;
  return overlay(en, content[locale]?.[ns]);
}

function namespaceSignedOff(ns, locale) {
  return blockStatuses(ns, locale).every((b) => b.status === "reviewed" || b.status === "stale");
}

export function blockStatuses(ns, locale = "fr") {
  const en = flatten(content.en[ns], ns);
  const tr = flatten(content[locale]?.[ns] || {}, ns);
  const signed = review[locale] || {};
  return Object.entries(en).map(([key, source]) => {
    const text = tr[key];
    let status = "missing";
    if (typeof text === "string" && text.trim()) {
      const rec = signed[key];
      if (!rec) status = "draft";
      else status = rec.source === hashText(source) ? "reviewed" : "stale";
    }
    return { key, source, text: text || "", status };
  });
}

export function pageStatus(routeKey, locale = "fr") {
  const route = routeByKey[routeKey];
  const blocks = route.ns.flatMap((ns) => blockStatuses(ns, locale));
  const counts = { missing: 0, draft: 0, reviewed: 0, stale: 0 };
  blocks.forEach((b) => counts[b.status]++);
  // Stale blocks still hold French a person approved, so they do not take a live page down;
  // `npm run i18n:check` lists them for another look.
  return { total: blocks.length, counts, publishable: counts.missing === 0 && counts.draft === 0 };
}

// Published in production once every block has been signed off at some point; preview builds show everything.
export function isLocalePublished(routeKey, locale) {
  if (locale === "en") return true;
  return pageStatus(routeKey, locale).publishable;
}

export function isLocaleVisible(routeKey, locale) {
  return I18N_PREVIEW || isLocalePublished(routeKey, locale);
}

// { routeKey: true/false } for the language switch in the header.
export function visibilityMap(locale) {
  return Object.fromEntries(Object.keys(routeByKey).map((k) => [k, isLocaleVisible(k, locale)]));
}

// Simple {placeholder} substitution for strings with variables.
export function fmt(str, vars = {}) {
  return String(str).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}
