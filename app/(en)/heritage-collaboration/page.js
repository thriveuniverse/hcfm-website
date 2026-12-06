import { views } from "../../_views";
import { buildMetadata } from "../../lib/i18n/metadata";

export const metadata = buildMetadata("heritage-collaboration", "en");

export default function Page() {
  const View = views["heritage-collaboration"];
  return <View locale="en" />;
}
