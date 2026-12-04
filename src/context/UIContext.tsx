import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { SectionId } from "../data";

type ProjectFilter = string; // "All" or a project tag

type UIState = {
  assistantOpen: boolean;
  /** A question queued for the assistant (from voice or the palette). */
  /** Wrapped in an object so asking the same text twice is still a new request. */
  pendingQuestion: { text: string } | null;
  paletteOpen: boolean;
  bookingOpen: boolean;
  projectFilter: ProjectFilter;
  openAssistant: (question?: string) => void;
  closeAssistant: () => void;
  clearPendingQuestion: () => void;
  setPaletteOpen: (open: boolean) => void;
  openBooking: () => void;
  closeBooking: () => void;
  setProjectFilter: (filter: ProjectFilter) => void;
  scrollToSection: (id: SectionId) => void;
};

const UIContext = createContext<UIState | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [pendingQuestion, setPendingQuestion] = useState<{ text: string } | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>("All");

  const openAssistant = useCallback((question?: string) => {
    if (question?.trim()) setPendingQuestion({ text: question.trim() });
    setAssistantOpen(true);
  }, []);

  const closeAssistant = useCallback(() => setAssistantOpen(false), []);

  const clearPendingQuestion = useCallback(() => setPendingQuestion(null), []);

  const openBooking = useCallback(() => {
    setPaletteOpen(false);
    setBookingOpen(true);
  }, []);
  const closeBooking = useCallback(() => setBookingOpen(false), []);

  // Shareable deep link: /#book opens the booking modal (also used by links
  // inside "Ask about David" answers).
  useEffect(() => {
    const check = () => {
      if (location.hash === "#book") {
        setBookingOpen(true);
        history.replaceState(null, "", location.pathname + location.search);
      }
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);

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
      bookingOpen,
      projectFilter,
      openAssistant,
      closeAssistant,
      clearPendingQuestion,
      setPaletteOpen,
      openBooking,
      closeBooking,
      setProjectFilter,
      scrollToSection,
    }),
    [
      assistantOpen,
      pendingQuestion,
      paletteOpen,
      bookingOpen,
      projectFilter,
      openAssistant,
      closeAssistant,
      clearPendingQuestion,
      openBooking,
      closeBooking,
      scrollToSection,
    ],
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
