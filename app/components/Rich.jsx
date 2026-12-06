import { Fragment } from "react";
import LocaleLink from "./LocaleLink";

// Renders the small amount of formatting allowed in content files, so translators
// work with plain text:   [link text](/path)   **strong**   *emphasis*
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;

export default function Rich({
  text,
  linkClassName = "text-bronze hover:underline underline-offset-4",
  strongClassName = "font-medium text-bronze",
}) {
  if (text == null) return null;
  const s = String(text);
  const out = [];
  let last = 0;
  let m;
  let i = 0;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(s))) {
    if (m.index > last) out.push(<Fragment key={i++}>{s.slice(last, m.index)}</Fragment>);
    if (m[1]) {
      out.push(
        <LocaleLink key={i++} href={m[2]} className={linkClassName}>
          {m[1]}
        </LocaleLink>
      );
    } else if (m[3]) {
      out.push(
        <strong key={i++} className={strongClassName}>
          {m[3]}
        </strong>
      );
    } else if (m[4]) {
      out.push(<em key={i++}>{m[4]}</em>);
    }
    last = TOKEN.lastIndex;
  }
  if (last < s.length) out.push(<Fragment key={i++}>{s.slice(last)}</Fragment>);
  return <>{out}</>;
}
