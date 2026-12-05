/// <reference lib="webworker" />
// Kokoro text-to-speech, running off the main thread so the page stays smooth.
//
// Runs on WebGPU at full precision: measured ~4x faster than real time with
// the best audio quality. (8-bit and WebAssembly builds were 3x+ slower than
// real time; fp16 audibly degraded the output.) The model (~326 MB) downloads
// from Hugging Face on first use and is cached by the browser afterwards.
import { KokoroTTS } from "kokoro-js";

const MODEL_ID = "onnx-community/Kokoro-82M-v1.0-ONNX";
const VOICE = "am_michael"; // warm American male voice

export type WorkerRequest =
  | { type: "load" }
  | { type: "speak"; id: number; text: string }
  | { type: "cancel"; id: number };
export type WorkerResponse =
  | { type: "progress"; progress: number }
  | { type: "ready" }
  | { type: "error"; message: string }
  | { type: "chunk"; id: number; audio: Float32Array; sampleRate: number }
  | { type: "done"; id: number };

const post = (msg: WorkerResponse, transfer: Transferable[] = []) =>
  (self as unknown as DedicatedWorkerGlobalScope).postMessage(msg, transfer);

let ttsPromise: Promise<KokoroTTS> | null = null;
const cancelled = new Set<number>();

/** Splits into sentences, merging very short fragments so each chunk sounds natural. */
function splitSentences(text: string): string[] {
  const parts = text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"“(])/)
    .map((p) => p.trim())
    .filter(Boolean);
  const out: string[] = [];
  for (const p of parts) {
    if (out.length && out[out.length - 1].length < 25) out[out.length - 1] += ` ${p}`;
    else out.push(p);
  }
  return out;
}

async function assertWebGPU() {
  const gpu = (navigator as Navigator & { gpu?: { requestAdapter(): Promise<unknown> } }).gpu;
  if (!gpu || !(await gpu.requestAdapter())) throw new Error("WebGPU is not available");
}

function load(): Promise<KokoroTTS> {
  ttsPromise ??= assertWebGPU().then(() => KokoroTTS.from_pretrained(MODEL_ID, {
    dtype: "fp32",
    device: "webgpu",
    progress_callback: (p) => {
      if (p.status === "progress" && typeof p.progress === "number" && /onnx/.test(p.file ?? "")) {
        post({ type: "progress", progress: p.progress });
      }
    },
  })).then(
    (tts) => {
      post({ type: "ready" });
      return tts;
    },
    (err: unknown) => {
      ttsPromise = null;
      post({ type: "error", message: err instanceof Error ? err.message : String(err) });
      throw err;
    },
  );
  return ttsPromise;
}

self.onmessage = async (e: MessageEvent<WorkerRequest>) => {
  const msg = e.data;
  if (msg.type === "load") {
    void load().catch(() => {});
    return;
  }
  if (msg.type === "cancel") {
    cancelled.add(msg.id);
    return;
  }
  if (msg.type === "speak") {
    try {
      const tts = await load();
      // Sentence by sentence, so playback starts before the whole answer is
      // synthesized. (kokoro-js's own stream() stalls after the first sentence
      // when given plain text, so we split and generate each one ourselves.)
      for (const sentence of splitSentences(msg.text)) {
        if (cancelled.has(msg.id)) break;
        const audio = await tts.generate(sentence, { voice: VOICE });
        const samples = new Float32Array(audio.audio); // copy before transferring
        post({ type: "chunk", id: msg.id, audio: samples, sampleRate: audio.sampling_rate }, [samples.buffer]);
      }
    } catch (err) {
      post({ type: "error", message: err instanceof Error ? err.message : String(err) });
    } finally {
      cancelled.delete(msg.id);
      post({ type: "done", id: msg.id });
    }
  }
};
