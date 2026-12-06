import PageIntro from "../components/PageIntro";
import BlueprintDiagram from "../components/BlueprintDiagram";
import AskBand from "../components/AskBand";
import { Section, Eyebrow, H2, StatusTag, PrimaryButton, TextLink } from "../components/ui";
import { getContent } from "../lib/i18n/content";

export default function PalmHouseView({ locale = "en" }) {
  const t = getContent(locale, "palm-house");
  const findings = getContent(locale, "common").palmFindings;

  return (
    <>
      <PageIntro eyebrow={t.intro.eyebrow} title={t.intro.title} lede={t.intro.lede} />

      <Section className="!pt-14 grid md:grid-cols-2 gap-14 items-start">
        <div>
          <div className="flex flex-wrap gap-2 mb-6">
            <StatusTag kind="published">{t.status.published}</StatusTag>
            <StatusTag kind="available">{t.status.kind}</StatusTag>
          </div>
          <p className="leading-relaxed text-paperdim mb-8">{t.body}</p>
          <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-paperdim mb-4">{t.findingsTitle}</h2>
          <ul className="flex flex-col gap-4">
            {findings.map((f, i) => (
              <li
                key={i}
                className="grid grid-cols-[28px_1fr] gap-3 border-l-2 border-hline pl-4 text-[0.95rem] text-paperdim leading-relaxed"
              >
                <span className="font-mono text-bronze text-sm">{String(i + 1).padStart(2, "0")}</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
        <figure>
          <BlueprintDiagram dwgNo="HCFM-PH-01" locale={locale} />
          <figcaption className="font-mono text-[0.68rem] text-paperdim mt-3 leading-relaxed">{t.figCaption}</figcaption>
        </figure>
      </Section>

      <Section tone="raised">
        <Eyebrow>{t.lessons.eyebrow}</Eyebrow>
        <H2 className="mb-10">{t.lessons.title}</H2>
        <div className="grid md:grid-cols-3 gap-8">
          {t.lessons.items.map((l, i) => (
            <div key={i} className="border-t-2 border-bronzedim pt-4">
              <h3 className="font-serif font-medium text-lg mb-2">{l.title}</h3>
              <p className="text-paperdim leading-relaxed">{l.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="border border-hline bg-ink2 p-8 max-w-3xl">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-bronze mb-4">{t.documents.label}</p>
          <p className="leading-relaxed text-paperdim mb-6">{t.documents.body}</p>
          <div className="flex flex-wrap gap-3 items-center">
            <PrimaryButton href="/contact?topic=case-study">{t.documents.request}</PrimaryButton>
            <TextLink href="/due-diligence" className="ml-2">
              {t.documents.dueDiligence}
            </TextLink>
          </div>
        </div>
      </Section>

      <AskBand
        locale={locale}
        title={t.ask.title}
        body={t.ask.body}
        topic="due-diligence"
        primaryLabel={t.ask.primary}
        secondary={{ href: "/contact?topic=claim-check", label: t.ask.secondary }}
      />
    </>
  );
}
