import Link from "./LocaleLink";

// Native <details> disclosures: accessible, keyboard-friendly, no JavaScript.
export default function FaqList({ items }) {
  return (
    <div className="border-t border-hline">
      {items.map((item) => (
        <details key={item.id} id={item.id} className="faq border-b border-hline group">
          <summary className="flex items-start justify-between gap-6 py-5 cursor-pointer hover:text-bronze transition-colors">
            <span className="font-serif text-lg leading-snug">{item.q}</span>
            <span className="faq-sign flex-none font-mono text-bronze text-xl leading-none mt-0.5 transition-transform" aria-hidden="true">
              +
            </span>
          </summary>
          <div className="pb-6 pr-10 flex flex-col gap-3 text-paperdim leading-relaxed max-w-[68ch]">
            {item.a.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            {item.link && (
              <Link href={item.link.href} className="font-mono text-sm text-bronze hover:underline underline-offset-4 w-fit">
                {item.link.label} →
              </Link>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
