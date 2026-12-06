import PageIntro from "../components/PageIntro";
import AskBand from "../components/AskBand";
import { Section, Eyebrow, H2, Lede, PrimaryButton, StatusTag } from "../components/ui";
import { getContent } from "../lib/i18n/content";

function List({ items, muted, marker = "→" }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((o, i) => (
        <li key={i} className={`flex gap-3 leading-relaxed ${muted ? "text-paperdim" : ""}`}>
          <span className="text-bronze font-mono" aria-hidden="true">
            {marker}
          </span>
          <span>{o}</span>
        </li>
      ))}
    </ul>
  );
}

export default function HeritageCollaborationView({ locale = "en" }) {
  const t = getContent(locale, "heritage-collaboration");
  const fr = t._frenchSummary;

  return (
    <>
      <PageIntro eyebrow={t.intro.eyebrow} title={t.intro.title} lede={t.intro.lede} />

      <Section className="!pt-14">
        <Eyebrow>{t.pilot.eyebrow}</Eyebrow>
        <H2 className="mb-10">{t.pilot.title}</H2>
        <div className="grid md:grid-cols-3 gap-px bg-hline border border-hline mb-12">
          {t.pilot.items.map((p, i) => (
            <div key={i} className="bg-ink p-7">
              <h3 className="font-serif font-medium text-xl mb-2">{p.label}</h3>
              <p className="text-paperdim leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="font-serif font-medium text-xl mb-5">{t.outputs.title}</h3>
            <List items={t.outputs.items} />
          </div>
          <div>
            <h3 className="font-serif font-medium text-xl mb-5">{t.principles.title}</h3>
            <List items={t.principles.items} muted marker="·" />
          </div>
        </div>
      </Section>

      <Section tone="raised">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Eyebrow className="mb-0">{t.narbonne.eyebrow}</Eyebrow>
          <StatusTag kind="preparation">{t.narbonne.status}</StatusTag>
        </div>
        <H2>{t.narbonne.title}</H2>
        <Lede className="mb-4">{t.narbonne.p1}</Lede>
        <Lede>{t.narbonne.p2}</Lede>
      </Section>

      {/* French summary on the English page only; the French page is entirely in French. */}
      {locale === "en" && fr && (
        <Section>
          <div lang="fr" className="border-l-2 border-bronze pl-6 max-w-3xl">
            <Eyebrow>{fr.eyebrow}</Eyebrow>
            <h2 className="font-serif font-medium text-2xl mb-4">{fr.title}</h2>
            <p className="leading-relaxed mb-4">{fr.p1}</p>
            <p className="leading-relaxed text-paperdim mb-6">{fr.p2}</p>
            <PrimaryButton href="/contact?topic=collaboration">{fr.cta}</PrimaryButton>
          </div>
        </Section>
      )}

      <AskBand locale={locale} title={t.ask.title} body={t.ask.body} topic="collaboration" primaryLabel={t.ask.primary} />
    </>
  );
}
