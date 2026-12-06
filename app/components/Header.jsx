"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "./LocaleLink";
import { navItems } from "../lib/nav";
import { localizePath, routeForPath } from "../lib/i18n/routes";
import BenchmarkMark from "./BenchmarkMark";

// `t` holds this language's header/nav/site strings (passed from the server layout).
// `otherVisible` says, per page, whether the other language's version can be shown;
// the switch is hidden rather than linking to a page that doesn't exist yet.
export default function Header({ locale = "en", t, otherVisible = {} }) {
  const detailsRef = useRef(null);
  const pathname = usePathname() || "/";
  const other = locale === "en" ? "fr" : "en";
  // French labels run about 8 characters longer in total, so the French nav is set slightly tighter.
  const navSpacing = locale === "fr" ? "gap-4 tracking-[0.04em]" : "gap-5 tracking-[0.08em]";

  const isActive = (href) => {
    const target = localizePath(href, locale);
    return pathname === target || pathname.startsWith(target + "/");
  };
  const close = () => {
    if (detailsRef.current) detailsRef.current.open = false;
  };

  const current = routeForPath(pathname);
  let switchHref = null;
  if (current && otherVisible[current.key]) switchHref = current[other];
  else if (otherVisible.home) switchHref = localizePath("/", other);

  // EN / FR toggle: the current language is highlighted, the other one is the link.
  const LangSwitch = ({ className = "" }) =>
    switchHref ? (
      <span className={`items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] ${className}`}>
        <span className="sr-only">{t.header.languageLabel}: </span>
        {["en", "fr"].map((code, i) => (
          <span key={code} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true" className="text-hline">/</span>}
            {code === locale ? (
              <span aria-current="true" className="text-paper border-b border-bronze pb-0.5">
                {code}
              </span>
            ) : (
              <Link
                href={switchHref}
                locale={other}
                lang={other}
                hrefLang={other}
                title={t.header.switchTo}
                className="text-paperdim hover:text-bronze transition-colors pb-0.5 border-b border-transparent"
              >
                {code}
              </Link>
            )}
          </span>
        ))}
      </span>
    ) : null;

  return (
    <header className="bg-ink border-b border-hline sticky top-0 z-40">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 bg-bronze text-ink px-3 py-2 font-mono text-xs z-50"
      >
        {t.header.skip}
      </a>
      <div className="mx-auto max-w-6xl px-5 sm:px-6 flex items-center justify-between h-20 gap-3 sm:gap-6">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 flex-none" aria-label={t.site.homeAria}>
          <BenchmarkMark />
          <span className="leading-tight">
            <span className="block font-mono text-[0.58rem] tracking-[0.1em] sm:text-[0.65rem] sm:tracking-[0.16em] uppercase text-bronze">{t.site.brandTop}</span>
            <span className="block font-serif font-semibold text-xl text-paper">{t.site.brandName}</span>
          </span>
        </Link>

        <nav
          aria-label={t.header.mainNav}
          className={`hidden xl:flex items-center ${navSpacing} whitespace-nowrap font-mono text-xs uppercase text-paperdim`}
        >
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`transition-colors border-b pb-1 hover:text-bronze hover:border-bronze ${
                isActive(item.href) ? "text-paper border-bronze" : "border-transparent"
              }`}
            >
              {t.nav[item.key]}
            </Link>
          ))}
          <LangSwitch className="flex border-l border-hline pl-5" />
          <Link href="/contact?topic=question" className="ml-1 px-4 py-2.5 bg-bronze text-ink font-medium hover:bg-bronzelight transition-colors">
            {t.header.ask}
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 xl:hidden">
          {/* On phones the toggle moves into the menu, so the top bar fits. */}
          <LangSwitch className="hidden sm:flex px-1" />
          <Link
            href="/contact?topic=question"
            className="hidden min-[375px]:block font-mono text-[0.68rem] uppercase tracking-[0.06em] px-3 py-2 bg-bronze text-ink font-medium"
          >
            {t.header.askShort}
          </Link>
          <details ref={detailsRef} className="relative">
            <summary className="list-none cursor-pointer p-2 -mr-2 [&::-webkit-details-marker]:hidden">
              <span className="sr-only">{t.header.openMenu}</span>
              <svg className="h-6 w-6 text-paper" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </summary>
            <nav aria-label={t.header.mobileNav} className="absolute right-0 mt-2 w-64 bg-ink2 border border-hline py-2 z-50 shadow-xl">
              <Link
                href="/"
                onClick={close}
                className="block px-4 py-2.5 font-mono text-xs uppercase tracking-[0.06em] text-paperdim hover:text-bronze hover:bg-ink"
              >
                {t.header.home}
              </Link>
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={close}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block px-4 py-2.5 font-mono text-xs uppercase tracking-[0.06em] hover:text-bronze hover:bg-ink ${
                    isActive(item.href) ? "text-paper" : "text-paperdim"
                  }`}
                >
                  {t.nav[item.key]}
                </Link>
              ))}
              {switchHref && (
                <div className="border-t border-hline mt-2 px-4 py-3 sm:hidden">
                  <LangSwitch className="flex" />
                </div>
              )}
              <div className="border-t border-hline mt-2 pt-2">
                <Link
                  href="/contact"
                  onClick={close}
                  className="block px-4 py-2.5 font-mono text-xs uppercase tracking-[0.06em] text-bronze hover:bg-ink"
                >
                  {t.header.contact}
                </Link>
              </div>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
