import Link from "./LocaleLink";
import { services } from "../lib/site";
import { getContent } from "../lib/i18n/content";

// The entry point for every engagement. Copy approved by the owner; no prices are shown.
// Text lives in content/<locale>/common.json under "assessment".
export const assessmentHref = `/contact?topic=${services.evidenceAssessment.topic}`;

/**
 * variant="full"    — standalone page body: the page renders the heading itself.
 * variant="section" — homepage / services block with its own heading and a "more" link.
 */
export default function EvidenceAssessment({ variant = "section", locale = "en" }) {
  const t = getContent(locale, "common").assessment;
  const showHeading = variant === "section";

  return (
    <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-start">
      <div>
        {showHeading && (
          <>
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-bronze mb-4">{t.eyebrow}</p>
            <h2 className="font-serif font-medium text-2xl sm:text-3xl text-balance mb-4">{t.heading}</h2>
          </>
        )}
        <p className={`leading-relaxed max-w-[60ch] mb-6 ${variant === "full" ? "text-lg" : "text-paperdim"}`}>{t.body}</p>
        <p className="leading-relaxed max-w-[60ch] mb-8">
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-bronze mr-2">{t.forLabel}</span>
          {t.forLine}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href={assessmentHref}
            className="font-mono text-xs uppercase tracking-[0.06em] px-6 py-3.5 bg-bronze text-ink font-medium hover:bg-bronzelight transition-colors"
          >
            {t.cta}
          </Link>
          {variant === "section" && (
            <Link href={services.evidenceAssessment.href} className="font-mono text-sm text-bronze hover:underline underline-offset-4">
              {t.more}
            </Link>
          )}
        </div>
      </div>

      <div className="border border-hline bg-ink2">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-paperdim px-6 pt-6 pb-4">{t.coversTitle}</p>
        <ul className="px-6">
          {t.covers.map((c, i) => (
            <li key={i} className="grid grid-cols-[28px_1fr] gap-3 py-3 border-t border-hline leading-relaxed">
              <span className="font-mono text-bronze text-sm">{String(i + 1).padStart(2, "0")}</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <div className="border-t border-hline px-6 py-5 flex flex-col gap-2 text-paperdim text-sm leading-relaxed">
          <p>{t.boundary}</p>
          <p>{t.separate}</p>
        </div>
      </div>
    </div>
  );
}
