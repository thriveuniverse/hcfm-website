import SiteShell, { shellMetadata } from "../_shell/SiteShell";

export const metadata = shellMetadata("en");

export default function EnglishLayout({ children }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
