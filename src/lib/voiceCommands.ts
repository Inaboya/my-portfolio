import { projects, sections, type SectionId } from "../data";

export type VoiceCommand =
  | { type: "section"; id: SectionId }
  | { type: "scroll"; direction: "up" | "down" }
  | { type: "step"; direction: "next" | "previous" }
  | { type: "filter"; tag: string }
  | { type: "open"; target: "github" | "linkedin" | "email" }
  | { type: "cv" }
  | { type: "book" }
  | { type: "assistant"; question?: string }
  | { type: "close" }
  | { type: "palette" }
  | { type: "help" }
  | { type: "unknown"; text: string };

const projectTags = Array.from(new Set(projects.map((p) => p.tag)));

const QUESTION_START =
  /^(what|what's|whats|who|who's|how|why|when|where|which|does|do|did|is|are|has|have|can|could|would|will|tell me|explain|describe)\b/;

/** Turns a spoken phrase into a command. Order matters: specific before general. */
export function parseVoiceCommand(raw: string): VoiceCommand {
  const text = raw
    .toLowerCase()
    .replace(/[.,!?]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!text) return { type: "unknown", text: raw };

  // "ask <question>" / "ask david's assistant <question>" → assistant with a question
  // Matched against the raw phrase (case-insensitive) to keep the speaker's casing.
  const ask = raw
    .trim()
    .match(/^(?:hey |ok |okay )?(?:ask|question)(?: (?:the|david'?s?|your|an?))?(?: (?:ai|assistant|bot))?( about)?[,:]? (.+)$/i);
  if (ask) return { type: "assistant", question: ask[1] ? `Tell me about ${ask[2]}` : ask[2] };

  if (/^(help|what can i say|what can i do|commands|show commands|voice commands)$/.test(text)) return { type: "help" };

  // "book a call", "schedule a meeting with David", "can I book a call?"
  if (/\b(book|schedule|set up|arrange)\b.*\b(call|meeting|chat|interview|time|slot)\b|\b(calendar|booking)\b/.test(text)) {
    return { type: "book" };
  }

  // "download his CV", "can I get the résumé?" — checked before questions.
  if (/\b(download|get|save|grab|send|open|view|see|show)\b.*\b(cv|resume|résumé)\b|^(cv|resume|résumé)$/.test(text)) {
    return { type: "cv" };
  }

  // Anything phrased as a question goes to the assistant — checked before the
  // keyword matches so "what skills does David have?" isn't read as "go to skills".
  if (QUESTION_START.test(text)) return { type: "assistant", question: raw.trim() };

  if (/\b(close|dismiss|hide|cancel|stop listening|never ?mind)\b/.test(text)) return { type: "close" };
  if (/\b(command palette|search|quick actions)\b/.test(text)) return { type: "palette" };
  if (/\b(open|launch|start|talk to|chat with|show)\b.*\b(assistant|chat|ai|bot)\b|^(assistant|chat)$/.test(text)) {
    return { type: "assistant" };
  }

  if (/\bgithub\b/.test(text)) return { type: "open", target: "github" };
  if (/\blinked ?in\b/.test(text)) return { type: "open", target: "linkedin" };
  if (/\b(email|e-mail|mail|send (him )?a message)\b/.test(text)) return { type: "open", target: "email" };

  // "show fintech projects", "filter by agritech", "all projects"
  for (const tag of projectTags) {
    if (new RegExp(`\\b${tag.toLowerCase()}\\b`).test(text)) return { type: "filter", tag };
  }
  if (/\b(all|every) projects?\b/.test(text)) return { type: "filter", tag: "All" };

  if (/\b(next|forward)( section)?\b/.test(text)) return { type: "step", direction: "next" };
  if (/\b(previous|prev|back|last)( section)?\b/.test(text)) return { type: "step", direction: "previous" };
  if (/\b(scroll|go|page|move) ?(down|lower)\b|^down$/.test(text)) return { type: "scroll", direction: "down" };
  if (/\b(scroll|go|page|move) ?(up|higher)\b|^up$/.test(text)) return { type: "scroll", direction: "up" };

  // Section aliases — check longer aliases first so "get in touch" beats "top".
  const aliasPairs = sections
    .flatMap((s) => s.aliases.map((alias) => ({ id: s.id, alias })))
    .sort((a, b) => b.alias.length - a.alias.length);
  for (const { id, alias } of aliasPairs) {
    if (new RegExp(`\\b${alias}\\b`).test(text)) return { type: "section", id };
  }

  return { type: "unknown", text: raw };
}

export const voiceHelp: { phrase: string; does: string }[] = [
  { phrase: "Go to projects", does: "Jump to any section: experience, skills, projects, profile, contact" },
  { phrase: "Scroll down / up", does: "Scroll by most of a screen" },
  { phrase: "Next / previous section", does: "Step through the page" },
  { phrase: "Show fintech projects", does: `Filter projects (${projectTags.join(", ")}, all)` },
  { phrase: "Book a call", does: "Book a 30-minute call with David" },
  { phrase: "Download CV", does: "Download David's CV as a PDF" },
  { phrase: "Open GitHub", does: "Open GitHub, LinkedIn or email" },
  { phrase: "Is David open to remote work?", does: "Questions get instant answers from his résumé" },
  { phrase: "Ask about David / close", does: "Show or hide the questions panel" },
];
