import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { SectionId } from "../data";

type ProjectFilter = string; // "All" or a project tag

type UIState = {
  assistantOpen: boolean;
  /** A question queued for the assistant (from voice or the palette). */
  pendingQuestion: { text: string; spoken: boolean } | null;
  paletteOpen: boolean;
  projectFilter: ProjectFilter;
  openAssistant: (question?: string, opts?: { spoken?: boolean }) => void;
  closeAssistant: () => void;
  clearPendingQuestion: () => void;
  setPaletteOpen: (open: boolean) => void;
  setProjectFilter: (filter: ProjectFilter) => void;
  scrollToSection: (id: SectionId) => void;
};

const UIContext = createContext<UIState | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [pendingQuestion, setPendingQuestion] = useState<{ text: string; spoken: boolean } | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>("All");

  const openAssistant = useCallback((question?: string, opts?: { spoken?: boolean }) => {
    if (question?.trim()) setPendingQuestion({ text: question.trim(), spoken: !!opts?.spoken });
    setAssistantOpen(true);
  }, []);

  const closeAssistant = useCallback(() => setAssistantOpen(false), []);

  const clearPendingQuestion = useCallback(() => setPendingQuestion(null), []);

  const scrollToSection = useCallback((id: SectionId) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
  }, []);

  const value = useMemo(
    () => ({
      assistantOpen,
      pendingQuestion,
      paletteOpen,
      projectFilter,
      openAssistant,
      closeAssistant,
      clearPendingQuestion,
      setPaletteOpen,
      setProjectFilter,
      scrollToSection,
    }),
    [assistantOpen, pendingQuestion, paletteOpen, projectFilter, openAssistant, closeAssistant, clearPendingQuestion, scrollToSection],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

// eslint-disable-next-line react/only-export-components
export function useUI(): UIState {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used inside <UIProvider>");
  return ctx;
}

// eslint-disable-next-line react/only-export-components
export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
