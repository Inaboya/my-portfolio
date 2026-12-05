# David Momoh — Portfolio

A single-page portfolio built with React, TypeScript, Vite, and Tailwind CSS v4,
generated from David Momoh's resume. The design is themed around a trading
terminal / market ticker — a nod to his fintech work at NASD — with a live
scrolling stats tape, a "trade log" timeline for experience, and a "watchlist"
grid for skills.

## Features
- **Ask about David** — a chat-style panel that answers visitors' questions
  instantly from a curated question bank built from the résumé
  (`src/lib/answers.ts`). Runs fully in the browser — no API or cost. Supports
  voice input, follow-up suggestions, and reads answers aloud automatically.
- **Natural voice** — answers are spoken by [Kokoro](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX)
  (open-source neural TTS, "Michael" voice) running in the browser on WebGPU
  in a Web Worker (`src/workers/tts.worker.ts`). Desktop browsers with WebGPU
  download the model once (~326 MB, cached); phones, data-saver connections
  and other browsers use the system's male voice (`src/lib/voice.ts`).
- **Voice navigation** — press **M** (or tap the mic) and say things like
  "go to projects", "show fintech projects", "scroll down", "open GitHub", or
  ask a question ("is David open to remote work?"). Uses the browser's Web
  Speech API (Chrome, Edge, Safari).
- **Command palette** — ⌘K / Ctrl+K to jump anywhere, filter projects, or ask a question.
- Active-section nav, mobile menu, scroll progress, project filters, scroll
  reveal animations, reduced-motion support, SEO/Open Graph + JSON-LD.

## Stack
- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 (via `@tailwindcss/postcss`)

## Getting started

```bash
npm install
npm run dev      # start local dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Structure

```
src/
  data.ts              # all resume content (edit this to update the site)
  lib/answers.ts       # "Ask about David" question bank + matcher
  lib/voiceCommands.ts # spoken phrase → navigation command
  hooks/               # speech recognition, active section, command runner
  context/UIContext.tsx
  index.css            # Tailwind import + design tokens (@theme) + fonts
  App.tsx              # page composition
  components/
    Nav.tsx
    Ticker.tsx         # scrolling stats tape (signature element)
    Hero.tsx
    Experience.tsx      # "trade log" timeline
    Skills.tsx          # "watchlist" skill groups
    Projects.tsx        # "positions" grid
    Profile.tsx         # certifications, publications, education
    Footer.tsx
    Assistant.tsx       # "Ask about David" panel
    VoiceControl.tsx    # push-to-talk voice navigation
    CommandPalette.tsx  # ⌘K quick actions
```

## Editing content

Everything text-based — roles, bullets, projects, skills, certifications —
lives in `src/data.ts`. Update that file and the whole site updates; no need
to touch components for content changes. The "Ask about David" answers are
written by hand in `src/lib/answers.ts` — update those too when the résumé
changes.

## SEO

- `npm run build` **pre-renders** the whole page to static HTML
  (`src/entry-server.tsx` + `scripts/prerender.mjs`), so search engines and
  link previews see the full content without running JavaScript.
- `index.html` holds the title, description, canonical URL, Open Graph/Twitter
  tags and JSON-LD structured data (`ProfilePage` + `Person`).
- `public/robots.txt` and a build-generated `sitemap.xml` point crawlers at
  `https://david-momoh.vercel.app/`. If the domain changes, update it in
  `index.html`, `public/robots.txt` and `scripts/prerender.mjs`.

## Deploying

The site is fully static. `npm run build` outputs `dist/`, which deploys to
Vercel, Netlify, GitHub Pages or any static host (build command
`npm run build`, output directory `dist`).
