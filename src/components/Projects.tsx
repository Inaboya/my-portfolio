import { ArrowUpRight } from "lucide-react";
import { projects } from "../data";
import { useUI } from "../context/UIContext";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const tagStyles: Record<string, string> = {
  "Capital Markets": "border-sky-400/30 bg-sky-400/10 text-sky-300",
  Fintech: "border-green/30 bg-green/10 text-green",
  Agritech: "border-amber/30 bg-amber/10 text-amber",
  Product: "border-text/20 bg-text/5 text-text",
  "Small Business": "border-rose-400/30 bg-rose-400/10 text-rose-300",
};

const filters = ["All", ...Array.from(new Set(projects.map((p) => p.tag)))];

export default function Projects() {
  const { projectFilter, setProjectFilter } = useUI();
  const visible = projectFilter === "All" ? projects : projects.filter((p) => p.tag === projectFilter);

  return (
    <section id="positions" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-16 md:py-24">
      <SectionHeading
        eyebrow="03 / Positions"
        title="Shipped projects"
        intro="Products taken from build to production, not prototypes left on a branch."
      />

      <div role="toolbar" aria-label="Filter projects by sector" className="-mt-4 mb-8 flex flex-wrap gap-2">
        {filters.map((f) => {
          const count = f === "All" ? projects.length : projects.filter((p) => p.tag === f).length;
          const active = projectFilter === f;
          return (
            <button
              key={f}
              onClick={() => setProjectFilter(f)}
              aria-pressed={active}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                active
                  ? "border-green bg-green text-ink"
                  : "border-line/80 text-muted hover:border-green/50 hover:text-text"
              }`}
            >
              {f} <span className={active ? "text-ink/60" : "text-muted/60"}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2" aria-live="polite">
        {visible.map((project, i) => (
          <Reveal key={project.name} delay={(i % 2) * 70}>
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-line/60 bg-panel/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-green/50 hover:bg-panel/80 hover:shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
            >
              {/* Hover glow */}
              <span
                className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-green/10 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden
              />
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-xl font-medium tracking-tight text-text transition-colors duration-200 group-hover:text-green">
                    {project.name}
                  </h3>
                  <span
                    className={`shrink-0 rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                      tagStyles[project.tag] ?? "border-line/40 bg-white/[0.03] text-muted"
                    }`}
                  >
                    {project.tag}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
              </div>

              <div className="relative mt-6 flex items-end justify-between gap-4 border-t border-line/40 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.split(",").map((t) => (
                    <span key={t} className="rounded bg-white/[0.04] px-1.5 py-0.5 font-mono text-[11px] text-muted">
                      {t.trim()}
                    </span>
                  ))}
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-muted/70 transition-colors group-hover:text-green">
                  {new URL(project.url).hostname.replace(/^www\./, "")}
                  <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
