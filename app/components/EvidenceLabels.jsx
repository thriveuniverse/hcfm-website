import { getContent } from "../lib/i18n/content";

// The five evidence states. Each has its own colour AND its own shape, so the
// meaning never relies on colour alone. Text comes from content/<locale>/common.json.
export const EVIDENCE_IDS = ["documented", "measured", "calculated", "assumption", "unresolved"];

export function EvidenceIcon({ id, size = 14 }) {
  const common = { width: size, height: size, viewBox: "0 0 14 14", "aria-hidden": true, className: "flex-none" };
  switch (id) {
    case "documented":
      return (
        <svg {...common}>
          <rect x="2" y="2" width="10" height="10" fill="#c9a15a" />
        </svg>
      );
    case "measured":
      return (
        <svg {...common}>
          <circle cx="7" cy="7" r="5" fill="#d8e7f3" />
        </svg>
      );
    case "calculated":
      return (
        <svg {...common}>
          <path d="M7 1.5 L12.5 12 H1.5 Z" fill="#cbb98f" />
        </svg>
      );
    case "assumption":
      return (
        <svg {...common}>
          <rect x="2" y="2" width="10" height="10" fill="none" stroke="#9c988c" strokeWidth="1.4" strokeDasharray="2.5 2" />
        </svg>
      );
    case "unresolved":
      return (
        <svg {...common}>
          <path d="M2.5 2.5 L11.5 11.5 M11.5 2.5 L2.5 11.5" stroke="#b06a48" strokeWidth="2" />
        </svg>
      );
    default:
      return null;
  }
}

export function EvidenceTag({ id, locale = "en" }) {
  const t = getContent(locale, "common").evidence[id];
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.06em] text-paper">
      <EvidenceIcon id={id} size={12} />
      {t?.label}
    </span>
  );
}

export function EvidenceLegend({ detailed = false, locale = "en" }) {
  const t = getContent(locale, "common").evidence;
  return (
    <dl className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-hline border border-hline">
      {EVIDENCE_IDS.map((id) => (
        <div key={id} className="bg-ink2 p-5">
          <dt className="flex items-center gap-2.5 font-mono text-[0.7rem] uppercase tracking-[0.06em] text-paper mb-2">
            <EvidenceIcon id={id} />
            {t[id].label}
          </dt>
          <dd className="text-paperdim text-[0.9rem] leading-relaxed">{detailed ? t[id].detail : t[id].plain}</dd>
        </div>
      ))}
    </dl>
  );
}
