import PageIntro from "../components/PageIntro";
import ProfessionalBoundary from "../components/ProfessionalBoundary";
import AskBand from "../components/AskBand";
import FaqList from "../components/FaqList";
import CommissionSteps from "../components/CommissionSteps";
import Rich from "../components/Rich";
import { Section, Eyebrow, H2, Lede, PrimaryButton, SecondaryButton, TextLink } from "../components/ui";
import { getFaqItems } from "../lib/faq";
import { getContent } from "../lib/i18n/content";

export default function DueDiligenceView({ locale = "en" }) {
  const t = getContent(locale, "due-diligence");

  return (
    <>
      <PageIntro eyebrow={t.intro.eyebrow} title={t.intro.title} lede={t.intro.lede} />

      <Section className="!pt-14">
        <p className="text-lg leading-relaxed max-w-[62ch] mb-3">{t.answer.lead}</p>
        <p className="font-serif text-2xl sm:text-3xl text-balance max-w-[36ch] text-bronze">{t.answer.questions}</p>
      </Section>

      <Section tone="raised">
        <Eyebrow>{t.situations.eyebrow}</Eyebrow>
        <H2 className="mb-10">{t.situations.title}</H2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.situations.items.map((s, i) => (
            <div key={i} className="border-t-2 border-bronzedim pt-4">
              <h3 className="font-serif font-medium text-lg mb-1.5">{s.title}</h3>
              <p className="text-paperdim leading-relaxed text-[0.95rem]">{s.body}</p>
            </div>
          ))}
          <div className="border-t-2 border-dashed border-hline pt-4">
            <h3 className="font-serif font-medium text-lg mb-1.5">{t.situations.otherTitle}</h3>
            <p className="text-paperdim leading-relaxed text-[0.95rem] mb-3">{t.situations.otherBody}</p>
            <TextLink href="/contact?topic=due-diligence">{t.situations.otherLink}</TextLink>
          </div>
        </div>
      </Section>

      <Section>
        <H2 className="mb-12">{t.process.title}</H2>
        <CommissionSteps locale={locale} />
      </Section>

      <Section>
        <Eyebrow>{t.report.eyebrow}</Eyebrow>
        <H2 className="mb-10">{t.report.title}</H2>
        <dl className="grid sm:grid-cols-2 gap-px bg-hline border border-hline mb-8">
          {t.report.items.map((d, i) => (
            <div key={i} className="bg-ink p-6">
              <dt className="font-serif font-medium text-lg mb-1.5">{d.title}</dt>
              <dd className="text-paperdim leading-relaxed">{d.body}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-3">
          <SecondaryButton href="/palm-house">{t.report.palm}</SecondaryButton>
          <SecondaryButton href="/contact?topic=case-study">{t.report.request}</SecondaryButton>
        </div>
      </Section>

      <Section>
        <ProfessionalBoundary locale={locale} />
      </Section>

      <Section className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div>
          <H2>{t.scope.title}</H2>
          <Lede className="max-w-[56ch]">
            <Rich text={t.scope.body} />
          </Lede>
        </div>
        <div className="flex flex-col gap-3 w-fit">
          <PrimaryButton href="/contact?topic=evidence-assessment" className="whitespace-nowrap">
            {t.scope.primary}
          </PrimaryButton>
          <SecondaryButton href="/contact?topic=due-diligence" className="whitespace-nowrap">
            {t.scope.secondary}
          </SecondaryButton>
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-14">
          <div>
            <Eyebrow>{t.faq.eyebrow}</Eyebrow>
            <H2>{t.faq.title}</H2>
          </div>
          <FaqList items={getFaqItems(locale, ["when", "next", "time", "confidential"])} />
        </div>
      </Section>

      <AskBand locale={locale} title={t.ask.title} body={t.ask.body} topic="due-diligence" primaryLabel={t.ask.primary} />
    </>
  );
}
