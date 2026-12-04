import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, AtSign, CalendarClock, Download, CornerDownLeft, ExternalLink, Filter, MessageCircleQuestion, Mic, Search } from "lucide-react";
import { projects, sections } from "../data";
import { useUI } from "../context/UIContext";
import { useCommandRunner } from "../hooks/useCommandRunner";
import type { VoiceCommand } from "../lib/voiceCommands";

type Item = { id: string; label: string; hint: string; icon: typeof Search; cmd: VoiceCommand };

const tags = Array.from(new Set(projects.map((p) => p.tag)));

const baseItems: Item[] = [
  ...sections.map((s) => ({
    id: `go-${s.id}`,
    label: `Go to ${s.label}`,
    hint: "Navigate",
    icon: ArrowRight,
    cmd: { type: "section", id: s.id } as VoiceCommand,
  })),
  ...["All", ...tags].map((tag) => ({
    id: `filter-${tag}`,
    label: tag === "All" ? "Show all projects" : `Show ${tag} projects`,
    hint: "Filter",
    icon: Filter,
    cmd: { type: "filter", tag } as VoiceCommand,
  })),
  { id: "assistant", label: "Ask a question about David", hint: "Ask", icon: MessageCircleQuestion, cmd: { type: "assistant" } },
  { id: "book", label: "Book a 30-min call", hint: "Call", icon: CalendarClock, cmd: { type: "book" } },
  { id: "cv", label: "Download CV (PDF)", hint: "CV", icon: Download, cmd: { type: "cv" } },
  { id: "github", label: "Open GitHub", hint: "Link", icon: ExternalLink, cmd: { type: "open", target: "github" } },
  { id: "linkedin", label: "Open LinkedIn", hint: "Link", icon: ExternalLink, cmd: { type: "open", target: "linkedin" } },
  { id: "email", label: "Email David", hint: "Contact", icon: AtSign, cmd: { type: "open", target: "email" } },
];

/** ⌘K / Ctrl+K quick actions. Free text can also be sent to "Ask about David". */
export default function CommandPalette() {
  const { paletteOpen, setPaletteOpen } = useUI();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen(!paletteOpen);
      } else if (e.key === "Escape" && paletteOpen) {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen, setPaletteOpen]);

  // Mounting the dialog fresh on each open resets its query and selection.
  return paletteOpen ? <PaletteDialog onClose={() => setPaletteOpen(false)} /> : null;
}

function PaletteDialog({ onClose }: { onClose: () => void }) {
  const run = useCommandRunner();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => inputRef.current?.focus(), []);

  const items = useMemo<Item[]>(() => {
    const q = query.trim().toLowerCase();
    const matched = q
      ? baseItems.filter((i) => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q))
      : [...baseItems];
    if (q.length > 2) {
      matched.push({
        id: "ask",
        label: `Ask: “${query.trim()}”`,
        hint: "Ask",
        icon: MessageCircleQuestion,
        cmd: { type: "assistant", question: query.trim() },
      });
    }
    return matched;
  }, [query]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const choose = (item: Item | undefined) => {
    if (!item) return;
    onClose();
    run(item.cmd);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-ink/70 px-4 pt-[12vh] backdrop-blur-sm animate-fade"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-label="Quick actions"
        className="w-full max-w-lg overflow-hidden rounded-xl border border-line bg-panel shadow-[0_30px_80px_rgba(0,0,0,0.6)] animate-rise"
      >
        <div className="flex items-center gap-3 border-b border-line/70 px-4">
          <Search size={16} className="text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(items.length - 1, a + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(0, a - 1));
              } else if (e.key === "Enter") {
                e.preventDefault();
                choose(items[active]);
              }
            }}
            placeholder="Jump to a section, filter projects, or ask a question…"
            aria-label="Search actions"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={items[active] ? `palette-${items[active].id}` : undefined}
            className="h-14 flex-1 bg-transparent text-sm text-text placeholder:text-muted/70 focus:outline-none"
          />
          <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
        </div>
        <ul id="palette-list" ref={listRef} role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
          {items.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No matches</li>}
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <li
                key={item.id}
                id={`palette-${item.id}`}
                data-index={i}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setActive(i)}
                onClick={() => choose(item)}
                className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                  i === active ? "bg-green/10 text-green" : "text-text/90"
                }`}
              >
                <Icon size={15} className={i === active ? "text-green" : "text-muted"} />
                <span className="flex-1 truncate">{item.label}</span>
                {i === active ? (
                  <CornerDownLeft size={13} />
                ) : (
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted/70">{item.hint}</span>
                )}
              </li>
            );
          })}
        </ul>
        <div className="flex items-center justify-between border-t border-line/70 px-4 py-2 font-mono text-[10px] text-muted">
          <span>↑↓ navigate · ↵ select</span>
          <span className="inline-flex items-center gap-1">
            <Mic size={11} /> press M to use your voice
          </span>
        </div>
      </div>
    </div>
  );
}
