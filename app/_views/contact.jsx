import { Suspense } from "react";
import Link from "../components/LocaleLink";
import Rich from "../components/Rich";
import ContactForm, { ContactFormFromUrl } from "../components/ContactForm";
import { CONTACT_EMAIL } from "../lib/site";
import { getContent } from "../lib/i18n/content";

export default function ContactView({ locale = "en" }) {
  const c = getContent(locale, "contact");
  const t = c.page;
  const formProps = { t: c.form, topics: c.topics, locale };

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-6 py-16 md:py-20 grid lg:grid-cols-[1.5fr_1fr] gap-12 lg:gap-16">
      <div>
        <p className="font-mono text-xs tracking-[0.16em] uppercase text-bronze mb-4">{t.eyebrow}</p>
        <h1 className="font-serif font-medium text-3xl sm:text-4xl mb-5">{t.title}</h1>
        <p className="text-paperdim leading-relaxed mb-10 max-w-[56ch]">{t.lede}</p>
        {/* The page is pre-built; the chosen topic is read from the address in the browser. */}
        <Suspense fallback={<ContactForm {...formProps} />}>
          <ContactFormFromUrl {...formProps} />
        </Suspense>
      </div>

      <aside className="flex flex-col gap-8 lg:pt-24">
        <div className="border border-hline bg-ink2 p-6">
          <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-bronze mb-4">{t.nextTitle}</h2>
          <ol className="flex flex-col gap-3">
            {t.next.map((n, i) => (
              <li key={i} className="grid grid-cols-[22px_1fr] gap-2 text-[0.92rem] leading-relaxed text-paperdim">
                <span className="font-mono text-bronze">{i + 1}</span>
                <span>{n}</span>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-paperdim mb-2">{t.emailTitle}</h2>
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-mono text-bronze hover:underline break-all">
            {CONTACT_EMAIL}
          </a>
          <p className="text-paperdim text-sm mt-2">{t.emailNote}</p>
        </div>

        <div>
          <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-paperdim mb-3">{t.quickTitle}</h2>
          <ul className="flex flex-col gap-2 text-sm">
            <li><Link href="/faq#cost" className="hover:text-bronze">{t.quick.cost}</Link></li>
            <li><Link href="/faq#prepare" className="hover:text-bronze">{t.quick.prepare}</Link></li>
            <li><Link href="/faq#time" className="hover:text-bronze">{t.quick.time}</Link></li>
            <li><Link href="/services#finder" className="hover:text-bronze">{t.quick.finder}</Link></li>
          </ul>
        </div>

        <p className="text-paperdim text-xs leading-relaxed">
          <Rich text={t.note} linkClassName="underline hover:text-bronze" />
        </p>
      </aside>
    </div>
  );
}
