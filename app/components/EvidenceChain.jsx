import { getContent } from "../lib/i18n/content";

// The first two stages are emphasised; later stages are dimmed.
const DIM_FROM = 2;

export default function EvidenceChain({ locale = "en" }) {
  const t = getContent(locale, "common").chain;
  return (
    <div>
      <div className="flex flex-col sm:flex-row items-stretch">
        {t.nodes.map((label, i) => (
          <div key={i} className="flex items-center flex-1">
            <div
              className={`flex-1 text-center px-3.5 py-4 border border-hline bg-ink2 font-mono text-[0.68rem] uppercase tracking-[0.05em] ${
                i >= DIM_FROM ? "text-paperdim" : "text-paper"
              }`}
            >
              {label}
            </div>
            {i < t.nodes.length - 1 && (
              <span className="flex-none w-8 text-center text-bronzedim rotate-90 sm:rotate-0 my-2 sm:my-0" aria-hidden="true">
                →
              </span>
            )}
          </div>
        ))}
      </div>
      <p className="font-mono text-sm text-bronze tracking-[0.02em] mt-5">{t.caption}</p>
    </div>
  );
}
