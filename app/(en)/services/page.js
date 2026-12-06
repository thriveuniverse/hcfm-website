import { views } from "../../_views";
import { buildMetadata } from "../../lib/i18n/metadata";

export const metadata = buildMetadata("services", "en");

export default function Page() {
  const View = views["services"];
  return <View locale="en" />;
}
