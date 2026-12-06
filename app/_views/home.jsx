import BlueprintDiagram from "../components/BlueprintDiagram";
import EvidenceChain from "../components/EvidenceChain";
import WorkedExample from "../components/WorkedExample";
import AskBand from "../components/AskBand";
import FaqList from "../components/FaqList";
import EvidenceAssessment from "../components/EvidenceAssessment";
import Rich from "../components/Rich";
import { Section, Eyebrow, H2, Lede, PrimaryButton, SecondaryButton, TextLink, StatusTag } from "../components/ui";
import { getFaqItems } from "../lib/faq";
import { getContent } from "../lib/i18n/content";

export default function HomeView({ locale = "en" }) {
  const t = getContent(locale, "home");
  const c = getContent(locale, "common");

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 sm:px-6 grid md:grid-cols-[1.05fr_1fr] gap-10 md:gap-14 items-center py-14 md:py-20">
        <div>
          <p className="font-mono text-xs tracking-[0.16em] uppercase text-bronze mb-4">{t.hero.eyebrow}</p>
          <h1 className="font-serif font-medium text-[2rem] sm:text-4xl md:text-5xl leading-[1.08] text-balance mb-6">{t.hero.title}</h1>
          <p className="text-lg leading-relaxed max-w-[52ch] mb-4">{t.hero.lede}</p>
          <p className="text-paperdim leading-relaxed max-w-[52ch] mb-8">{t.hero.sub}</p>
          <div className="flex flex-wrap gap-3.5 mb-6">
            <PrimaryButton href="/contact?topic=question">{t.hero.primary}</PrimaryButton>
            <SecondaryButton href="/how-it-works">{t.hero.secondary}</SecondaryButton>
          </div>
          <p className="font-mono text-xs text-paperdim border-t border-hline pt-4">
            {t.hero.tagline} <span className="text-paper">{t.hero.taglineStrong}</span>
          </p>
        </div>
        <figure>
          <BlueprintDiagram locale={locale} />
          <figcaption className="font-mono text-[0.68rem] text-paperdim mt-3 leading-relaxed">{t.hero.figCaption}</figcaption>
        </figure>
      </section>

      {/* HCFM in one minute */}
      <Section>
        <Eyebrow>{t.oneMinute.eyebrow}</Eyebrow>
        <H2 className="max-w-[28ch] mb-12">{t.oneMinute.title}</H2>
        <div className="grid md:grid-cols-3 gap-px bg-hline border border-hline">
          {t.oneMinute.items.map((s, i) => (
            <div key={i} className="bg-ink p-7">
              <span className="font-mono text-bronze text-sm">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-serif font-medium text-xl mt-3 mb-3">{s.title}</h3>
              <p className="text-paperdim leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Worked example */}
      <Section id="worked-example">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-14 items-start">
          <div className="lg:sticky lg:top-28">
            <Eyebrow>{t.exampleIntro.eyebrow}</Eyebrow>
            <H2>{t.exampleIntro.title}</H2>
            <Lede className="mb-6">{t.exampleIntro.lede}</Lede>
            <div className="flex flex-col gap-3">
              <TextLink href="/how-it-works#evidence-labels">{t.exampleIntro.labelsLink}</TextLink>
              <TextLink href="/palm-house">{t.exampleIntro.palmLink}</TextLink>
            </div>
          </div>
          <WorkedExample locale={locale} />
        </div>
      </Section>

      {/* When to call */}
      <Section tone="raised">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-14">
          <div>
            <Eyebrow>{t.triggers.eyebrow}</Eyebrow>
            <H2>{t.triggers.title}</H2>
            <Lede className="mb-8">{t.triggers.lede}</Lede>
            <PrimaryButton href="/contact?topic=question">{t.triggers.cta}</PrimaryButton>
          </div>
          <ul className="flex flex-col">
            {t.triggers.items.map((item, i) => (
              <li key={i} className="flex gap-4 py-4 border-t border-hline last:border-b">
                <span className="flex-none text-bronze font-mono" aria-hidden="true">→</span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* The underlying problem */}
      <Section>
        <H2 className="max-w-[24ch]">{t.problem.title}</H2>
        <Lede className="mb-12 max-w-[68ch]">{t.problem.body}</Lede>
        <EvidenceChain locale={locale} />
      </Section>

      {/* Palm House proof */}
      <Section>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Eyebrow className="mb-0">{t.palm.eyebrow}</Eyebrow>
              <StatusTag kind="published">{t.palm.status}</StatusTag>
            </div>
            <H2>{t.palm.title}</H2>
            <Lede className="mb-6">{t.palm.body}</Lede>
            <div className="flex flex-wrap gap-3">
              <SecondaryButton href="/palm-house">{t.palm.read}</SecondaryButton>
              <PrimaryButton href="/contact?topic=case-study">{t.palm.request}</PrimaryButton>
            </div>
          </div>
          <ul className="flex flex-col gap-4 md:pt-12">
            {c.palmFindings.map((f, i) => (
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
      </Section>

      {/* Value */}
      <Section>
        <Eyebrow>{t.value.eyebrow}</Eyebrow>
        <H2 className="max-w-[30ch] mb-12">{t.value.title}</H2>
        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
          {t.value.items.map((v, i) => (
            <div key={i} className="flex gap-4">
              <span className="flex-none w-2 h-2 mt-2.5 bg-bronze" aria-hidden="true" />
              <div>
                <h3 className="font-medium text-lg text-paper mb-1.5">{v.title}</h3>
                <p className="text-paperdim leading-relaxed">{v.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Entry point: evidence assessment (no prices published) */}
      <Section id="start">
        <EvidenceAssessment locale={locale} />
        <p className="text-paperdim mt-10 border-t border-hline pt-6">
          <Rich text={t.start.leadsTo} />
        </p>
      </Section>

      {/* Research teaser */}
      <Section tone="raised">
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Eyebrow className="mb-0">{t.research.eyebrow}</Eyebrow>
              <StatusTag kind="research">{t.research.status}</StatusTag>
            </div>
            <h3 className="font-serif font-medium text-2xl mb-3">{t.research.title}</h3>
            <p className="text-paperdim leading-relaxed mb-5">{t.research.body}</p>
            <div className="flex flex-wrap gap-4">
              <TextLink href="/demonstrations">{t.research.link}</TextLink>
              <TextLink href="/contact?topic=walkthrough">{t.research.walkthrough}</TextLink>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Eyebrow className="mb-0">{t.collab.eyebrow}</Eyebrow>
            </div>
            <h3 className="font-serif font-medium text-2xl mb-3">{t.collab.title}</h3>
            <p className="text-paperdim leading-relaxed mb-5">{t.collab.body}</p>
            <TextLink href="/heritage-collaboration">{t.collab.link}</TextLink>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-14">
          <div>
            <Eyebrow>{t.faq.eyebrow}</Eyebrow>
            <H2>{t.faq.title}</H2>
            <Lede className="mb-6">{t.faq.lede}</Lede>
            <TextLink href="/faq">{t.faq.link}</TextLink>
          </div>
          <FaqList items={getFaqItems(locale, ["what", "software", "next", "cost", "replace"])} />
        </div>
      </Section>

      <AskBand
        locale={locale}
        title={t.ask.title}
        body={t.ask.body}
        primaryLabel={t.ask.primary}
        secondary={{ href: "/contact?topic=evidence-assessment", label: t.ask.secondary }}
      />
    </>
  );
}

