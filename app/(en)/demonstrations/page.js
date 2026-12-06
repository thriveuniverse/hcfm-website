import { views } from "../../_views";
import { buildMetadata } from "../../lib/i18n/metadata";

export const metadata = buildMetadata("demonstrations", "en");

export default function Page() {
  const View = views["demonstrations"];
  return <View locale="en" />;
}
