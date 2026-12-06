import { getContent } from "../lib/i18n/content";

export default function ProfessionalBoundary({ locale = "en" }) {
  const t = getContent(locale, "common").boundary;
  return (
    <div className="border-l-2 border-rust bg-ink2 p-8 max-w-3xl">
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-rust mb-4">{t.label}</p>
      <p className="leading-relaxed mb-4">{t.p1}</p>
      <p className="leading-relaxed text-paperdim">{t.p2}</p>
    </div>
  );
}
