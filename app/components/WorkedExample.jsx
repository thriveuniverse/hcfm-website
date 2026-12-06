import { EvidenceTag } from "./EvidenceLabels";
import Rich from "./Rich";
import { getContent } from "../lib/i18n/content";

// An illustrative (fictional) example that shows the *shape* of an HCFM finding.
// Kept clearly labelled so it is never mistaken for a real project result.
// Text: content/<locale>/home.json → "example". Evidence state per row is fixed here.
// The truss estimate rests on the spacing assumption in the row above it, so it is
// labelled assumption-dependent rather than calculated.
const ROW_STATES = ["documented", "documented", "documented", "measured", "assumption", "assumption", "unresolved"];

export default function WorkedExample({ locale = "en" }) {
  const t = getContent(locale, "home").example;
  return (
    <div className="border border-hline">
      <div className="bg-ink2 border-b border-hline px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-paperdim">{t.claimLabel}</p>
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] border border-dashed border-paperdim/60 text-paperdim px-2 py-1">
          {t.illustrative}
        </span>
      </div>
      <p className="px-5 sm:px-6 py-5 font-serif text-xl sm:text-2xl italic border-b border-hline">{t.claim}</p>

      <div className="divide-y divide-hline">
        <div className="hidden md:grid grid-cols-[1fr_1.6fr_1fr] gap-6 px-6 py-3 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-paperdim">
          <span>{t.colSource}</span>
          <span>{t.colSays}</span>
          <span>{t.colLabel}</span>
        </div>
        {t.rows.map((r, i) => (
          <div key={i} className="grid md:grid-cols-[1fr_1.6fr_1fr] gap-1.5 md:gap-6 px-5 sm:px-6 py-4">
            <span className="text-paper text-[0.95rem]">{r.source}</span>
            <span className="text-paperdim text-[0.95rem] leading-relaxed">{r.says}</span>
            <span className="mt-1 md:mt-0.5">
              <EvidenceTag id={ROW_STATES[i]} locale={locale} />
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-hline bg-ink2 px-5 sm:px-6 py-6 grid md:grid-cols-2 gap-6">
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-bronze mb-2">{t.findingLabel}</p>
          <p className="leading-relaxed">
            <Rich text={t.finding} />
          </p>
        </div>
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-bronze mb-2">{t.decisionLabel}</p>
          <p className="leading-relaxed text-paperdim">{t.decision}</p>
        </div>
      </div>
    </div>
  );
}
