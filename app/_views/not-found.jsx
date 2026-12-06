import { Section, Eyebrow, Lede, PrimaryButton, SecondaryButton } from "../components/ui";
import { getContent } from "../lib/i18n/content";

export default function NotFoundView({ locale = "en" }) {
  const t = getContent(locale, "common").notFound;
  return (
    <Section className="!pt-20 !pb-24">
      <Eyebrow>{t.eyebrow}</Eyebrow>
      <h1 className="font-serif font-medium text-3xl sm:text-4xl text-balance max-w-[24ch] mb-5">{t.title}</h1>
      <Lede className="mb-8 max-w-2xl">{t.body}</Lede>
      <div className="flex flex-wrap gap-3">
        <PrimaryButton href="/">{t.home}</PrimaryButton>
        <SecondaryButton href="/contact">{t.ask}</SecondaryButton>
      </div>
    </Section>
  );
}
