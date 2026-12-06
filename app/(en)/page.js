import { views } from "../_views";
import { buildMetadata } from "../lib/i18n/metadata";

export const metadata = buildMetadata("home", "en");

export default function Page() {
  const View = views["home"];
  return <View locale="en" />;
}
