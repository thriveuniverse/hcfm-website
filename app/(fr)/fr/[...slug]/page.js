import { notFound } from "next/navigation";
import { views } from "../../../_views";
import { routes } from "../../../lib/i18n/routes";
import { buildMetadata } from "../../../lib/i18n/metadata";
import { isLocaleVisible } from "../../../lib/i18n/content";

// Every French page except the home page. Addresses come from lib/i18n/routes.js,
// so French slugs can be changed there without touching any folders.
const frRoutes = routes.filter((r) => r.key !== "home");

function routeFor(slug) {
  const path = "/fr/" + (slug || []).join("/");
  return frRoutes.find((r) => r.fr === path);
}

export const dynamicParams = false;

export function generateStaticParams() {
  return frRoutes.map((r) => ({ slug: r.fr.split("/").slice(2) }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const route = routeFor(slug);
  return route ? buildMetadata(route.key, "fr") : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  const route = routeFor(slug);
  // Unreviewed French pages don't exist in production; preview builds show drafts.
  if (!route || !isLocaleVisible(route.key, "fr")) notFound();
  const View = views[route.key];
  return <View locale="fr" />;
}
