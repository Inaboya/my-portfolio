import { useCallback, useEffect, useRef, useState } from "react";
import { HelpCircle, Mic, Square, X } from "lucide-react";
import { useSpeechRecognition } from "../hooks/useSpeechRecognition";
import { useCommandRunner } from "../hooks/useCommandRunner";
import { parseVoiceCommand, voiceHelp } from "../lib/voiceCommands";
import { useUI } from "../context/UIContext";

type Feedback = { heard: string; result: string | null } | null;

function isTypingTarget(el: EventTarget | null): boolean {
  return el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
}

/** Floating push-to-talk button for hands-free navigation. Shortcut: M. */
export default function VoiceControl() {
  const { supported, listening, interim, error, listen, stop, clearError } = useSpeechRecognition();
  const [helpOpen, setHelpOpen] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const feedbackTimer = useRef<number | undefined>(undefined);
  const { assistantOpen } = useUI();
  const openHelp = useCallback(() => setHelpOpen(true), []);

  const run = useCommandRunner({ onHelp: openHelp, spoken: true });

  const showFeedback = useCallback((fb: Feedback) => {
    setFeedback(fb);
    window.clearTimeout(feedbackTimer.current);
    feedbackTimer.current = window.setTimeout(() => setFeedback(null), 3500);
  }, []);

  const toggle = useCallback(() => {
    if (listening) {
      stop();
      return;
    }
    clearError();
    setFeedback(null);
    listen((transcript) => {
      const result = run(parseVoiceCommand(transcript));
      showFeedback({ heard: transcript, result });
    });
  }, [listening, stop, clearError, listen, run, showFeedback]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "m" || e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e.target)) return;
      e.preventDefault();
      toggle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  useEffect(() => () => window.clearTimeout(feedbackTimer.current), []);

  if (!supported) return null;

  // Sits bottom-left; the assistant launcher owns bottom-right. Hidden on
  // small screens while the assistant panel is open (it's full-screen there).
  return (
    <div
      className={`fixed bottom-5 left-5 z-40 flex flex-col items-start gap-3 ${assistantOpen ? "max-sm:hidden" : ""}`}
    >
      {helpOpen && (
        <div
          role="dialog"
          aria-label="Voice commands"
          className="w-[min(22rem,calc(100vw-2.5rem))] rounded-lg border border-line bg-panel/95 p-4 shadow-2xl backdrop-blur-md animate-rise"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber">Voice commands</span>
            <button
              onClick={() => setHelpOpen(false)}
              className="rounded p-1 text-muted hover:bg-white/5 hover:text-text"
              aria-label="Close voice help"
            >
              <X size={14} />
            </button>
          </div>
          <ul className="flex flex-col gap-2.5">
            {voiceHelp.map((h) => (
              <li key={h.phrase} className="text-sm">
                <span className="font-mono text-green">“{h.phrase}”</span>
                <p className="text-xs text-muted">{h.does}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 border-t border-line/60 pt-3 font-mono text-[11px] text-muted">
            Tip: press <kbd className="rounded border border-line px-1 text-text">M</kbd> anywhere to talk.
          </p>
        </div>
      )}

      {(listening || feedback || error) && (
        <div
          aria-live="polite"
          className="max-w-[min(22rem,calc(100vw-2.5rem))] rounded-lg border border-line bg-panel/95 px-4 py-3 text-sm shadow-2xl backdrop-blur-md animate-rise"
        >
          {listening ? (
            <div className="flex items-center gap-3">
              <span className="flex h-4 items-end gap-0.5" aria-hidden>
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="w-1 rounded-full bg-green animate-eq" style={{ animationDelay: `${i * 120}ms` }} />
                ))}
              </span>
              <span className={interim ? "text-text" : "text-muted"}>{interim || "Listening… try “go to projects”"}</span>
            </div>
          ) : error ? (
            <span className="text-amber">{error}</span>
          ) : feedback ? (
            <div>
              <p className="font-mono text-xs text-muted">Heard “{feedback.heard}”</p>
              <p className={feedback.result ? "mt-0.5 text-green" : "mt-0.5 text-amber"}>
                {feedback.result ?? "Not sure what to do with that — say “help” for commands."}
              </p>
            </div>
          ) : null}
        </div>
      )}

      <div className="flex items-center gap-2">
        <button
          onClick={toggle}
          aria-pressed={listening}
          aria-label={listening ? "Stop listening" : "Voice navigation (press M)"}
          title={listening ? "Stop listening" : "Voice navigation (M)"}
          className={`relative grid h-12 w-12 place-items-center rounded-full border shadow-lg transition-all duration-200 active:scale-95 ${
            listening
              ? "border-green bg-green text-ink shadow-[0_0_30px_rgba(62,207,142,0.45)]"
              : "border-line bg-panel/90 text-text backdrop-blur-md hover:border-green/60 hover:text-green"
          }`}
        >
          {listening && <span className="absolute inset-0 rounded-full bg-green/40 animate-ping" aria-hidden />}
          {listening ? <Square size={16} className="relative" fill="currentColor" /> : <Mic size={20} />}
        </button>
        <button
          onClick={() => setHelpOpen((o) => !o)}
          aria-label="Show voice commands"
          aria-expanded={helpOpen}
          className="grid h-8 w-8 place-items-center rounded-full border border-line bg-panel/90 text-muted backdrop-blur-md transition-colors hover:text-text"
        >
          <HelpCircle size={15} />
        </button>
      </div>
    </div>
  );
}
