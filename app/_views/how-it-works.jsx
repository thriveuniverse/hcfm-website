import PageIntro from "../components/PageIntro";
import ProfessionalBoundary from "../components/ProfessionalBoundary";
import EvidenceChain from "../components/EvidenceChain";
import AskBand from "../components/AskBand";
import CommissionSteps from "../components/CommissionSteps";
import Rich from "../components/Rich";
import { EvidenceLegend } from "../components/EvidenceLabels";
import { Section, Eyebrow, H2, Lede, StatusTag, TextLink } from "../components/ui";
import { getContent, fmt } from "../lib/i18n/content";

const STAGE_LETTERS = ["A", "B", "C", "D"];

export default function HowItWorksView({ locale = "en" }) {
  const t = getContent(locale, "how-it-works");

  return (
    <>
      <PageIntro eyebrow={t.intro.eyebrow} title={t.intro.title} lede={t.intro.lede} />

      {/* Short version */}
      <Section className="!pt-14">
        <Eyebrow>{t.short.eyebrow}</Eyebrow>
        <H2 className="mb-10">{t.short.title}</H2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-hline border border-hline">
          {t.short.items.map((s, i) => (
            <li key={i} className="bg-ink p-6">
              <span className="font-mono text-bronze text-sm">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-serif font-medium text-xl mt-3 mb-2">{s.title}</h3>
              <p className="text-paperdim leading-relaxed text-[0.95rem]">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Construction states */}
      <Section>
        <Eyebrow>{t.core.eyebrow}</Eyebrow>
        <H2 className="max-w-[26ch]">{t.core.title}</H2>
        <Lede className="mb-12">{t.core.body}</Lede>
        <EvidenceChain locale={locale} />
      </Section>

      {/* Evidence labels */}
      <Section id="evidence-labels">
        <Eyebrow>{t.labels.eyebrow}</Eyebrow>
        <H2>{t.labels.title}</H2>
        <Lede className="mb-10">{t.labels.body}</Lede>
        <EvidenceLegend detailed locale={locale} />
        <p className="text-paperdim text-sm mt-5 max-w-[70ch]">
          <Rich text={t.labels.note} />
        </p>
      </Section>

      {/* What HCFM adds */}
      <Section>
        <Eyebrow>{t.adds.eyebrow}</Eyebrow>
        <H2 className="mb-12">{t.adds.title}</H2>
        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
          {t.adds.items.map((a, i) => (
            <div key={i} className="flex gap-4">
              <span className="flex-none w-2 h-2 mt-2 bg-bronze" aria-hidden="true" />
              <div>
                <h3 className="font-medium text-paper mb-1.5">{a.title}</h3>
                <p className="text-paperdim text-[0.95rem] leading-relaxed">{a.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Commission process */}
      <Section>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Eyebrow className="mb-0">{t.commission.eyebrow}</Eyebrow>
          <StatusTag kind="available">{t.commission.status}</StatusTag>
        </div>
        <H2 className="mb-12">{t.commission.title}</H2>
        <CommissionSteps locale={locale} />
      </Section>

      {/* Computational pipeline */}
      <Section tone="raised">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Eyebrow className="mb-0">{t.pipeline.eyebrow}</Eyebrow>
          <StatusTag kind="research">{t.pipeline.status}</StatusTag>
        </div>
        <H2 className="max-w-[30ch]">{t.pipeline.title}</H2>
        <Lede className="mb-10">{t.pipeline.lede}</Lede>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {t.pipeline.items.map((p, i) => (
            <li key={i} className="relative border border-hline bg-ink p-6">
              <span className="font-mono text-sand text-sm">{fmt(t.pipeline.stage, { n: STAGE_LETTERS[i] })}</span>
              <h3 className="font-serif font-medium text-xl mt-2 mb-2">{p.title}</h3>
              <p className="text-paperdim leading-relaxed text-[0.95rem]">{p.body}</p>
              {i < t.pipeline.items.length - 1 && (
                <span className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-bronzedim" aria-hidden="true">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-5">
          <TextLink href="/demonstrations">{t.pipeline.researchLink}</TextLink>
          <TextLink href="/contact?topic=walkthrough">{t.pipeline.walkthrough}</TextLink>
        </div>
      </Section>

      <Section>
        <ProfessionalBoundary locale={locale} />
      </Section>

      <AskBand locale={locale} title={t.ask.title} body={t.ask.body} />
    </>
  );
}
