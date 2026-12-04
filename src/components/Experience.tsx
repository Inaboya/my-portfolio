import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { experience } from "../data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parseMonth(s: string): Date {
  if (/present/i.test(s)) return new Date();
  const [mon, year] = s.split(" ");
  return new Date(Number(year), Math.max(0, MONTHS.indexOf(mon)), 1);
}

/** "1 yr 3 mos" style tenure, inclusive of start and end months. */
function tenure(start: string, end: string): string {
  const a = parseMonth(start);
  const b = parseMonth(end);
  const months = Math.max(1, (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth()) + 1);
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`].filter(Boolean).join(" ");
}

const COLLAPSED_COUNT = 4;

export default function Experience() {
  const [showAll, setShowAll] = useState(false);
  // Every role stays in the HTML (so search engines index the full history);
  // older ones are just visually collapsed until expanded.
  const lastShown = showAll ? experience.length - 1 : Math.min(COLLAPSED_COUNT, experience.length) - 1;

  return (
    <section id="log" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16 md:py-24">
      <SectionHeading
        eyebrow="01 / Log"
        title="Trade log"
        intro="Every role, in order, with what actually shipped — labeled the way a position sheet would label it."
      />

      <ol className="relative flex flex-col border-l border-line/60 md:ml-[248px]">
        {experience.map((role, i) => (
          <Reveal
            as="li"
            key={role.ticker}
            delay={Math.min(i, 3) * 60}
            className={`group relative pl-8 md:pl-10 ${i === lastShown ? "pb-0" : "pb-12"} ${i > lastShown ? "hidden" : ""}`}
          >
            {/* Timeline node */}
            <span
              className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-ink ${
                role.end === "Present" ? "bg-green shadow-[0_0_0_4px_rgba(62,207,142,0.2)]" : "bg-line group-hover:bg-amber"
              } transition-colors`}
              aria-hidden
            />

            {/* Metadata — pulled left of the line on desktop */}
            <div className="mb-5 md:absolute md:-left-[248px] md:top-0 md:mb-0 md:w-[220px] md:text-right">
              <div className="inline-block rounded bg-green/10 px-2 py-0.5 font-mono text-xs font-semibold text-green">
                {role.ticker}
              </div>
              <div className="mt-2 font-mono text-xs text-muted">
                {role.start} — {role.end}
              </div>
              <div className="font-mono text-[11px] text-muted/70">{tenure(role.start, role.end)}</div>
            </div>

            <h3 className="font-display text-2xl font-medium tracking-tight text-text">
              {role.company}
              {role.companyNote && <span className="ml-2 align-middle font-mono text-xs font-normal text-muted">{role.companyNote}</span>}
            </h3>
            <div className="mt-1 text-sm font-medium text-text/80">
              {role.role} <span className="text-muted">· {role.location}</span>
            </div>

            <ul className="mt-5 grid gap-5 lg:grid-cols-2">
              {role.bullets.map((bullet) => (
                <li
                  key={bullet.label}
                  className="rounded-lg border border-line/50 bg-white/[0.015] p-4 transition-colors duration-200 hover:border-amber/40 hover:bg-white/[0.03]"
                >
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-amber">{bullet.label}</div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{bullet.detail}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>

      {experience.length > COLLAPSED_COUNT && (
        <div className="mt-10 md:ml-[248px]">
          <button
            onClick={() => setShowAll((s) => !s)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 rounded border border-line/80 px-4 py-2 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:border-green/50 hover:text-green"
          >
            {showAll ? "Show fewer roles" : `Show ${experience.length - COLLAPSED_COUNT} earlier roles`}
            <ChevronDown size={14} className={`transition-transform ${showAll ? "rotate-180" : ""}`} />
          </button>
        </div>
      )}
    </section>
  );
}
