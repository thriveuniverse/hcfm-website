// Menu structure. Labels come from content/<locale>/common.json (nav.* and footer.groups.*);
// hrefs are written in English and localised automatically by LocaleLink.

export const navItems = [
  { key: "how-it-works", href: "/how-it-works" },
  { key: "evidence-assessment", href: "/evidence-assessment" },
  { key: "services", href: "/services" },
  { key: "case-studies", href: "/case-studies" },
  { key: "demonstrations", href: "/demonstrations" },
  { key: "about", href: "/about" },
];

export const footerGroups = [
  {
    key: "services",
    items: [
      { key: "evidenceAssessment", href: "/evidence-assessment" },
      { key: "overview", href: "/services" },
      { key: "claimCheck", href: "/claim-check" },
      { key: "dueDiligence", href: "/due-diligence" },
    ],
  },
  {
    key: "understand",
    items: [
      { key: "howItWorks", href: "/how-it-works" },
      { key: "caseStudies", href: "/case-studies" },
      { key: "palmHouse", href: "/palm-house" },
      { key: "faq", href: "/faq" },
    ],
  },
  {
    key: "research",
    items: [
      { key: "research", href: "/demonstrations" },
      { key: "collaboration", href: "/heritage-collaboration" },
      { key: "about", href: "/about" },
    ],
  },
  {
    key: "talk",
    items: [
      { key: "ask", href: "/contact?topic=question" },
      { key: "assessment", href: "/contact?topic=evidence-assessment" },
      { key: "caseStudy", href: "/contact?topic=case-study" },
      { key: "walkthrough", href: "/contact?topic=walkthrough" },
      { key: "contact", href: "/contact" },
    ],
  },
];

export const legalNavItems = [
  { key: "privacy", href: "/privacy" },
  { key: "terms", href: "/terms" },
];
