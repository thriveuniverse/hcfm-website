import "../globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { LocaleVisibilityProvider } from "../components/LocaleVisibility";
import { fontClasses } from "./fonts";
import { getContent, visibilityMap } from "../lib/i18n/content";
import { SITE_URL } from "../lib/i18n/metadata";

export function shellMetadata(locale) {
  const site = getContent(locale, "common").site;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: site.defaultTitle, template: site.titleTemplate },
    description: site.description,
  };
}

// The <html> document for one language. Each language has its own root layout,
// so <html lang> is always correct for screen readers, browsers and search engines.
export default function SiteShell({ locale, children }) {
  const c = getContent(locale, "common");
  const other = locale === "en" ? "fr" : "en";
  return (
    <html lang={locale} className={fontClasses}>
      <body className="min-h-screen flex flex-col font-sans">
        <LocaleVisibilityProvider visible={locale === "en" ? null : visibilityMap(locale)}>
          <Header locale={locale} t={{ header: c.header, nav: c.nav, site: c.site }} otherVisible={visibilityMap(other)} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer locale={locale} />
        </LocaleVisibilityProvider>
      </body>
    </html>
  );
}
