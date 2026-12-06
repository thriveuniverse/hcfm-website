import { views } from "../../_views";
import { buildMetadata } from "../../lib/i18n/metadata";

export const metadata = buildMetadata("terms", "en");

export default function Page() {
  const View = views["terms"];
  return <View locale="en" />;
}
