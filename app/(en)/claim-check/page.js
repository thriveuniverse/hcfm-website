import { views } from "../../_views";
import { buildMetadata } from "../../lib/i18n/metadata";

export const metadata = buildMetadata("claim-check", "en");

export default function Page() {
  const View = views["claim-check"];
  return <View locale="en" />;
}
