// Picks a masculine English voice for reading answers aloud. Browsers expose
// the operating system's voices, which differ per platform, so we rank known
// male voices (best-sounding first) and fall back to a lowered pitch.

const PREFERRED_MALE_VOICES = [
  // Edge / Windows neural voices — the most natural sounding
  "Microsoft Andrew Online (Natural)",
  "Microsoft Guy Online (Natural)",
  "Microsoft Brian Online (Natural)",
  "Microsoft Christopher Online (Natural)",
  "Microsoft Eric Online (Natural)",
  "Microsoft Ryan Online (Natural)",
  "Microsoft Thomas Online (Natural)",
  // Chrome's built-in network voice
  "Google UK English Male",
  // macOS / iOS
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
  // Windows desktop voices
  "Microsoft David",
  "Microsoft Mark",
  "Microsoft George",
  "Microsoft James",
  "Microsoft Richard",
];

// Generic hints for voices not in the list above (e.g. "Google … Male").
const MALE_HINT = /\b(male|man|guy|david|mark|james|george|daniel|alex|thomas|andrew|brian|christopher|eric|ryan)\b/i;
const FEMALE_HINT = /\b(female|woman|samantha|karen|moira|tessa|kathy|victoria|zira|hazel|susan|aria|jenny|sonia|libby|natasha|fiona|serena|tara|flo|sandy|shelley|grandma)\b/i;

let cached: SpeechSynthesisVoice | null | undefined;

function pickVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith("en"));
  if (!voices.length) return null;

  // Exact names first. macOS lists variants like "Reed (English (UK))",
  // so match on the name before any parenthesis.
  for (const name of PREFERRED_MALE_VOICES) {
    const match = voices.find((v) => v.name === name || v.name.split(" (")[0] === name || v.name.startsWith(`${name} `));
    if (match) return match;
  }
  return voices.find((v) => MALE_HINT.test(v.name) && !FEMALE_HINT.test(v.name)) ?? null;
}

/** Call once early: voice lists load asynchronously in Chrome and Safari. */
export function primeVoices() {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.getVoices();
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    cached = undefined;
  });
}

export function speakText(text: string) {
  if (!("speechSynthesis" in window)) return;
  if (cached === undefined) cached = pickVoice();

  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  if (cached) {
    u.voice = cached;
    u.lang = cached.lang;
    u.pitch = 0.95;
  } else {
    u.pitch = 0.75; // no male voice installed: deepen the default one
  }
  u.rate = 1;
  window.speechSynthesis.speak(u);
}
