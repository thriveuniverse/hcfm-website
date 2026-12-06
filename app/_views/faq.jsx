import PageIntro from "../components/PageIntro";
import AskBand from "../components/AskBand";
import FaqList from "../components/FaqList";
import FaqHashOpener from "../components/FaqHashOpener";
import Link from "../components/LocaleLink";
import { getFaqGroups } from "../lib/faq";
import { getContent } from "../lib/i18n/content";

export default function FaqView({ locale = "en" }) {
  const t = getContent(locale, "faq");
  const groups = getFaqGroups(locale);

  return (
    <>
      <FaqHashOpener />
      <PageIntro eyebrow={t.intro.eyebrow} title={t.intro.title} lede={t.intro.lede} />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-14 md:py-16 grid lg:grid-cols-[220px_1fr] gap-10 lg:gap-16">
        <nav aria-label={t.jumpTo} className="lg:sticky lg:top-28 self-start">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-paperdim mb-4">{t.jumpTo}</p>
          <ul className="flex flex-wrap lg:flex-col gap-x-6 gap-y-3">
            {groups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="text-sm hover:text-bronze transition-colors">
                  {g.title}
                </a>
              </li>
            ))}
            <li>
              <Link href="/contact?topic=question" className="text-sm text-bronze hover:underline">
                {t.askOwn}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col gap-14">
          {groups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`}>
              <h2 id={`${g.id}-title`} className="font-serif font-medium text-2xl mb-6">
                {g.title}
              </h2>
              <FaqList items={g.items} />
            </section>
          ))}
        </div>
      </div>

      <AskBand locale={locale} title={t.ask.title} body={t.ask.body} />
    </>
  );
}
