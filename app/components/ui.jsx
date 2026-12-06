import Link from "./LocaleLink";

// Shared building blocks so every page uses the same rhythm and button styles.

export function Section({ children, className = "", id, tone = "default" }) {
  const bg = tone === "raised" ? "bg-ink2" : "";
  return (
    <section id={id} className={`border-t border-hline ${bg}`}>
      <div className={`mx-auto max-w-6xl px-5 sm:px-6 py-16 md:py-20 ${className}`}>{children}</div>
    </section>
  );
}

export function Eyebrow({ children, className = "" }) {
  return (
    <p className={`font-mono text-xs tracking-[0.16em] uppercase text-bronze mb-4 ${className}`}>{children}</p>
  );
}

export function H2({ children, className = "" }) {
  return (
    <h2 className={`font-serif font-medium text-2xl sm:text-3xl text-balance mb-4 ${className}`}>{children}</h2>
  );
}

export function Lede({ children, className = "" }) {
  return <p className={`text-paperdim leading-relaxed max-w-[64ch] ${className}`}>{children}</p>;
}

const btnBase =
  "inline-block font-mono text-xs uppercase tracking-[0.06em] px-5 py-3 transition-colors text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze";

export function PrimaryButton({ href, children, className = "" }) {
  return (
    <Link href={href} className={`${btnBase} bg-bronze text-ink font-medium hover:bg-bronzelight ${className}`}>
      {children}
    </Link>
  );
}

export function SecondaryButton({ href, children, className = "" }) {
  return (
    <Link
      href={href}
      className={`${btnBase} border border-bronzedim text-bronze hover:border-bronze hover:bg-bronze/10 ${className}`}
    >
      {children}
    </Link>
  );
}

export function TextLink({ href, children, className = "" }) {
  return (
    <Link href={href} className={`font-mono text-sm text-bronze hover:underline underline-offset-4 ${className}`}>
      {children}
    </Link>
  );
}

// Maturity / status tag. Deliberately a different shape from the evidence
// labels: software maturity and evidence state are different things.
const statusStyles = {
  available: "border-bronze text-bronze",
  published: "border-bplineLight/70 text-bplineLight",
  research: "border-sand/70 text-sand border-dashed",
  preparation: "border-paperdim/60 text-paperdim border-dashed",
};

export function StatusTag({ kind = "available", children }) {
  return (
    <span
      className={`inline-block font-mono text-[0.62rem] uppercase tracking-[0.1em] border px-2 py-1 ${statusStyles[kind]}`}
    >
      {children}
    </span>
  );
}
