import { useCallback, useEffect, useRef, useState } from "react";

// Minimal typings for the Web Speech API (Chrome/Edge/Safari ship it, often
// prefixed; Firefox doesn't). Declared locally so we don't depend on lib.dom.
type RecognitionAlternative = { transcript: string; confidence: number };
type RecognitionResult = { isFinal: boolean; length: number; [i: number]: RecognitionAlternative };
type RecognitionEvent = { resultIndex: number; results: { length: number; [i: number]: RecognitionResult } };
type RecognitionErrorEvent = { error: string };

interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: RecognitionEvent) => void) | null;
  onerror: ((e: RecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
type RecognitionCtor = new () => Recognition;

function getRecognitionCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

const ERROR_MESSAGES: Record<string, string> = {
  "not-allowed": "Microphone access was blocked. Allow it in your browser's site settings.",
  "service-not-allowed": "Speech recognition isn't allowed on this page.",
  "no-speech": "Didn't catch anything — try again.",
  "audio-capture": "No microphone was found.",
  network: "Speech recognition needs a network connection.",
};

/**
 * Push-to-talk speech recognition: `listen(onFinal)` captures one utterance,
 * shows interim text while you speak, and calls `onFinal` with the transcript.
 */
export function useSpeechRecognition(lang = "en-US") {
  const [supported] = useState(() => getRecognitionCtor() !== null);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [error, setError] = useState<string | null>(null);
  const recRef = useRef<Recognition | null>(null);

  const stop = useCallback(() => recRef.current?.stop(), []);

  const listen = useCallback(
    (onFinal: (transcript: string) => void) => {
      const Ctor = getRecognitionCtor();
      if (!Ctor) {
        setError("Voice input isn't supported in this browser. Try Chrome, Edge or Safari.");
        return;
      }
      recRef.current?.abort();

      const rec = new Ctor();
      rec.lang = lang;
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 1;

      let finalText = "";
      rec.onresult = (e) => {
        let live = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const result = e.results[i];
          if (result.isFinal) finalText += result[0].transcript;
          else live += result[0].transcript;
        }
        setInterim((finalText + live).trim());
      };
      rec.onerror = (e) => {
        if (e.error !== "aborted") setError(ERROR_MESSAGES[e.error] ?? `Voice error: ${e.error}`);
      };
      rec.onend = () => {
        setListening(false);
        recRef.current = null;
        const text = finalText.trim();
        if (text) onFinal(text);
      };

      recRef.current = rec;
      setError(null);
      setInterim("");
      setListening(true);
      try {
        rec.start();
      } catch {
        setListening(false);
      }
    },
    [lang],
  );

  useEffect(() => () => recRef.current?.abort(), []);

  return { supported, listening, interim, error, listen, stop, clearError: () => setError(null) };
}
