import PageIntro from "../components/PageIntro";
import ProfessionalBoundary from "../components/ProfessionalBoundary";
import ServiceFinder from "../components/ServiceFinder";
import AskBand from "../components/AskBand";
import FaqList from "../components/FaqList";
import EvidenceAssessment from "../components/EvidenceAssessment";
import { Section, Eyebrow, H2, Lede, PrimaryButton, SecondaryButton } from "../components/ui";
import { getFaqItems } from "../lib/faq";
import { getContent } from "../lib/i18n/content";

const FOLLOW_ON = [
  { id: "claimCheck", href: "/claim-check", topic: "claim-check" },
  { id: "dueDiligence", href: "/due-diligence", topic: "due-diligence" },
];

export default function ServicesView({ locale = "en" }) {
  const t = getContent(locale, "services");
  const names = getContent(locale, "common").services;

  return (
    <>
      <PageIntro eyebrow={t.intro.eyebrow} title={t.intro.title} lede={t.intro.lede} />

      {/* Entry point */}
      <Section className="!pt-14">
        <EvidenceAssessment locale={locale} />
      </Section>

      {/* Follow-on work */}
      <Section>
        <Eyebrow>{t.followOn.eyebrow}</Eyebrow>
        <H2 className="mb-10">{t.followOn.title}</H2>
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {FOLLOW_ON.map((s) => (
            <div key={s.id} className="border border-hline bg-ink2 p-7">
              <h3 className="font-serif font-medium text-2xl mb-3">{names[s.id].name}</h3>
              <p className="font-serif text-lg mb-6">{names[s.id].tagline}</p>
              <div className="flex flex-wrap gap-3">
                <PrimaryButton href={`/contact?topic=${s.topic}`}>{names[s.id].ask}</PrimaryButton>
                <SecondaryButton href={s.href}>{t.followOn.details}</SecondaryButton>
              </div>
            </div>
          ))}
        </div>

        <h2 className="font-serif font-medium text-2xl mb-6">{t.compare.title}</h2>
        <div className="overflow-x-auto border border-hline">
          <table className="w-full text-left min-w-[640px]">
            <caption className="sr-only">{t.compare.caption}</caption>
            <thead className="bg-ink2">
              <tr className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-paperdim">
                <th scope="col" className="px-5 py-4 w-[20%]">
                  <span className="sr-only">{t.compare.aspect}</span>
                </th>
                <th scope="col" className="px-5 py-4 text-bronze">{names.claimCheck.short}</th>
                <th scope="col" className="px-5 py-4 text-bronze">{names.dueDiligence.short}</th>
              </tr>
            </thead>
            <tbody>
              {t.compare.rows.map((r, i) => (
                <tr key={i} className="border-t border-hline align-top">
                  <th scope="row" className="px-5 py-4 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-paperdim font-normal">
                    {r.label}
                  </th>
                  <td className="px-5 py-4 leading-relaxed">{r.claimCheck}</td>
                  <td className="px-5 py-4 leading-relaxed">{r.dueDiligence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-paperdim text-sm mt-4">{t.compare.note}</p>
      </Section>

      {/* Finder */}
      <Section id="finder" tone="raised">
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-14 items-start">
          <div>
            <Eyebrow>{t.finderIntro.eyebrow}</Eyebrow>
            <H2>{t.finderIntro.title}</H2>
            <Lede>{t.finderIntro.lede}</Lede>
          </div>
          <ServiceFinder t={t.finder} />
        </div>
      </Section>

      {/* Process */}
      <Section>
        <Eyebrow>{t.process.eyebrow}</Eyebrow>
        <H2 className="mb-10">{t.process.title}</H2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-hline border border-hline mb-8">
          {t.process.items.map((p, i) => (
            <li key={i} className="bg-ink p-6">
              <span className="inline-flex items-center justify-center w-8 h-8 border border-bronze text-bronze font-mono text-sm">{i + 1}</span>
              <h3 className="font-serif font-medium text-lg mt-4 mb-2">{p.title}</h3>
              <p className="text-paperdim leading-relaxed text-[0.95rem]">{p.body}</p>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-3">
          <PrimaryButton href="/contact?topic=evidence-assessment">{t.process.primary}</PrimaryButton>
          <SecondaryButton href="/contact?topic=question">{t.process.secondary}</SecondaryButton>
        </div>
      </Section>

      {/* FAQ */}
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

      <AskBand locale={locale} title={t.ask.title} body={t.ask.body} />
    </>
  );
}
