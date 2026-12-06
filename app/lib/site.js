// Central site settings.
// - CONTACT_EMAIL: where enquiries are delivered, and the address shown on the site.
// - SENDER_EMAIL: the "from" address on enquiry emails. It must be on a domain verified
//   in Resend (thethriveclan.com is already verified for the Thrive Clan site), and the
//   HCFM Netlify site needs a RESEND_API_KEY from that same Resend account.
// - No prices are published. Every engagement starts with an evidence assessment, and
//   further work is quoted after it (see app/components/EvidenceAssessment.jsx).
export const CONTACT_EMAIL = "jon@thethriveclan.com";
export const SENDER_EMAIL = "hello@thethriveclan.com";

// Attachments on the contact form. Netlify functions accept requests up to ~6 MB,
// so the total is kept well under that. Larger material is arranged by reply.
export const UPLOAD_LIMITS = {
  maxFiles: 5,
  maxTotalBytes: 4 * 1024 * 1024,
  extensions: [
    "pdf", "doc", "docx", "xls", "xlsx", "csv", "txt", "rtf", "odt", "ods",
    "ppt", "pptx", "odp", "eml", "msg",
    "jpg", "jpeg", "png", "tif", "tiff", "heic", "webp",
    "dwg", "dxf",
  ],
};

// Links to documents shared elsewhere (WeTransfer, OneDrive, Google Drive, Dropbox…).
// Used for large files and for anyone who'd rather share than upload.
export const MAX_LINKS = 10;

// Pull http(s) links out of whatever was pasted, so people can paste freely
// (one per line, with notes, or straight from an email).
export function extractLinks(text) {
  const found = String(text || "").match(/https?:\/\/[^\s<>"']+/gi) || [];
  const cleaned = found.map((u) => u.replace(/[).,;:!?\]]+$/, ""));
  return [...new Set(cleaned)].filter((u) => {
    try {
      const { protocol } = new URL(u);
      return protocol === "http:" || protocol === "https:";
    } catch {
      return false;
    }
  });
}

// French uses octets (o, Ko, Mo) and a decimal comma, with a non-breaking space before the unit.
export function formatBytes(n, locale = "en") {
  const [b, kb, mb, sp] = locale === "fr" ? ["o", "Ko", "Mo", " "] : ["B", "KB", "MB", " "];
  if (n < 1024) return `${n}${sp}${b}`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)}${sp}${kb}`;
  const value = (n / (1024 * 1024)).toFixed(1);
  return `${locale === "fr" ? value.replace(".", ",") : value}${sp}${mb}`;
}

export const services = {
  evidenceAssessment: {
    name: "Evidence assessment",
    href: "/evidence-assessment",
    topic: "evidence-assessment",
  },
  claimCheck: {
    name: "Construction Claim Check",
    short: "Claim Check",
    href: "/claim-check",
    topic: "claim-check",
  },
  dueDiligence: {
    name: "Construction Due Diligence",
    short: "Due Diligence",
    href: "/due-diligence",
    topic: "due-diligence",
  },
};

// Enquiry topics. The `id` is used in links such as /contact?topic=claim-check
// so every call to action arrives with the right subject pre-selected.
export const enquiryTopics = [
  { id: "question", label: "A general question / not sure yet" },
  { id: "evidence-assessment", label: "Request an evidence assessment" },
  { id: "claim-check", label: "Construction Claim Check" },
  { id: "due-diligence", label: "Construction Due Diligence" },
  { id: "case-study", label: "Request the Palm House case study" },
  { id: "walkthrough", label: "Request a walkthrough of the research" },
  { id: "collaboration", label: "Heritage research collaboration" },
];

export function contactHref(topic) {
  return topic ? `/contact?topic=${topic}` : "/contact";
}
