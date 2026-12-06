"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeFromPath, localizePath } from "../lib/i18n/routes";

// Drop-in replacement for next/link. Write internal links in English ("/services");
// on a French page they automatically point at the French page ("/fr/services").
// Pass `locale` to force a language (used by the language switch).
export default function LocaleLink({ href, locale, ...props }) {
  const pathname = usePathname();
  const target = locale || localeFromPath(pathname || "/");
  return <Link href={localizePath(href, target)} {...props} />;
}
