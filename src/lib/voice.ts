// Reads "Ask about David" answers aloud.
//
// Primary voice: Kokoro, an open-source neural text-to-speech model that runs
// in the visitor's browser on WebGPU (src/workers/tts.worker.ts) — natural
// sounding, free, no API key. It downloads once (~326 MB, then cached), so it's
// only used on desktop browsers with WebGPU. Until it's ready — and everywhere
// else — we use the operating system's built-in voice, picking a male one.
import type { WorkerRequest, WorkerResponse } from "../workers/tts.worker";

// ───────────────────────── status (for the UI) ─────────────────────────

export type VoiceStatus = { engine: "natural" | "system"; loading: boolean; progress: number };

let status: VoiceStatus = { engine: "system", loading: false, progress: 0 };
const listeners = new Set<(s: VoiceStatus) => void>();

function setStatus(next: Partial<VoiceStatus>) {
  status = { ...status, ...next };
  listeners.forEach((l) => l(status));
}

export function getVoiceStatus(): VoiceStatus {
  return status;
}

export function subscribeVoiceStatus(listener: (s: VoiceStatus) => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// ───────────────────────── Kokoro (natural voice) ─────────────────────────

type NavigatorWithHints = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

/**
 * The natural voice needs WebGPU and a ~326 MB one-time download, so it's for
 * desktop browsers only: skip phones/tablets, data-saver connections and
 * low-memory devices.
 */
function canUseNaturalVoice(): boolean {
  if (typeof window === "undefined" || typeof Worker === "undefined") return false;
  const nav = navigator as NavigatorWithHints & { gpu?: unknown };
  if (!nav.gpu) return false;
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return false;
  if (window.matchMedia("(pointer: coarse)").matches) return false; // touch-first devices
  return true;
}

let worker: Worker | null = null;
let naturalReady = false;
let naturalFailed = false;

let audioCtx: AudioContext | null = null;
let playhead = 0; // when the next chunk should start, in AudioContext time
let activeSources: AudioBufferSourceNode[] = [];
let currentId = 0;
const pendingText = new Map<number, string>();

function getAudioContext(): AudioContext {
  audioCtx ??= new AudioContext();
  return audioCtx;
}

function ensureWorker(): Worker | null {
  if (worker || naturalFailed || !canUseNaturalVoice()) return worker;
  worker = new Worker(new URL("../workers/tts.worker.ts", import.meta.url), { type: "module" });
  worker.onmessage = (e: MessageEvent<WorkerResponse>) => {
    const msg = e.data;
    switch (msg.type) {
      case "progress":
        setStatus({ loading: true, progress: Math.round(msg.progress) });
        break;
      case "ready":
        naturalReady = true;
        setStatus({ engine: "natural", loading: false, progress: 100 });
        break;
      case "error":
        console.warn("Natural voice unavailable, using the system voice:", msg.message);
        naturalFailed = true;
        naturalReady = false;
        setStatus({ engine: "system", loading: false });
        worker?.terminate();
        worker = null;
        // Don't leave the current answer unspoken.
        if (pendingText.has(currentId)) speakWithSystemVoice(pendingText.get(currentId)!);
        pendingText.clear();
        break;
      case "chunk":
        if (msg.id === currentId) playChunk(msg.audio, msg.sampleRate);
        break;
      case "done":
        pendingText.delete(msg.id);
        break;
    }
  };
  worker.onerror = () => {
    naturalFailed = true;
    setStatus({ engine: "system", loading: false });
    worker?.terminate();
    worker = null;
  };
  setStatus({ loading: true, progress: 0 });
  worker.postMessage({ type: "load" } satisfies WorkerRequest);
  return worker;
}

function playChunk(samples: Float32Array, sampleRate: number) {
  const ctx = getAudioContext();
  const buffer = ctx.createBuffer(1, samples.length, sampleRate);
  buffer.copyToChannel(samples as Float32Array<ArrayBuffer>, 0);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.connect(ctx.destination);
  const startAt = Math.max(ctx.currentTime + 0.05, playhead);
  source.start(startAt);
  playhead = startAt + buffer.duration;
  activeSources.push(source);
  source.onended = () => {
    activeSources = activeSources.filter((s) => s !== source);
  };
}

// ───────────────────────── system voice (fallback) ─────────────────────────

const PREFERRED_MALE_VOICES = [
  "Microsoft Andrew Online (Natural)",
  "Microsoft Guy Online (Natural)",
  "Microsoft Brian Online (Natural)",
  "Microsoft Christopher Online (Natural)",
  "Microsoft Eric Online (Natural)",
  "Microsoft Ryan Online (Natural)",
  "Microsoft Thomas Online (Natural)",
  "Google UK English Male",
  "Daniel",
  "Alex",
  "Aaron",
  "Arthur",
  "Evan",
  "Nathan",
  "Tom",
  "Oliver",
  "Gordon",
  "Lee",
  "Rishi",
  "Aman",
  "Reed",
  "Rocko",
  "Eddy",
  "Fred",
  "Ralph",
  "Microsoft David",
  "Microsoft Mark",
  "Microsoft George",
  "Microsoft James",
  "Microsoft Richard",
];
const MALE_HINT = /\b(male|man|guy|david|mark|james|george|daniel|alex|thomas|andrew|brian|christopher|eric|ryan)\b/i;
const FEMALE_HINT =
  /\b(female|woman|samantha|karen|moira|tessa|kathy|victoria|zira|hazel|susan|aria|jenny|sonia|libby|natasha|fiona|serena|tara|flo|sandy|shelley|grandma)\b/i;

let systemVoice: SpeechSynthesisVoice | null | undefined;

function pickSystemVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith("en"));
  if (!voices.length) return null;
  for (const name of PREFERRED_MALE_VOICES) {
    const match = voices.find((v) => v.name === name || v.name.split(" (")[0] === name || v.name.startsWith(`${name} `));
    if (match) return match;
  }
  return voices.find((v) => MALE_HINT.test(v.name) && !FEMALE_HINT.test(v.name)) ?? null;
}

function speakWithSystemVoice(text: string) {
  if (!("speechSynthesis" in window)) return;
  if (systemVoice === undefined) systemVoice = pickSystemVoice();
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  if (systemVoice) {
    u.voice = systemVoice;
    u.lang = systemVoice.lang;
    u.pitch = 0.95;
  } else {
    u.pitch = 0.75; // no male voice installed: deepen the default one
  }
  window.speechSynthesis.speak(u);
}

// ───────────────────────── public API ─────────────────────────

let primed = false;

/** Call once on mount: loads system voices and unlocks audio on first interaction. */
export function primeVoices() {
  if (primed || typeof window === "undefined") return;
  primed = true;
  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener("voiceschanged", () => {
      systemVoice = undefined;
    });
  }
  // Browsers only allow audio after a user gesture; resume the context on the first one.
  const unlock = () => {
    void getAudioContext().resume();
    window.removeEventListener("pointerdown", unlock);
    window.removeEventListener("keydown", unlock);
  };
  window.addEventListener("pointerdown", unlock);
  window.addEventListener("keydown", unlock);
}

/** Start downloading the natural voice in the background (e.g. when the panel opens). */
export function preloadNaturalVoice() {
  ensureWorker();
}

export function stopSpeaking() {
  if (worker && pendingText.has(currentId)) worker.postMessage({ type: "cancel", id: currentId } satisfies WorkerRequest);
  currentId++;
  pendingText.clear();
  for (const s of activeSources) {
    try {
      s.stop();
    } catch {
      /* already stopped */
    }
  }
  activeSources = [];
  playhead = 0;
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}

export function speakText(text: string) {
  if (typeof window === "undefined" || !text.trim()) return;
  stopSpeaking();
  const id = currentId;

  const w = ensureWorker();
  if (w && naturalReady) {
    void getAudioContext().resume();
    pendingText.set(id, text);
    w.postMessage({ type: "speak", id, text } satisfies WorkerRequest);
  } else {
    // Natural voice still downloading (or unsupported): use the system voice for now.
    speakWithSystemVoice(text);
  }
}
