import Link from "./LocaleLink";
import { contactHref } from "../lib/site";
import { getContent } from "../lib/i18n/content";

// A contextual "talk to us" band placed at the end of every page.
// Each page passes its own question and topic so the enquiry arrives pre-labelled.
export default function AskBand({ locale = "en", title, body, topic = "question", primaryLabel, secondary }) {
  const t = getContent(locale, "common").askBand;
  return (
    <section className="border-t border-hline bg-ink2">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-14 md:py-16 grid md:grid-cols-[1.4fr_1fr] gap-8 md:gap-12 items-center">
        <div>
          <h2 className="font-serif font-medium text-2xl sm:text-3xl text-balance mb-3">{title || t.title}</h2>
          <p className="text-paperdim leading-relaxed max-w-[58ch]">{body || t.body}</p>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <Link
            href={contactHref(topic)}
            className="font-mono text-xs uppercase tracking-[0.06em] px-6 py-3.5 bg-bronze text-ink font-medium hover:bg-bronzelight transition-colors text-center w-full sm:w-fit"
          >
            {primaryLabel || t.primary}
          </Link>
          {secondary && (
            <Link
              href={secondary.href}
              className="font-mono text-xs uppercase tracking-[0.06em] px-6 py-3.5 border border-bronzedim text-bronze hover:border-bronze hover:bg-bronze/10 transition-colors text-center w-full sm:w-fit"
            >
              {secondary.label}
            </Link>
          )}
          <Link href="/faq" className="font-mono text-[0.7rem] text-paperdim hover:text-bronze transition-colors">
            {t.faqLink}
          </Link>
        </div>
      </div>
    </section>
  );
}
