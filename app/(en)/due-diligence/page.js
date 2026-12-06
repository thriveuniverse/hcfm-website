import { views } from "../../_views";
import { buildMetadata } from "../../lib/i18n/metadata";

export const metadata = buildMetadata("due-diligence", "en");

export default function Page() {
  const View = views["due-diligence"];
  return <View locale="en" />;
}
