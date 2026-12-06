import Link from "../components/LocaleLink";
import PageIntro from "../components/PageIntro";
import ProfessionalBoundary from "../components/ProfessionalBoundary";
import AskBand from "../components/AskBand";
import FaqList from "../components/FaqList";
import EvidenceAssessment from "../components/EvidenceAssessment";
import { Section, Eyebrow, H2, Lede } from "../components/ui";
import { getFaqItems } from "../lib/faq";
import { getContent } from "../lib/i18n/content";

const LEADS_TO = [
  { id: "claimCheck", href: "/claim-check" },
  { id: "dueDiligence", href: "/due-diligence" },
  { id: "specialist", href: "/faq#replace" },
];

export default function EvidenceAssessmentView({ locale = "en" }) {
  const t = getContent(locale, "evidence-assessment");
  const a = getContent(locale, "common").assessment;

  return (
    <>
      <PageIntro eyebrow={t.intro.eyebrow} title={a.heading} />

      <Section className="!pt-14">
        <EvidenceAssessment variant="full" locale={locale} />
      </Section>

      <Section tone="raised">
        <Eyebrow>{t.leadsTo.eyebrow}</Eyebrow>
        <H2>{t.leadsTo.title}</H2>
        <Lede className="mb-10">{t.leadsTo.lede}</Lede>
        <div className="grid md:grid-cols-3 gap-px bg-hline border border-hline">
          {LEADS_TO.map((l) => (
            <Link key={l.id} href={l.href} className="bg-ink p-6 hover:bg-ink2 transition-colors group">
              <h3 className="font-serif font-medium text-lg mb-2 group-hover:text-bronze transition-colors">{t.leadsTo.items[l.id].name}</h3>
              <p className="text-paperdim leading-relaxed text-[0.95rem]">{t.leadsTo.items[l.id].body}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-14">
          <div>
            <Eyebrow>{t.faq.eyebrow}</Eyebrow>
            <H2>{t.faq.title}</H2>
          </div>
          <FaqList items={getFaqItems(locale, ["prepare", "cost", "time", "guarantee", "confidential"])} />
        </div>
      </Section>

      <Section>
        <ProfessionalBoundary locale={locale} />
      </Section>

      <AskBand locale={locale} title={t.ask.title} body={t.ask.body} topic="evidence-assessment" primaryLabel={a.cta} />
    </>
  );
}
