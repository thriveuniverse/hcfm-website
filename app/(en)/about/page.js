import { views } from "../../_views";
import { buildMetadata } from "../../lib/i18n/metadata";

export const metadata = buildMetadata("about", "en");

export default function Page() {
  const View = views["about"];
  return <View locale="en" />;
}
