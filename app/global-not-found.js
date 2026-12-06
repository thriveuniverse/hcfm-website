// Unmatched URLs have no root layout to render in (the site has one root layout
// per language), so Next renders this whole document instead.
import SiteShell, { shellMetadata } from "./_shell/SiteShell";
import NotFoundView from "./_views/not-found";

export const metadata = { ...shellMetadata("en"), title: "Page not found | HCFM", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <SiteShell locale="en">
      <NotFoundView locale="en" />
    </SiteShell>
  );
}
