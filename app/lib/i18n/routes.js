// Every page, its address in each language, and the content files it uses.
// English addresses never change. French addresses can be edited here freely:
// nothing else in the code refers to them. (French slugs follow the glossary.)
//
// `ns` lists the content namespaces a page needs. A French page is only published
// once every text block in those namespaces has been reviewed (see content.js).

export const LOCALES = ["en", "fr"];
export const DEFAULT_LOCALE = "en";

export const routes = [
  { key: "home", en: "/", fr: "/fr", ns: ["common", "home", "faq"] },
  { key: "how-it-works", en: "/how-it-works", fr: "/fr/methode", ns: ["common", "how-it-works"] },
  { key: "evidence-assessment", en: "/evidence-assessment", fr: "/fr/evaluation-documentaire", ns: ["common", "evidence-assessment", "faq"] },
  { key: "services", en: "/services", fr: "/fr/services", ns: ["common", "services", "faq"] },
  { key: "claim-check", en: "/claim-check", fr: "/fr/verification", ns: ["common", "claim-check", "faq"] },
  { key: "due-diligence", en: "/due-diligence", fr: "/fr/audit-prealable", ns: ["common", "due-diligence", "faq"] },
  { key: "case-studies", en: "/case-studies", fr: "/fr/etudes-de-cas", ns: ["common", "case-studies"] },
  { key: "palm-house", en: "/palm-house", fr: "/fr/etudes-de-cas/palm-house", ns: ["common", "palm-house"] },
  { key: "demonstrations", en: "/demonstrations", fr: "/fr/recherche", ns: ["common", "demonstrations"] },
  { key: "heritage-collaboration", en: "/heritage-collaboration", fr: "/fr/collaboration-patrimoniale", ns: ["common", "heritage-collaboration"] },
  { key: "faq", en: "/faq", fr: "/fr/questions", ns: ["common", "faq"] },
  { key: "about", en: "/about", fr: "/fr/a-propos", ns: ["common", "about"] },
  { key: "contact", en: "/contact", fr: "/fr/contact", ns: ["common", "contact"] },
  { key: "privacy", en: "/privacy", fr: "/fr/confidentialite", ns: ["common", "legal"] },
  { key: "terms", en: "/terms", fr: "/fr/conditions", ns: ["common", "legal"] },
];

export const routeByKey = Object.fromEntries(routes.map((r) => [r.key, r]));

export function localeFromPath(pathname = "/") {
  return pathname === "/fr" || pathname.startsWith("/fr/") ? "fr" : "en";
}

function splitPath(path) {
  const m = String(path).match(/^([^?#]*)(.*)$/);
  const base = m[1].length > 1 ? m[1].replace(/\/+$/, "") : m[1] || "/";
  return [base, m[2]];
}

// Which page is this path (in either language)?
export function routeForPath(path) {
  const [base] = splitPath(path);
  return routes.find((r) => r.en === base || r.fr === base) || null;
}

// Turn any internal path (written in English, as in the code and content files)
// into the same page in the given language, keeping ?query and #hash.
export function localizePath(path, locale) {
  if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("/api/")) return path;
  const [base, rest] = splitPath(path);
  const route = routes.find((r) => r.en === base || r.fr === base);
  if (!route) return path;
  return route[locale] + rest;
}
