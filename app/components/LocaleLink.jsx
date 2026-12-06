"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeFromPath, localizePath, routeForPath } from "../lib/i18n/routes";
import { useLocaleVisibility } from "./LocaleVisibility";

// Drop-in replacement for next/link. Write internal links in English ("/services");
// on a French page they automatically point at the French page ("/fr/services").
// If that French page is not published yet, the link goes to the English page instead.
// Pass `locale` to force a language (used by the language switch).
export default function LocaleLink({ href, locale, ...props }) {
  const pathname = usePathname();
  const visible = useLocaleVisibility();
  let target = locale || localeFromPath(pathname || "/");
  let fellBack = false;
  if (!locale && target !== "en" && visible) {
    const route = routeForPath(href);
    if (route && !visible[route.key]) {
      target = "en";
      fellBack = true;
    }
  }
  const extra = fellBack ? { hrefLang: "en" } : {};
  return <Link href={localizePath(href, target)} {...extra} {...props} />;
}
