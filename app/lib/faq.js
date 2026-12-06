// Questions & answers. Text lives in content/<locale>/faq.json; this file only
// holds the structure that isn't translated: where each answer's link points.
import { getContent } from "./i18n/content";

const LINKS = {
  cost: "/evidence-assessment",
  labels: "/how-it-works#evidence-labels",
  example: "/contact?topic=case-study",
  research: "/demonstrations",
  collab: "/heritage-collaboration",
};

function toItem(id, it) {
  return { id, q: it.q, a: it.a, link: it.link && LINKS[id] ? { href: LINKS[id], label: it.link } : undefined };
}

export function getFaqGroups(locale = "en") {
  const t = getContent(locale, "faq");
  return Object.entries(t.groups).map(([id, g]) => ({
    id,
    title: g.title,
    items: Object.entries(g.items).map(([itemId, it]) => toItem(itemId, it)),
  }));
}

export function getFaqItems(locale, ids) {
  const all = getFaqGroups(locale).flatMap((g) => g.items);
  return ids.map((id) => all.find((i) => i.id === id)).filter(Boolean);
}
