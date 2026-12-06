import { getContent } from "../lib/i18n/content";

// The six-step commission process (shared by How it works and Due Diligence).
export default function CommissionSteps({ locale = "en" }) {
  const steps = getContent(locale, "common").commissionSteps;
  return (
    <div className="flex flex-col">
      {steps.map((s, i) => (
        <div key={i} className="grid grid-cols-[52px_1fr] gap-5 py-6 border-t border-hline last:border-b">
          <span className="font-mono text-bronze text-sm pt-0.5">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3 className="font-serif font-medium text-lg mb-1.5">{s.title}</h3>
            <p className="text-paperdim text-[0.95rem] leading-relaxed max-w-[58ch]">{s.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
