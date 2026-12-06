import { Resend } from "resend";
import { CONTACT_EMAIL, SENDER_EMAIL, UPLOAD_LIMITS, MAX_LINKS, enquiryTopics, extractLinks, formatBytes } from "../../lib/site";
import { getContent, fmt } from "../../lib/i18n/content";

// Enquiries are delivered to CONTACT_EMAIL, sent from SENDER_EMAIL (a Resend-verified domain).
// The visitor's own address is set as reply-to, so "Reply" in the inbox goes straight to them.
const FROM_ADDRESS = `HCFM Website <${SENDER_EMAIL}>`;
const TO_ADDRESS = CONTACT_EMAIL;

const LIMITS = { name: 200, email: 254, organisation: 200, phone: 40, message: 5000 };

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function clean(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function safeFilename(name) {
  const base = String(name || "attachment").split(/[\\/]/).pop();
  return base.replace(/[^\w.\- ()]+/g, "_").slice(0, 120) || "attachment";
}

function fail(message, status = 400) {
  return Response.json({ message }, { status });
}

export async function POST(req) {
  try {
    let form;
    try {
      form = await req.formData();
    } catch {
      return fail(getContent("en", "contact").errors.invalid);
    }
    const field = (k, max = 200) => clean(form.get(k), max);
    // Error messages go back in the visitor's language; the email to us stays in English.
    const locale = form.get("locale") === "fr" ? "fr" : "en";
    const E = getContent(locale, "contact").errors;
    const maxTotal = formatBytes(UPLOAD_LIMITS.maxTotalBytes, locale);

    // Honeypot: bots fill every field. Pretend success so they don't retry.
    if (field("website")) {
      return Response.json({ message: "Sent." }, { status: 200 });
    }

    const topic = enquiryTopics.find((t) => t.id === form.get("topic")) || enquiryTopics[0];
    const name = field("name", LIMITS.name);
    const email = field("email", LIMITS.email);
    const organisation = field("organisation", LIMITS.organisation);
    const phone = field("phone", LIMITS.phone);
    const message = field("message", LIMITS.message);
    const onBehalfOf = field("onBehalfOf", LIMITS.organisation);
    const reply = form.get("reply") === "call" ? "Arrange a call" : "By email";
    const files = form.getAll("attachments").filter((f) => f && typeof f === "object" && f.size > 0);
    const links = extractLinks(field("links", 5000));
    if (links.length > MAX_LINKS) {
      return fail(fmt(E.tooManyLinks, { max: MAX_LINKS }));
    }
    // Attached or linked documents can stand in for a message (e.g. an assistant forwarding files).
    const messageRequired = topic.id !== "case-study" && files.length === 0 && links.length === 0;

    if (!name || !email || (messageRequired && !message)) {
      return fail(messageRequired ? E.required : E.requiredNameEmail);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return fail(E.email);
    }

    // Attachments: re-check everything the browser checked.
    if (files.length > UPLOAD_LIMITS.maxFiles) {
      return fail(fmt(E.tooManyFiles, { max: UPLOAD_LIMITS.maxFiles }));
    }
    const total = files.reduce((s, f) => s + f.size, 0);
    if (total > UPLOAD_LIMITS.maxTotalBytes) {
      return fail(fmt(E.tooLarge, { maxTotal }));
    }
    for (const f of files) {
      const ext = (String(f.name).split(".").pop() || "").toLowerCase();
      if (!UPLOAD_LIMITS.extensions.includes(ext)) {
        return fail(fmt(E.fileType, { name: safeFilename(f.name) }));
      }
    }
    const attachments = await Promise.all(
      files.map(async (f) => ({ filename: safeFilename(f.name), content: Buffer.from(await f.arrayBuffer()) }))
    );

    if (!process.env.RESEND_API_KEY) {
      console.error("Contact route error: RESEND_API_KEY is not set.");
      return fail(fmt(E.notConfigured, { email: CONTACT_EMAIL }), 500);
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const oneLine = (s) => s.replace(/[\r\n]+/g, " ");
    const fileList = attachments.length
      ? `<p><strong>Attachments (${attachments.length}, ${escapeHtml(formatBytes(total))}):</strong><br>${attachments
          .map((a) => escapeHtml(a.filename))
          .join("<br>")}</p>`
      : "";

    const linkList = links.length
      ? `<p><strong>Links to documents (${links.length}):</strong><br>${links
          .map((l) => `<a href="${escapeHtml(l)}">${escapeHtml(l)}</a>`)
          .join("<br>")}</p>`
      : "";
    const docCount = attachments.length + links.length;

    const { error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: [TO_ADDRESS],
      replyTo: email,
      subject: `${locale === "fr" ? "[FR] " : ""}HCFM enquiry [${topic.label}] ${oneLine(name)}${organisation ? ` (${oneLine(organisation)})` : ""}${
        attachments.length ? ` +${attachments.length} file${attachments.length > 1 ? "s" : ""}` : ""
      }${links.length ? ` +${links.length} link${links.length > 1 ? "s" : ""}` : ""
      }`,
      html: `
        <p><strong>Topic:</strong> ${escapeHtml(topic.label)}</p>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        ${organisation ? `<p><strong>Organisation:</strong> ${escapeHtml(organisation)}</p>` : ""}
        ${onBehalfOf ? `<p><strong>Sent on behalf of:</strong> ${escapeHtml(onBehalfOf)}</p>` : ""}
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Preferred reply:</strong> ${escapeHtml(reply)}</p>
        <p><strong>Language:</strong> ${locale === "fr" ? "French (sent from the French site)" : "English"}</p>
        ${phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ""}
        <p><strong>Message:</strong></p>
        <p style="white-space:pre-wrap">${message ? escapeHtml(message) : docCount ? "<em>(no message: see the documents below)</em>" : "<em>(none)</em>"}</p>
        ${fileList}
        ${linkList}
      `,
      attachments,
    });

    if (error) {
      console.error("Resend error:", error);
      return fail(fmt(E.failed, { email: CONTACT_EMAIL }), 500);
    }

    return Response.json({ message: "Sent." }, { status: 200 });
  } catch (err) {
    console.error("Contact route error:", err);
    return fail(getContent("en", "contact").errors.server, 500);
  }
}
