import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { ArrowUp, MessageCircleQuestion, Mic, RotateCcw, Square, Volume2, VolumeX, X } from "lucide-react";
import { useUI } from "../context/UIContext";
import { useSpeechRecognition } from "../hooks/useSpeechRecognition";
import { answerQuestion, getTopic, suggestedTopicIds, topics, type Topic } from "../lib/answers";
import { Markdown } from "../lib/markdown";
import { stripMarkdown } from "../lib/stripMarkdown";
import {
  getVoiceStatus,
  preloadNaturalVoice,
  primeVoices,
  speakText,
  stopSpeaking,
  subscribeVoiceStatus,
} from "../lib/voice";

type Message = { role: "user" | "assistant"; content: string; related?: string[] };

const STORAGE_KEY = "dm-ask-chat";
// Older versions remembered "muted" across visits; clear that so sound is on.
const LEGACY_MUTE_KEY = "dm-ask-muted";
const suggested = suggestedTopicIds.map((id) => getTopic(id)).filter((t): t is Topic => !!t);

function loadHistory(): Message[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Message[]) : [];
  } catch {
    return [];
  }
}

function speak(text: string) {
  speakText(stripMarkdown(text));
}

/**
 * "Ask about David": answers questions instantly from a curated question bank
 * built from his résumé (src/lib/answers.ts). No server or API involved.
 */
export default function Assistant() {
  const { assistantOpen, openAssistant, closeAssistant, pendingQuestion, clearPendingQuestion } = useUI();
  const [messages, setMessages] = useState<Message[]>(loadHistory);
  const [input, setInput] = useState("");
  // The reply being "typed"; delivered after a short beat by the effect below.
  const [pendingReply, setPendingReply] = useState<{ text: string; related: string[] } | null>(null);
  const thinking = pendingReply !== null;
  // Answers are read aloud automatically. Mute only lasts for the current visit.
  const [speakReplies, setSpeakReplies] = useState(true);
  const speakRef = useRef(speakReplies);
  useEffect(() => {
    speakRef.current = speakReplies;
  }, [speakReplies]);
  const [browseAll, setBrowseAll] = useState(false);
  const handledRef = useRef<object | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const speech = useSpeechRecognition();
  const canSpeak = typeof window !== "undefined" && ("speechSynthesis" in window || "AudioContext" in window);
  const voice = useSyncExternalStore(subscribeVoiceStatus, getVoiceStatus, getVoiceStatus);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  useEffect(() => {
    if (assistantOpen) inputRef.current?.focus();
  }, [assistantOpen]);

  useEffect(() => {
    primeVoices();
    try {
      localStorage.removeItem(LEGACY_MUTE_KEY);
    } catch {
      /* storage unavailable */
    }
  }, []);

  // Opening the panel (with sound on) starts downloading the natural voice in
  // the background, so it's usually ready by the first or second answer.
  useEffect(() => {
    if (assistantOpen && speakReplies) preloadNaturalVoice();
  }, [assistantOpen, speakReplies]);

  useEffect(() => {
    if (!pendingReply) return;
    // A short beat so the answer reads as a reply rather than a flash.
    const timer = window.setTimeout(() => {
      setMessages((prev) => [...prev, { role: "assistant", content: pendingReply.text, related: pendingReply.related }]);
      setPendingReply(null);
      if (speakRef.current) speak(pendingReply.text);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [pendingReply]);

  // Stop talking when the panel closes.
  useEffect(() => {
    if (!assistantOpen) stopSpeaking();
  }, [assistantOpen]);

  const send = useCallback(
    (question: string) => {
      const q = question.trim();
      if (!q || thinking) return;
      setMessages((prev) => [...prev, { role: "user", content: q }]);
      setInput("");
      setBrowseAll(false);
      const answer = answerQuestion(q);
      setPendingReply({ text: answer.text, related: answer.related.map((t) => t.id) });
    },
    [thinking],
  );

  // Questions queued from voice navigation, the hero card or the command palette.
  useEffect(() => {
    // The ref guards against handling the same question twice (StrictMode
    // re-runs effects before state updates land).
    if (assistantOpen && pendingQuestion && !thinking && handledRef.current !== pendingQuestion) {
      handledRef.current = pendingQuestion;
      clearPendingQuestion();
      // oxlint-disable-next-line react/set-state-in-effect
      send(pendingQuestion.text);
    }
  }, [assistantOpen, pendingQuestion, thinking, clearPendingQuestion, send]);

  useEffect(() => {
    if (!assistantOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAssistant();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [assistantOpen, closeAssistant]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  const dictate = () => {
    if (speech.listening) return speech.stop();
    speech.listen((t) => send(t));
  };

  const reset = () => {
    stopSpeaking();
    setPendingReply(null);
    setMessages([]);
    setBrowseAll(false);
  };

  if (!assistantOpen) {
    return (
      <button
        onClick={() => openAssistant()}
        className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-green/40 bg-panel/90 py-3 pl-4 pr-5 font-mono text-sm text-text shadow-[0_8px_30px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-200 hover:border-green hover:shadow-[0_0_30px_rgba(62,207,142,0.25)] active:scale-95"
        aria-label="Ask a question about David"
      >
        <MessageCircleQuestion size={16} className="text-green transition-transform group-hover:-rotate-6" />
        Ask about David
      </button>
    );
  }

  const chip = (t: Topic) => (
    <button
      key={t.id}
      onClick={() => send(t.question)}
      disabled={thinking}
      className="rounded-full border border-line/80 bg-white/[0.02] px-3 py-1.5 text-left text-xs text-text/85 transition-colors hover:border-green/50 hover:bg-green/5 hover:text-green disabled:opacity-50"
    >
      {t.question}
    </button>
  );

  const liveDraft = speech.listening ? speech.interim : "";

  return (
    <section
      role="dialog"
      aria-label="Ask about David"
      className="fixed inset-0 z-50 flex flex-col bg-ink sm:inset-auto sm:bottom-5 sm:right-5 sm:h-[min(640px,calc(100vh-2.5rem))] sm:w-[400px] sm:rounded-xl sm:border sm:border-line sm:bg-panel/95 sm:shadow-[0_20px_60px_rgba(0,0,0,0.55)] sm:backdrop-blur-xl animate-rise"
    >
      <header className="flex items-center justify-between border-b border-line/70 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-green/15 text-green">
            <MessageCircleQuestion size={16} />
          </span>
          <div>
            <h2 className="font-display text-sm font-semibold text-text">Ask about David</h2>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
              {speakReplies && voice.loading
                ? `Loading natural voice… ${voice.progress}%`
                : "Instant answers from his résumé"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-muted">
          {canSpeak && (
            <button
              onClick={() => {
                const next = !speakReplies;
                if (!next) stopSpeaking();
                setSpeakReplies(next);
              }}
              aria-pressed={speakReplies}
              aria-label={speakReplies ? "Mute spoken answers" : "Unmute spoken answers"}
              title={speakReplies ? "Answers are read aloud — click to mute" : "Muted — click to read answers aloud"}
              className={`rounded p-2 hover:bg-white/5 hover:text-text ${speakReplies ? "text-green" : ""}`}
            >
              {speakReplies ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>
          )}
          {messages.length > 0 && (
            <button onClick={reset} aria-label="Start over" title="Start over" className="rounded p-2 hover:bg-white/5 hover:text-text">
              <RotateCcw size={15} />
            </button>
          )}
          <button onClick={closeAssistant} aria-label="Close" className="rounded p-2 hover:bg-white/5 hover:text-text">
            <X size={17} />
          </button>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4" aria-live="polite">
        {messages.length === 0 ? (
          <div className="flex min-h-full flex-col justify-end gap-4">
            <div className="text-sm leading-relaxed text-muted">
              <p className="text-text">Hi! Ask me anything about David's work.</p>
              <p className="mt-1">
                Experience, stack, projects, availability — type a question, tap the mic, or pick one below.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">{(browseAll ? topics : suggested).map(chip)}</div>
            {!browseAll && (
              <button
                onClick={() => setBrowseAll(true)}
                className="w-fit font-mono text-[11px] uppercase tracking-wider text-muted hover:text-green"
              >
                Browse all {topics.length} topics →
              </button>
            )}
          </div>
        ) : (
          <ol className="flex flex-col gap-4">
            {messages.map((m, i) => (
              <li key={i} className={m.role === "user" ? "flex justify-end" : "flex flex-col gap-2.5"}>
                {m.role === "user" ? (
                  <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-green/15 px-3.5 py-2 text-sm text-text">{m.content}</div>
                ) : (
                  <>
                    <div className="max-w-[95%] text-sm leading-relaxed text-text/90">
                      <Markdown text={m.content} />
                    </div>
                    {i === messages.length - 1 && !thinking && m.related && m.related.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {m.related.map((id) => getTopic(id)).filter((t): t is Topic => !!t).map(chip)}
                      </div>
                    )}
                  </>
                )}
              </li>
            ))}
            {thinking && (
              <li className="flex">
                <span className="inline-flex gap-1 py-2" aria-label="Looking that up">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${d * 150}ms` }} />
                  ))}
                </span>
              </li>
            )}
          </ol>
        )}
      </div>

      {speech.error && <p className="px-4 pb-1 text-xs text-amber">{speech.error}</p>}

      <form onSubmit={onSubmit} className="border-t border-line/70 p-3">
        <div className="flex items-end gap-2 rounded-xl border border-line bg-ink/60 p-1.5 focus-within:border-green/60">
          <textarea
            ref={inputRef}
            rows={1}
            value={liveDraft || input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            placeholder={speech.listening ? "Listening…" : "Ask a question…"}
            aria-label="Your question"
            maxLength={500}
            readOnly={speech.listening}
            className="max-h-32 min-h-[2.25rem] flex-1 resize-none bg-transparent px-2 py-1.5 text-sm text-text placeholder:text-muted/70 focus:outline-none"
          />
          {speech.supported && (
            <button
              type="button"
              onClick={dictate}
              aria-label={speech.listening ? "Stop dictation" : "Ask with your voice"}
              aria-pressed={speech.listening}
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-colors ${
                speech.listening ? "bg-green text-ink" : "text-muted hover:bg-white/5 hover:text-text"
              }`}
            >
              {speech.listening ? <Square size={13} fill="currentColor" /> : <Mic size={17} />}
            </button>
          )}
          <button
            type="submit"
            disabled={!input.trim() || thinking}
            aria-label="Send"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-green text-ink transition-opacity disabled:opacity-30"
          >
            <ArrowUp size={17} />
          </button>
        </div>
      </form>
    </section>
  );
}
