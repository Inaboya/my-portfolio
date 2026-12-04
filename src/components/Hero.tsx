import { useEffect, useRef, useState } from "react";
import { ArrowRight, CalendarClock, Download, MessageCircleQuestion, Mic } from "lucide-react";
import { heroStats, profile } from "../data";
import { getTopic, suggestedTopicIds } from "../lib/answers";
import { prefersReducedMotion, useUI } from "../context/UIContext";

const heroQuestions = suggestedTopicIds
  .slice(0, 3)
  .map((id) => getTopic(id)?.question)
  .filter((q): q is string => !!q);

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  // Pre-rendered HTML (and crawlers) get the final number; browsers count up.
  const [n, setN] = useState(() => (typeof window === "undefined" || prefersReducedMotion() ? to : 0));
  const ref = useRef<HTMLSpanElement>(null);
  const decimals = Number.isInteger(to) ? 0 : 1;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1200);
        setN(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <span ref={ref} className="tabular-nums">
      {n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const { openAssistant, openBooking, scrollToSection } = useUI();

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Backdrop: faint grid + glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-green/10 blur-[120px]" aria-hidden />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-16 md:pb-24 md:pt-24 lg:grid-cols-[1.35fr_1fr] lg:items-center">
        <div className="flex flex-col gap-6">
          <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-green/20 bg-green/10 px-3 py-1 font-mono text-xs font-medium uppercase tracking-widest text-green animate-rise">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
            </span>
            Open to remote roles · {profile.location} ({profile.timezone})
          </div>

          <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-text animate-rise [animation-delay:80ms] sm:text-6xl md:text-7xl">
            {profile.name.split(" ")[0]}{" "}
            <span className="bg-gradient-to-r from-green via-green to-amber bg-clip-text text-transparent">
              {profile.name.split(" ").slice(1).join(" ")}
            </span>
          </h1>

          <div className="flex flex-wrap items-center gap-2 font-mono text-lg animate-rise [animation-delay:160ms] sm:text-xl">
            <span className="font-semibold text-amber">{profile.role}</span>
            <span className="text-line">//</span>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-muted sm:text-sm">
              {["capital markets", "fintech", "agritech", "web3"].map((t) => (
                <span key={t} className="rounded border border-line/40 bg-white/[0.04] px-2 py-0.5">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-muted animate-rise [animation-delay:240ms] sm:text-lg">
            {profile.summary}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-sm animate-rise [animation-delay:320ms]">
            <button
              onClick={openBooking}
              className="group inline-flex items-center gap-2 rounded bg-green px-5 py-3 font-semibold text-ink transition-all duration-200 hover:bg-green/90 hover:shadow-[0_0_24px_rgba(62,207,142,0.35)] active:scale-[0.98]"
            >
              <CalendarClock size={15} />
              Book a 30-min call
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              onClick={() => scrollToSection("positions")}
              className="inline-flex items-center gap-1.5 rounded border border-line/80 bg-white/[0.01] px-5 py-3 text-text transition-all duration-200 hover:border-green/80 hover:bg-green/5 hover:text-green active:scale-[0.98]"
            >
              See shipped work
            </button>
            <a
              href={profile.cv}
              download="David_Momoh_CV.pdf"
              className="inline-flex items-center gap-2 rounded border border-amber/40 bg-amber/5 px-5 py-3 text-amber transition-all duration-200 hover:border-amber hover:bg-amber/10 active:scale-[0.98]"
            >
              <Download size={15} />
              Download CV
            </a>
            <a href={`mailto:${profile.email}`} className="px-2 py-3 text-muted transition-colors hover:text-green">
              Email ↗
            </a>
            <a
              href={`https://${profile.github}`}
              target="_blank"
              rel="noreferrer"
              className="px-2 py-3 text-muted transition-colors hover:text-green"
            >
              GitHub ↗
            </a>
            <a
              href={`https://${profile.linkedin}`}
              target="_blank"
              rel="noreferrer"
              className="px-2 py-3 text-muted transition-colors hover:text-green"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* "Interview me" terminal card */}
        <div className="animate-rise [animation-delay:400ms]">
          <div className="overflow-hidden rounded-xl border border-line bg-panel/70 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur">
            <div className="flex items-center gap-2 border-b border-line/70 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green/70" />
              <span className="ml-2 font-mono text-[11px] text-muted">interview — david</span>
            </div>
            <div className="p-5">
              <p className="font-mono text-xs text-muted">
                <span className="text-green">$</span> ask --about david
              </p>
              <p className="mt-3 text-sm leading-relaxed text-text/90">
                Skip the skim — ask about my experience, stack or availability and get an instant answer from my résumé.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                {heroQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => openAssistant(q)}
                    className="group flex items-center justify-between gap-3 rounded-lg border border-line/70 bg-ink/50 px-3 py-2 text-left text-sm text-text/85 transition-colors hover:border-green/50 hover:text-green"
                  >
                    <span>{q}</span>
                    <MessageCircleQuestion size={13} className="shrink-0 text-muted group-hover:text-green" />
                  </button>
                ))}
              </div>
              <p className="mt-4 border-t border-line/60 pt-4 font-mono text-[11px] leading-relaxed text-muted">
                <Mic size={12} className="mr-1.5 inline -translate-y-px text-green" />
                Hands-free:{" "}
                <span className="hidden sm:inline">
                  press <kbd className="rounded border border-line px-1 text-text">M</kbd>
                </span>
                <span className="sm:hidden">tap the mic</span> and say “go to projects”
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Headline numbers */}
      <div className="relative mx-auto max-w-6xl px-6 pb-16 md:pb-20">
        <dl className="grid grid-cols-2 divide-line/60 rounded-xl border border-line/60 bg-panel/30 md:grid-cols-4 md:divide-x">
          {heroStats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse px-5 py-5 md:px-6">
              <dt className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">{s.label}</dt>
              <dd className="font-display text-3xl font-semibold text-text md:text-4xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
