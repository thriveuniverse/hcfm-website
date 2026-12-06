import { notFound } from "next/navigation";
import { views } from "../../_views";
import { buildMetadata } from "../../lib/i18n/metadata";
import { isLocaleVisible } from "../../lib/i18n/content";

export const metadata = buildMetadata("home", "fr");

export default function Page() {
  if (!isLocaleVisible("home", "fr")) notFound();
  const View = views.home;
  return <View locale="fr" />;
}
