import PageIntro from "../components/PageIntro";
import AskBand from "../components/AskBand";
import Rich from "../components/Rich";
import { Section, Eyebrow, H2, Lede, StatusTag, PrimaryButton, TextLink } from "../components/ui";
import { getContent } from "../lib/i18n/content";

// Which status tags each research item carries (labels come from content "status").
const WORK = [
  { id: "survey", status: [["preparation", "preparation"]] },
  { id: "masonry", status: [["research", "prototype"], ["preparation", "synthetic"]] },
  { id: "openings", status: [["research", "prototype"], ["preparation", "synthetic"]] },
  { id: "arches", status: [["research", "prototype"], ["preparation", "synthetic"]] },
  { id: "sequence", status: [["research", "early"]] },
];

function ArchSchematic({ t }) {
  // A simple schematic, drawn for this page. Not HCFM software output.
  const cx = 160;
  const cy = 170;
  const rIn = 90;
  const rOut = 120;
  const n = 9;
  const p = (r, a) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy - r * Math.sin(a)).toFixed(1)}`;
  const stones = Array.from({ length: n }, (_, i) => {
    const a0 = Math.PI - (i * Math.PI) / n;
    const a1 = Math.PI - ((i + 1) * Math.PI) / n;
    return `M${p(rIn, a0)} L${p(rOut, a0)} A${rOut},${rOut} 0 0 1 ${p(rOut, a1)} L${p(rIn, a1)} A${rIn},${rIn} 0 0 0 ${p(rIn, a0)} Z`;
  });
  return (
    <figure className="bg-blueprint border border-[#1c2c44] p-4">
      <svg viewBox="0 0 320 210" className="w-full h-auto" role="img" aria-label={t.aria}>
        {stones.map((d, i) => (
          <path
            key={i}
            d={d}
            fill={i === 4 ? "rgba(201,161,90,.18)" : "none"}
            stroke={i === 4 ? "#c9a15a" : "#d8e7f3"}
            strokeWidth={i === 4 ? 1.6 : 1}
          />
        ))}
        <path d={`M${cx - rIn},${cy} A${rIn},${rIn} 0 0 1 ${cx + rIn},${cy}`} fill="none" stroke="#cbb98f" strokeDasharray="4 4" strokeWidth="1.2" />
        <g stroke="#5c7996" strokeWidth="1">
          {[-60, -30, 0, 30, 60].map((x) => (
            <line key={x} x1={cx + x} y1={cy - Math.sqrt(rIn * rIn - x * x)} x2={cx + x} y2={cy + 25} />
          ))}
          <line x1={cx - rIn} y1={cy + 25} x2={cx + rIn} y2={cy + 25} />
        </g>
        <text x="200" y="28" fontFamily="var(--font-plex-mono), monospace" fontSize="8" fill="#c9a15a">
          {t.keystone}
        </text>
        <line x1="198" y1="25" x2="172" y2="45" stroke="#c9a15a" strokeWidth=".7" />
        <text x="318" y="196" textAnchor="end" fontFamily="var(--font-plex-mono), monospace" fontSize="8" fill="#cbb98f">
          {t.centering}
        </text>
      </svg>
      <figcaption className="font-mono text-[0.62rem] uppercase tracking-[0.06em] text-bplineDim mt-2">{t.caption}</figcaption>
    </figure>
  );
}

export default function DemonstrationsView({ locale = "en" }) {
  const t = getContent(locale, "demonstrations");

  return (
    <>
      <PageIntro eyebrow={t.intro.eyebrow} title={t.intro.title} lede={t.intro.lede} />

      <Section className="!pt-14 grid lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-14 items-center">
        <div>
          <Eyebrow>{t.why.eyebrow}</Eyebrow>
          <H2>{t.why.title}</H2>
          <Lede className="mb-4">{t.why.p1}</Lede>
          <Lede>
            <Rich text={t.why.p2} />
          </Lede>
        </div>
        <ArchSchematic t={t.schematic} />
      </Section>

      <Section>
        <H2 className="mb-10">{t.current.title}</H2>
        <div className="flex flex-col">
          {WORK.map((w) => {
            const item = t.current.items[w.id];
            return (
              <article key={w.id} className="grid md:grid-cols-[1fr_1.5fr] gap-4 md:gap-10 py-8 border-t border-hline last:border-b">
                <div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {w.status.map(([kind, label]) => (
                      <StatusTag key={label} kind={kind}>
                        {t.status[label]}
                      </StatusTag>
                    ))}
                  </div>
                  <h3 className="font-serif font-medium text-xl mb-1">{item.title}</h3>
                  <p className="font-serif italic text-paperdim">{item.question}</p>
                </div>
                <div>
                  <p className="leading-relaxed mb-3">{item.body}</p>
                  <p className="text-paperdim text-[0.95rem] leading-relaxed border-l-2 border-sand/60 pl-4">
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-sand block mb-1">{t.current.limitsLabel}</span>
                    {item.limit}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section tone="raised" className="grid md:grid-cols-2 gap-10">
        <div>
          <Eyebrow>{t.walkthrough.eyebrow}</Eyebrow>
          <h2 className="font-serif font-medium text-2xl mb-3">{t.walkthrough.title}</h2>
          <p className="text-paperdim leading-relaxed mb-5">{t.walkthrough.body}</p>
          <PrimaryButton href="/contact?topic=walkthrough">{t.walkthrough.cta}</PrimaryButton>
        </div>
        <div>
          <Eyebrow>{t.collab.eyebrow}</Eyebrow>
          <h2 className="font-serif font-medium text-2xl mb-3">{t.collab.title}</h2>
          <p className="text-paperdim leading-relaxed mb-5">{t.collab.body}</p>
          <TextLink href="/heritage-collaboration">{t.collab.link}</TextLink>
        </div>
      </Section>

      <AskBand locale={locale} title={t.ask.title} body={t.ask.body} topic="walkthrough" primaryLabel={t.ask.primary} />
    </>
  );
}
