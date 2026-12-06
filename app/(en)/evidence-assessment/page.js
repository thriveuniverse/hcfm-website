import { views } from "../../_views";
import { buildMetadata } from "../../lib/i18n/metadata";

export const metadata = buildMetadata("evidence-assessment", "en");

export default function Page() {
  const View = views["evidence-assessment"];
  return <View locale="en" />;
}
