import { views } from "../../_views";
import { buildMetadata } from "../../lib/i18n/metadata";

export const metadata = buildMetadata("case-studies", "en");

export default function Page() {
  const View = views["case-studies"];
  return <View locale="en" />;
}
