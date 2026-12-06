import PageIntro from "../components/PageIntro";
import AskBand from "../components/AskBand";
import FaqList from "../components/FaqList";
import Rich from "../components/Rich";
import { EvidenceIcon } from "../components/EvidenceLabels";
import { Section, Eyebrow, H2, Lede, PrimaryButton, SecondaryButton, TextLink } from "../components/ui";
import { getFaqItems } from "../lib/faq";
import { getContent } from "../lib/i18n/content";

const VERDICTS = ["documented", "calculated", "assumption", "unresolved"];

function ArrowList({ items }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((s, i) => (
        <li key={i} className="flex gap-3 leading-relaxed">
          <span className="text-bronze font-mono" aria-hidden="true">→</span>
          <span>{s}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ClaimCheckView({ locale = "en" }) {
  const t = getContent(locale, "claim-check");

  return (
    <>
      <PageIntro eyebrow={t.intro.eyebrow} title={t.intro.title} lede={t.intro.lede} />

      <Section className="!pt-14 grid md:grid-cols-2 gap-14">
        <div>
          <h2 className="font-serif font-medium text-xl mb-5">{t.claims.title}</h2>
          <ul className="flex flex-col gap-3 mb-10">
            {t.claims.items.map((c, i) => (
              <li key={i} className="border-l-2 border-hline pl-4 italic text-paperdim">
                {c}
              </li>
            ))}
          </ul>
          <p className="leading-relaxed text-paperdim max-w-[56ch] mb-6">{t.claims.body}</p>
          <TextLink href="/#worked-example">{t.claims.exampleLink}</TextLink>
        </div>

        <div>
          <h2 className="font-serif font-medium text-xl mb-5">{t.verdicts.title}</h2>
          <dl className="flex flex-col gap-5">
            {VERDICTS.map((id) => (
              <div key={id} className="border-t border-hline pt-4 first:border-t-0 first:pt-0">
                <dt className="flex items-center gap-2.5 font-mono text-bronze text-sm uppercase tracking-[0.04em] mb-1">
                  <EvidenceIcon id={id} />
                  {t.verdicts.items[id].label}
                </dt>
                <dd className="text-paperdim text-[0.95rem] leading-relaxed">{t.verdicts.items[id].body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="raised" className="grid md:grid-cols-2 gap-12">
        <div>
          <Eyebrow>{t.send.eyebrow}</Eyebrow>
          <h2 className="font-serif font-medium text-2xl mb-6">{t.send.title}</h2>
          <ArrowList items={t.send.items} />
        </div>
        <div>
          <Eyebrow>{t.receive.eyebrow}</Eyebrow>
          <h2 className="font-serif font-medium text-2xl mb-6">{t.receive.title}</h2>
          <ArrowList items={t.receive.items} />
        </div>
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
          <SecondaryButton href="/contact?topic=claim-check" className="whitespace-nowrap">
            {t.scope.secondary}
          </SecondaryButton>
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-14">
          <div>
            <Eyebrow>{t.faq.eyebrow}</Eyebrow>
            <H2>{t.faq.title}</H2>
            <Lede>
              <Rich text={t.faq.lede} />
            </Lede>
          </div>
          <FaqList items={getFaqItems(locale, ["guarantee", "time", "prepare", "replace"])} />
        </div>
      </Section>

      <AskBand locale={locale} title={t.ask.title} body={t.ask.body} topic="claim-check" primaryLabel={t.ask.primary} />
    </>
  );
}
