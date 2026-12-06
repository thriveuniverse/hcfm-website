import { views } from "../../_views";
import { buildMetadata } from "../../lib/i18n/metadata";

export const metadata = buildMetadata("how-it-works", "en");

export default function Page() {
  const View = views["how-it-works"];
  return <View locale="en" />;
}
