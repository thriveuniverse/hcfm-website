import SiteShell, { shellMetadata } from "../_shell/SiteShell";

export const metadata = shellMetadata("fr");

export default function FrenchLayout({ children }) {
  return <SiteShell locale="fr">{children}</SiteShell>;
}
