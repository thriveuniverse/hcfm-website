import PageIntro from "../components/PageIntro";
import Rich from "../components/Rich";
import { getContent } from "../lib/i18n/content";

// Privacy and Terms share one layout; `doc` is "privacy" or "terms".
// A section's body is a list of blocks: a string is a paragraph, an array of strings is a
// bulleted list. Text may use the usual [link](/path) and **bold** markup.
export default function LegalView({ locale = "en", doc }) {
  const t = getContent(locale, "legal")[doc];
  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={t.title} />
      <div className="mx-auto max-w-3xl px-5 sm:px-6 py-16">
        <div className="border border-dashed border-rust/60 p-6 mb-8">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-rust mb-2">{t.draftLabel}</p>
          <p className="text-paperdim text-sm leading-relaxed">{t.draftBody}</p>
        </div>
        {t.updated && <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-paperdim mb-12">{t.updated}</p>}
        <div className="flex flex-col gap-10 text-paperdim leading-relaxed">
          {t.sections.map((s, i) => (
            <section key={i}>
              <h2 className="font-serif text-xl text-paper mb-3">{s.title}</h2>
              <div className="flex flex-col gap-3">
                {[].concat(s.body).map((block, j) =>
                  Array.isArray(block) ? (
                    <ul key={j} className="list-disc pl-5 flex flex-col gap-1.5 marker:text-bronze">
                      {block.map((item, k) => (
                        <li key={k}>
                          <Rich text={item} strongClassName="font-medium text-paper" />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p key={j}>
                      <Rich text={block} strongClassName="font-medium text-paper" />
                    </p>
                  )
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
