import { routeByKey } from "./routes";
import { getContent, isLocalePublished, I18N_PREVIEW } from "./content";

export const SITE_URL = "https://historicalfeasibility.com";

// Page title/description in the right language, canonical address, and hreflang
// links: the French alternate is only advertised once the French page is published.
export function buildMetadata(routeKey, locale) {
  const route = routeByKey[routeKey];
  const nsName = route.ns[1];
  const nsContent = getContent(locale, nsName);
  const meta = (nsName === "legal" ? nsContent[routeKey]?.meta : nsContent.meta) || {};
  const common = getContent(locale, "common");
  const frPublished = isLocalePublished(routeKey, "fr");

  const languages = { en: route.en };
  if (frPublished) {
    languages.fr = route.fr;
    languages["x-default"] = route.en;
  }

  const md = {
    metadataBase: new URL(SITE_URL),
    title: routeKey === "home" ? { absolute: meta.title || common.site.defaultTitle } : meta.title,
    description: meta.description,
    alternates: { canonical: route[locale], languages },
    openGraph: {
      siteName: common.site.defaultTitle,
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_GB",
    },
  };
  // A French page shown only because this is a preview build must never be indexed.
  if (locale !== "en" && !frPublished && I18N_PREVIEW) {
    md.robots = { index: false, follow: false };
  }
  return md;
}
