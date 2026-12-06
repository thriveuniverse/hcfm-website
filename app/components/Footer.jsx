import Link from "./LocaleLink";
import { footerGroups, legalNavItems } from "../lib/nav";
import { CONTACT_EMAIL } from "../lib/site";
import { getContent } from "../lib/i18n/content";
import BenchmarkMark from "./BenchmarkMark";

export default function Footer({ locale = "en" }) {
  const c = getContent(locale, "common");
  const t = c.footer;
  return (
    <footer className="bg-ink2 border-t border-hline">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-14">
        <div className="grid lg:grid-cols-[1.3fr_3fr] gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <BenchmarkMark size={22} />
              <span className="font-serif font-semibold text-paper">{c.site.brandName}</span>
            </div>
            <p className="text-sm leading-relaxed text-paperdim mb-5 max-w-[38ch]">{t.tagline}</p>
            <p className="font-mono text-xs text-paperdim mb-1">{t.writeDirect}</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-mono text-sm text-bronze hover:underline break-all">
              {CONTACT_EMAIL}
            </a>
            <p className="font-mono text-xs text-paperdim mt-3">{t.languages}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerGroups.map((group) => (
              <div key={group.key}>
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-bronze mb-4">{t.groups[group.key].title}</p>
                <ul className="flex flex-col gap-2.5">
                  {group.items.map((item) => (
                    <li key={item.key}>
                      <Link href={item.href} className="text-sm text-paperdim hover:text-paper transition-colors">
                        {t.groups[group.key][item.key]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <p className="font-mono text-xs leading-relaxed text-paperdim max-w-3xl mb-8 border-t border-hline pt-6">{t.boundary}</p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="font-mono text-[0.7rem] text-paperdim">
            © {new Date().getFullYear()} {t.copyright}
          </div>
          <div className="flex gap-6 font-mono text-[0.7rem] text-paperdim">
            {legalNavItems.map((item) => (
              <Link key={item.key} href={item.href} className="hover:text-bronze transition-colors">
                {t[item.key]}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
