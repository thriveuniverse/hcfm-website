import { views } from "../../_views";
import { buildMetadata } from "../../lib/i18n/metadata";

export const metadata = buildMetadata("palm-house", "en");

export default function Page() {
  const View = views["palm-house"];
  return <View locale="en" />;
}
