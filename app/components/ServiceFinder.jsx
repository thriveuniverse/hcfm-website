"use client";

import { useState } from "react";
import Link from "./LocaleLink";

// "Which service fits?" — a short, honest self-check. It recommends a route and
// always ends in a conversation, never a purchase.
// Text comes in as `t` (content/<locale>/services.json → "finder"); routes are fixed here.
const ROUTES = [
  { id: "claim", href: "/claim-check", topic: "claim-check" },
  { id: "decision", href: "/due-diligence", topic: "due-diligence" },
  { id: "research", href: "/heritage-collaboration", topic: "collaboration" },
  { id: "unsure", href: "/faq", topic: "question" },
];

export default function ServiceFinder({ t }) {
  const [choice, setChoice] = useState(null);
  const selected = ROUTES.find((o) => o.id === choice);
  const sel = selected ? t.options[selected.id] : null;

  return (
    <div className="border border-hline bg-ink2 p-6 sm:p-8">
      <fieldset>
        <legend className="font-serif text-xl mb-1.5">{t.legend}</legend>
        <p className="text-paperdim text-sm mb-6">{t.hint}</p>
        <div className="grid gap-3">
          {ROUTES.map((o) => (
            <label
              key={o.id}
              className={`flex gap-4 items-start border p-4 cursor-pointer transition-colors ${
                choice === o.id ? "border-bronze bg-bronze/5" : "border-hline hover:border-bronzedim"
              }`}
            >
              <input
                type="radio"
                name="situation"
                value={o.id}
                checked={choice === o.id}
                onChange={() => setChoice(o.id)}
                className="mt-1 accent-[#c9a15a]"
              />
              <span>
                <span className="block text-paper leading-snug">{t.options[o.id].question}</span>
                <span className="block text-paperdim text-sm mt-1">{t.options[o.id].example}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div aria-live="polite">
        {selected && (
          <div className="mt-6 border-l-2 border-bronze pl-5 py-1">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-bronze mb-1.5">{t.suggested}</p>
            <p className="font-serif text-xl mb-1.5">{sel.name}</p>
            <p className="text-paperdim leading-relaxed mb-5 max-w-[60ch]">{sel.why}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/contact?topic=${selected.topic}`}
                className="font-mono text-xs uppercase tracking-[0.06em] px-5 py-3 bg-bronze text-ink font-medium hover:bg-bronzelight transition-colors"
              >
                {sel.cta}
              </Link>
              <Link
                href={selected.href}
                className="font-mono text-xs uppercase tracking-[0.06em] px-5 py-3 border border-bronzedim text-bronze hover:border-bronze hover:bg-bronze/10 transition-colors"
              >
                {selected.id === "unsure" ? t.readFaq : t.readMore}
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
