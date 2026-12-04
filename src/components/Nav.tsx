import { useEffect, useState, type MouseEvent } from "react";
import { CalendarClock, Command, Download, Menu, MessageCircleQuestion, X } from "lucide-react";
import { profile, sections } from "../data";
import { useUI } from "../context/UIContext";
import { useActiveSection, useScrollProgress } from "../hooks/useActiveSection";

const navSections = sections.filter((s) => s.id !== "top" && s.id !== "contact");

export default function Nav() {
  const active = useActiveSection();
  const progress = useScrollProgress();
  const { scrollToSection, setPaletteOpen, openAssistant, openBooking } = useUI();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMac] = useState(() => typeof navigator === "undefined" || /Mac|iPhone|iPad/.test(navigator.userAgent));

  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);

  const go = (id: (typeof sections)[number]["id"]) => (e: MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-ink/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5" aria-label="Primary">
        <a
          href="#top"
          onClick={go("top")}
          className="group inline-flex items-center gap-1.5 font-mono text-sm tracking-tight text-text"
          aria-label={`${profile.name} — back to top`}
        >
          <span className="font-semibold text-green group-hover:underline">david@momoh</span>
          <span className="text-muted">:~$</span>
          <span className="inline-block h-3.5 w-2 animate-blink bg-green/80" aria-hidden />
        </a>

        <ul className="hidden items-center gap-7 font-mono text-xs uppercase tracking-widest md:flex">
          {navSections.map((s) => {
            const isActive = active === s.id;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={go(s.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`group relative py-1 transition-colors hover:text-green ${isActive ? "text-green" : "text-muted"}`}
                >
                  {s.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-[2px] bg-green transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPaletteOpen(true)}
            className="hidden items-center gap-2 rounded border border-line/80 px-2.5 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-green/50 hover:text-text sm:inline-flex"
            aria-label="Open quick actions"
          >
            {isMac ? <Command size={12} /> : <span>Ctrl</span>}
            <span>K</span>
          </button>
          <a
            href={profile.cv}
            download="David_Momoh_CV.pdf"
            className="hidden items-center gap-1.5 rounded border border-line/80 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:border-amber/60 hover:text-amber sm:inline-flex"
          >
            <Download size={13} />
            <span>CV</span>
          </a>
          <button
            onClick={openBooking}
            className="hidden items-center gap-1.5 rounded bg-green px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-ink transition-all duration-200 hover:bg-green/90 hover:shadow-[0_0_15px_rgba(62,207,142,0.35)] active:scale-[0.98] lg:inline-flex"
          >
            <CalendarClock size={13} />
            <span>Book a call</span>
          </button>
          <button
            onClick={() => openAssistant()}
            className="inline-flex items-center gap-1.5 rounded border border-green/30 bg-green/5 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-green transition-all duration-200 hover:border-green hover:bg-green hover:text-ink active:scale-[0.98]"
          >
            <MessageCircleQuestion size={13} />
            <span>Ask</span>
          </button>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="grid h-8 w-8 place-items-center rounded border border-line/80 text-text md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-line/60 bg-ink/95 md:hidden animate-fade">
          <ul className="mx-auto flex max-w-6xl flex-col px-6 py-3 font-mono text-sm uppercase tracking-widest">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={go(s.id)}
                  className={`flex items-center justify-between py-3 ${active === s.id ? "text-green" : "text-muted"}`}
                >
                  {s.label}
                  {active === s.id && <span className="h-1.5 w-1.5 rounded-full bg-green" />}
                </a>
              </li>
            ))}
            <li className="mt-1 border-t border-line/60 pt-1">
              <button
                onClick={() => {
                  setMenuOpen(false);
                  openBooking();
                }}
                className="flex w-full items-center justify-between py-3 uppercase text-green"
              >
                Book a 30-min call
                <CalendarClock size={15} />
              </button>
            </li>
            <li>
              <a
                href={profile.cv}
                download="David_Momoh_CV.pdf"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-3 text-amber"
              >
                Download CV
                <Download size={15} />
              </a>
            </li>
          </ul>
        </div>
      )}

      <div
        className="absolute bottom-[-1px] left-0 h-[2px] bg-gradient-to-r from-green to-amber transition-[width] duration-150"
        style={{ width: `${progress * 100}%` }}
        aria-hidden
      />
    </header>
  );
}
