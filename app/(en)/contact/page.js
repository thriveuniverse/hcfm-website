import { views } from "../../_views";
import { buildMetadata } from "../../lib/i18n/metadata";

export const metadata = buildMetadata("contact", "en");

export default function Page() {
  const View = views["contact"];
  return <View locale="en" />;
}
