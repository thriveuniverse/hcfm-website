import { routes } from "./lib/i18n/routes";
import { isLocalePublished } from "./lib/i18n/content";
import { SITE_URL } from "./lib/i18n/metadata";

// English pages always; French pages only once published, with language alternates.
export default function sitemap() {
  const out = [];
  for (const r of routes) {
    const fr = isLocalePublished(r.key, "fr");
    const alternates = fr ? { languages: { en: SITE_URL + r.en, fr: SITE_URL + r.fr } } : undefined;
    const priority = r.key === "home" ? 1 : 0.7;
    out.push({ url: SITE_URL + (r.en === "/" ? "" : r.en), changeFrequency: "monthly", priority, alternates });
    if (fr) out.push({ url: SITE_URL + r.fr, changeFrequency: "monthly", priority, alternates });
  }
  return out;
}
