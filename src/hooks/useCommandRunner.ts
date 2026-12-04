import { useCallback } from "react";
import { profile, sections } from "../data";
import { prefersReducedMotion, useUI } from "../context/UIContext";
import type { VoiceCommand } from "../lib/voiceCommands";
import { downloadCv } from "../lib/downloadCv";

const links = {
  github: `https://${profile.github}`,
  linkedin: `https://${profile.linkedin}`,
  email: `mailto:${profile.email}`,
};

/**
 * Executes a command from voice or the command palette. Returns a short
 * human-readable confirmation (shown as feedback), or null if not understood.
 */
export function useCommandRunner(handlers: { onHelp?: () => void } = {}) {
  const ui = useUI();
  const { onHelp } = handlers;

  return useCallback(
    (cmd: VoiceCommand): string | null => {
      const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
      switch (cmd.type) {
        case "section": {
          ui.scrollToSection(cmd.id);
          return `Going to ${sections.find((s) => s.id === cmd.id)?.label ?? cmd.id}`;
        }
        case "scroll":
          window.scrollBy({ top: (cmd.direction === "down" ? 1 : -1) * window.innerHeight * 0.8, behavior });
          return `Scrolling ${cmd.direction}`;
        case "step": {
          const line = window.innerHeight * 0.35;
          const tops = sections.map((s) => document.getElementById(s.id)?.getBoundingClientRect().top ?? 0);
          let currentIdx = 0;
          tops.forEach((t, i) => {
            if (t <= line) currentIdx = i;
          });
          const nextIdx = Math.max(0, Math.min(sections.length - 1, currentIdx + (cmd.direction === "next" ? 1 : -1)));
          ui.scrollToSection(sections[nextIdx].id);
          return `Going to ${sections[nextIdx].label}`;
        }
        case "filter":
          ui.setProjectFilter(cmd.tag);
          ui.scrollToSection("positions");
          return cmd.tag === "All" ? "Showing all projects" : `Showing ${cmd.tag} projects`;
        case "open":
          if (cmd.target === "email") window.location.href = links.email;
          // Voice results arrive outside a click, so a popup blocker may refuse
          // the new tab — fall back to navigating in place.
          else {
            // ("noopener" would make window.open always return null, so clear opener by hand.)
            const tab = window.open(links[cmd.target], "_blank");
            if (tab) tab.opener = null;
            else window.location.href = links[cmd.target];
          }
          return `Opening ${cmd.target === "github" ? "GitHub" : cmd.target === "linkedin" ? "LinkedIn" : "email"}`;
        case "book":
          ui.openBooking();
          return "Opening David's calendar";
        case "cv":
          downloadCv();
          return "Downloading David's CV";
        case "assistant":
          ui.setPaletteOpen(false);
          ui.openAssistant(cmd.question);
          return cmd.question ? "Looking that up…" : "Opening questions";
        case "close":
          ui.closeAssistant();
          ui.setPaletteOpen(false);
          return "Closed";
        case "palette":
          ui.setPaletteOpen(true);
          return "Opening quick actions";
        case "help":
          onHelp?.();
          return "Here's what you can say";
        case "unknown":
          return null;
      }
    },
    [ui, onHelp],
  );
}
