"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { enquiryTopics, UPLOAD_LIMITS, MAX_LINKS, CONTACT_EMAIL, extractLinks, formatBytes } from "../lib/site";

// Fill {placeholders} in translated strings.
const fmt = (str, vars = {}) => String(str).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));

const ACCEPT = UPLOAD_LIMITS.extensions.map((e) => "." + e).join(",");
const extOf = (name) => (name.split(".").pop() || "").toLowerCase();

const fieldClass =
  "w-full bg-ink2 border border-hline px-4 py-3 text-paper placeholder-paperdim/60 focus:outline-none focus:border-bronze transition-colors";
const labelClass = "block font-mono text-xs uppercase tracking-[0.06em] text-paperdim mb-2";

// Reads ?topic= from the address so every button on the site can pre-select the subject.
// Wrapped in <Suspense> by the page; the fallback renders the same form with the default topic.
export function ContactFormFromUrl(props) {
  const params = useSearchParams();
  const requested = params.get("topic") || "";
  const initialTopic = enquiryTopics.some((x) => x.id === requested) ? requested : "question";
  return <ContactForm key={initialTopic} initialTopic={initialTopic} {...props} />;
}

// `t` = content/<locale>/contact.json → "form"; `topics` = → "topics" (labels by id).
export default function ContactForm({ initialTopic = "question", t, topics, locale = "en" }) {
  const MAX_TOTAL = formatBytes(UPLOAD_LIMITS.maxTotalBytes, locale);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [topic, setTopic] = useState(initialTopic);
  const [reply, setReply] = useState("email");
  const [files, setFiles] = useState([]);
  const [fileError, setFileError] = useState("");
  const [linksText, setLinksText] = useState("");
  const links = extractLinks(linksText);
  const hasDocuments = files.length > 0 || links.length > 0;

  const totalBytes = files.reduce((sum, f) => sum + f.size, 0);

  function addFiles(e) {
    const picked = Array.from(e.target.files || []);
    e.target.value = ""; // allow picking the same file again after removing it
    let next = [...files];
    const problems = [];
    for (const f of picked) {
      if (!UPLOAD_LIMITS.extensions.includes(extOf(f.name))) {
        problems.push(fmt(t.errType, { name: f.name }));
      } else if (next.length >= UPLOAD_LIMITS.maxFiles) {
        problems.push(fmt(t.errCount, { name: f.name, maxFiles: UPLOAD_LIMITS.maxFiles }));
      } else if (next.reduce((s, x) => s + x.size, 0) + f.size > UPLOAD_LIMITS.maxTotalBytes) {
        problems.push(fmt(t.errSize, { name: f.name, maxTotal: MAX_TOTAL }));
      } else if (!next.some((x) => x.name === f.name && x.size === f.size)) {
        next.push(f);
      }
    }
    setFiles(next);
    setFileError(problems.join(" "));
  }

  function removeFile(i) {
    setFiles(files.filter((_, idx) => idx !== i));
    setFileError("");
  }

  // A message is only needed when there's nothing else to go on: anyone forwarding
  // documents (e.g. an assistant sending files on behalf of a municipality) can just attach them.
  const messageRequired = topic !== "case-study" && !hasDocuments;

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.target;
    const data = new FormData();
    data.set("locale", locale);
    data.set("topic", topic);
    data.set("name", form.name.value);
    data.set("email", form.email.value);
    data.set("organisation", form.organisation.value);
    data.set("onBehalfOf", form.onBehalfOf.value);
    data.set("reply", reply);
    data.set("phone", form.phone ? form.phone.value : "");
    data.set("message", form.message.value);
    data.set("links", linksText);
    data.set("website", form.website.value); // honeypot: real people leave this empty
    files.forEach((f) => data.append("attachments", f, f.name));

    try {
      // No Content-Type header: the browser sets the multipart boundary itself.
      const res = await fetch("/api/contact", { method: "POST", body: data });

      if (res.ok) {
        setStatus("success");
        setFiles([]);
        setLinksText("");
        form.reset();
      } else {
        const body = await res.json().catch(() => ({}));
        setErrorMessage(body.message || t.errGeneric);
        setStatus("error");
      }
    } catch {
      setErrorMessage(t.errNetwork);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-hline bg-ink2 p-8" role="status">
        <p className="font-serif text-2xl mb-2">{t.successTitle}</p>
        <p className="text-paperdim leading-relaxed">{t.successBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate={false}>
      <div>
        <label htmlFor="topic" className={labelClass}>
          {t.topic}
        </label>
        <select id="topic" name="topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={fieldClass}>
          {enquiryTopics.map((x) => (
            <option key={x.id} value={x.id}>
              {topics[x.id] || x.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className={labelClass}>{t.name}</label>
          <input type="text" id="name" name="name" required autoComplete="name" className={fieldClass} placeholder={t.namePlaceholder} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>{t.email}</label>
          <input type="email" id="email" name="email" required autoComplete="email" className={fieldClass} placeholder={t.emailPlaceholder} />
        </div>
      </div>

      <div>
        <label htmlFor="organisation" className={labelClass}>
          {t.organisation} <span className="normal-case text-paperdim/70">{t.optional}</span>
        </label>
        <input
          type="text"
          id="organisation"
          name="organisation"
          autoComplete="organization"
          className={fieldClass}
          placeholder={t.organisationPlaceholder}
        />
      </div>

      <div>
        <label htmlFor="onBehalfOf" className={labelClass}>
          {t.onBehalfOf} <span className="normal-case text-paperdim/70">{t.optional}</span>
        </label>
        <input
          type="text"
          id="onBehalfOf"
          name="onBehalfOf"
          className={fieldClass}
          placeholder={t.onBehalfOfPlaceholder}
        />
      </div>

      <fieldset>
        <legend className={labelClass}>{t.reply}</legend>
        <div className="flex flex-wrap gap-3">
          {[
            ["email", t.replyEmail],
            ["call", t.replyCall],
          ].map(([value, label]) => (
            <label
              key={value}
              className={`flex items-center gap-2.5 border px-4 py-2.5 cursor-pointer text-sm transition-colors ${
                reply === value ? "border-bronze text-paper" : "border-hline text-paperdim hover:border-bronzedim"
              }`}
            >
              <input
                type="radio"
                name="reply"
                value={value}
                checked={reply === value}
                onChange={() => setReply(value)}
                className="accent-[#c9a15a]"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {reply === "call" && (
        <div>
          <label htmlFor="phone" className={labelClass}>
            {t.phone} <span className="normal-case text-paperdim/70">{t.phoneHint}</span>
          </label>
          <input type="tel" id="phone" name="phone" autoComplete="tel" className={fieldClass} placeholder={t.phonePlaceholder} />
        </div>
      )}

      <div>
        <label htmlFor="message" className={labelClass}>
          {t.message} {!messageRequired && <span className="normal-case text-paperdim/70">{t.optional}</span>}
        </label>
        <textarea
          id="message"
          name="message"
          required={messageRequired}
          rows={6}
          className={`${fieldClass} resize-y`}
          placeholder={t.prompts[topic] || t.prompts.question}
        />
        <p className="text-paperdim text-xs mt-2">
          {hasDocuments ? t.messageHintDocs : t.messageHint}
        </p>
      </div>

      <div>
        <span className={labelClass} id="attachments-label">
          {t.attachments} <span className="normal-case text-paperdim/70">{t.optional}</span>
        </span>
        <p className="text-paperdim text-sm mb-3 max-w-[60ch]" id="attachments-help">
          {fmt(t.attachmentsHelp, { maxFiles: UPLOAD_LIMITS.maxFiles, maxTotal: MAX_TOTAL })}
        </p>
        <label
          htmlFor="attachments"
          className="flex items-center justify-center gap-3 border border-dashed border-bronzedim hover:border-bronze hover:bg-bronze/5 px-4 py-5 cursor-pointer transition-colors text-sm focus-within:outline focus-within:outline-2 focus-within:outline-bronze"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a15a" strokeWidth="1.5" aria-hidden="true">
            <path d="M21 12.5l-8.5 8.5a5 5 0 01-7-7L14 5.5a3.3 3.3 0 014.7 4.7L10.2 18.7a1.7 1.7 0 01-2.4-2.4L15.5 8.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-bronze font-mono text-xs uppercase tracking-[0.06em]">
            {files.length ? t.addMore : t.choose}
          </span>
          <input
            id="attachments"
            type="file"
            multiple
            accept={ACCEPT}
            onChange={addFiles}
            aria-describedby="attachments-help"
            className="sr-only"
          />
        </label>

        {files.length > 0 && (
          <ul className="mt-3 border border-hline divide-y divide-hline" aria-label={t.attachedList}>
            {files.map((f, i) => (
              <li key={f.name + f.size} className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm">
                <span className="truncate">{f.name}</span>
                <span className="flex items-center gap-4 flex-none">
                  <span className="font-mono text-xs text-paperdim">{formatBytes(f.size, locale)}</span>
                  <button
                    type="button"
                    onClick={() => removeFile(i)}
                    className="font-mono text-xs text-paperdim hover:text-rust"
                    aria-label={fmt(t.removeAria, { name: f.name })}
                  >
                    {t.remove}
                  </button>
                </span>
              </li>
            ))}
            <li className="px-4 py-2 font-mono text-[0.68rem] text-paperdim">
              {fmt(t.fileCount, { count: files.length, maxFiles: UPLOAD_LIMITS.maxFiles, size: formatBytes(totalBytes, locale), maxTotal: MAX_TOTAL })}
            </li>
          </ul>
        )}
        {fileError && (
          <p className="text-rust text-sm mt-2" role="alert">
            {fileError}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="links" className={labelClass}>
          {t.links} <span className="normal-case text-paperdim/70">{t.optional}</span>
        </label>
        <p className="text-paperdim text-sm mb-3 max-w-[60ch]" id="links-help">
          {fmt(t.linksHelp, { email: CONTACT_EMAIL })}
        </p>
        <textarea
          id="links"
          name="links"
          rows={3}
          value={linksText}
          onChange={(e) => setLinksText(e.target.value)}
          aria-describedby="links-help"
          className={`${fieldClass} resize-y font-mono text-sm`}
          placeholder="https://…"
        />
        {linksText.trim() && (
          <p className={`text-xs mt-2 ${links.length > MAX_LINKS ? "text-rust" : "text-paperdim"}`} aria-live="polite">
            {links.length === 0
              ? t.linksNone
              : links.length > MAX_LINKS
              ? fmt(t.linksTooMany, { count: links.length, max: MAX_LINKS })
              : links.length === 1
              ? t.linksOne
              : fmt(t.linksMany, { count: links.length })}
          </p>
        )}
      </div>

      {/* Honeypot field, hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="website">{t.honeypot}</label>
        <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <p className="text-rust text-sm" role="alert">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="font-mono text-xs uppercase tracking-[0.06em] px-6 py-3.5 bg-bronze text-ink font-medium hover:bg-bronzelight disabled:opacity-50 transition-colors w-fit"
      >
        {status === "loading" ? (files.length ? t.uploading : t.sending) : t.send}
      </button>
    </form>
  );
}
