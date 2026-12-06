import PageIntro from "../components/PageIntro";
import ProfessionalBoundary from "../components/ProfessionalBoundary";
import AskBand from "../components/AskBand";
import { Section, Eyebrow, H2, Lede } from "../components/ui";
import { getContent } from "../lib/i18n/content";

// TODO (owner approval): add a factual founder / team biography section here.
// The design plan asks for no placeholders on the public site, so nothing is shown until supplied.

export default function AboutView({ locale = "en" }) {
  const t = getContent(locale, "about");

  return (
    <>
      <PageIntro eyebrow={t.intro.eyebrow} title={t.intro.title} lede={t.intro.lede} />

      <Section className="!pt-14 grid md:grid-cols-2 gap-12">
        <div>
          <H2>{t.instrument.title}</H2>
          <Lede className="mb-4">{t.instrument.p1}</Lede>
          <Lede>{t.instrument.p2}</Lede>
        </div>
        <div>
          <H2>{t.where.title}</H2>
          <Lede className="mb-4">{t.where.p1}</Lede>
          <Lede>{t.where.p2}</Lede>
        </div>
      </Section>

      <Section>
        <Eyebrow>{t.principles.eyebrow}</Eyebrow>
        <H2 className="mb-10">{t.principles.title}</H2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.principles.items.map((p, i) => (
            <div key={i} className="border-t-2 border-bronzedim pt-4">
              <h3 className="font-serif font-medium text-lg mb-2">{p.title}</h3>
              <p className="text-paperdim leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <H2 className="mb-6">{t.audiences.title}</H2>
        <p className="text-lg leading-relaxed max-w-[70ch]">
          {t.audiences.items.map((a, i) => (
            <span key={i}>
              {a}
              {i < t.audiences.items.length - 1 && <span className="text-bronze mx-2">·</span>}
            </span>
          ))}
        </p>
      </Section>

      <Section>
        <ProfessionalBoundary locale={locale} />
      </Section>

      <AskBand locale={locale} title={t.ask.title} body={t.ask.body} />
    </>
  );
}
