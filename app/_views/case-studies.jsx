import PageIntro from "../components/PageIntro";
import AskBand from "../components/AskBand";
import BlueprintDiagram from "../components/BlueprintDiagram";
import { Section, Eyebrow, H2, Lede, StatusTag, PrimaryButton, SecondaryButton, TextLink } from "../components/ui";
import { getContent, fmt } from "../lib/i18n/content";

export default function CaseStudiesView({ locale = "en" }) {
  const t = getContent(locale, "case-studies");

  return (
    <>
      <PageIntro eyebrow={t.intro.eyebrow} title={t.intro.title} lede={t.intro.lede} />

      {/* Palm House */}
      <Section className="!pt-14">
        <div className="grid md:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-start">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Eyebrow className="mb-0">{t.palm.eyebrow}</Eyebrow>
              <StatusTag kind="published">{t.palm.status}</StatusTag>
            </div>
            <H2>{t.palm.title}</H2>
            <p className="font-mono text-xs text-paperdim mb-5">{t.palm.kind}</p>
            <Lede className="mb-6">{t.palm.body}</Lede>
            <div className="flex flex-wrap gap-3">
              <SecondaryButton href="/palm-house">{t.palm.read}</SecondaryButton>
              <PrimaryButton href="/contact?topic=case-study">{t.palm.request}</PrimaryButton>
            </div>
          </div>
          <figure>
            <BlueprintDiagram dwgNo="HCFM-PH-01" locale={locale} />
            <figcaption className="font-mono text-[0.68rem] text-paperdim mt-3">{t.palm.figCaption}</figcaption>
          </figure>
        </div>
      </Section>

      {/* Limoges */}
      <Section tone="raised">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Eyebrow className="mb-0">{t.limoges.eyebrow}</Eyebrow>
          <StatusTag kind="preparation">{t.limoges.statusPreparation}</StatusTag>
          <StatusTag kind="research">{t.limoges.statusResearch}</StatusTag>
        </div>
        <H2 className="max-w-[30ch]">{t.limoges.title}</H2>
        <Lede className="mb-10">{t.limoges.body}</Lede>
        <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-paperdim mb-5">{t.limoges.viewsTitle}</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-hline border border-hline mb-8">
          {t.limoges.views.map((v, i) => (
            <div key={i} className="bg-ink2 p-6">
              <span className="font-mono text-sand text-sm">{fmt(t.limoges.view, { n: i + 1 })}</span>
              <h4 className="font-serif text-lg mt-2 mb-2">{v.title}</h4>
              <p className="text-paperdim text-[0.95rem] leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
        <p className="text-paperdim mb-6 max-w-[64ch]">{t.limoges.note}</p>
        <div className="flex flex-wrap gap-4">
          <TextLink href="/contact?topic=walkthrough">{t.limoges.ask}</TextLink>
          <TextLink href="/demonstrations">{t.limoges.research}</TextLink>
        </div>
      </Section>

      {/* How to read */}
      <Section>
        <Eyebrow>{t.reading.eyebrow}</Eyebrow>
        <H2 className="mb-8">{t.reading.title}</H2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6 max-w-5xl">
          {t.reading.items.map((item, i) => (
            <li key={i} className="grid grid-cols-[32px_1fr] gap-3">
              <span className="font-mono text-bronze text-sm">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-paperdim leading-relaxed">{item}</span>
            </li>
          ))}
        </ol>
      </Section>

      <AskBand locale={locale} title={t.ask.title} body={t.ask.body} />
    </>
  );
}
