// "Ask about David" — instant answers from a curated question bank built from
// his résumé. Runs entirely in the browser: no API, no cost, works offline.
//
// To add a topic: append an entry with a few keywords (single words or short
// phrases) and a Markdown answer. `related` ids become follow-up suggestions.
import { experience, profile } from "../data";

export type Topic = {
  id: string;
  /** The question as shown on suggestion chips. */
  question: string;
  keywords: string[];
  answer: string;
  related?: string[];
};

const years = new Date().getFullYear() - 2020;
const contact = `**${profile.email}** · [LinkedIn](https://${profile.linkedin}) · [GitHub](https://${profile.github})`;

export const topics: Topic[] = [
  {
    id: "summary",
    question: "Who is David?",
    keywords: ["who", "about", "summary", "overview", "introduce", "background", "tell me about david", "himself", "bio"],
    answer: `David is a **Senior Full-Stack Engineer** in Lagos, Nigeria with ${years}+ years of building production systems end-to-end — infrastructure, APIs and frontend — across capital markets, fintech, agritech and Web3.

He currently leads platform modernization at **NASD PLC**, Nigeria's OTC securities exchange, where he has migrated 15+ legacy trading-platform modules and ships products used by 5,000+ investors.`,
    related: ["strengths", "nasd", "availability"],
  },
  {
    id: "strengths",
    question: "What's David's strongest technical area?",
    keywords: ["strongest", "strength", "strengths", "best at", "specialty", "specialise", "specialize", "expertise", "core", "main stack", "good at", "excel"],
    answer: `His core is **TypeScript across the whole stack**: React and React Native on the front, Node.js/NestJS services behind them, running on AWS.

What sets him apart is owning systems end-to-end in **regulated, high-trust domains** — trading apps, market-data portals, dividend payments and capital-markets approval workflows at NASD — plus the platform work around them: CI/CD, shared component libraries and code-review standards adopted by 3 teams.`,
    related: ["stack", "nasd", "leadership"],
  },
  {
    id: "nasd",
    question: "What does David do at NASD?",
    keywords: ["nasd", "current", "currently", "now", "present", "today", "job", "exchange", "otc"],
    answer: `Since **Dec 2023** David has been a Senior Full-Stack Engineer at **NASD PLC**, Nigeria's OTC securities exchange:

- **Platform modernization** — led migration of 15+ legacy modules to React, TypeScript and Node.js
- **Trading & market data** — builds and maintains the NASD Mobile App (5,000+ investors) and the Data Portal (1,000+ daily users, 10+ years of market history)
- **Capital markets workflows** — commercial paper issuance, trade-report exports and multi-stage invoicing approvals
- **Crowdfunding platform** — built end-to-end, with a real-time donation pipeline at 99.9% uptime
- **Leadership** — CI/CD, code-review standards and a shared component library used by 3 teams`,
    related: ["migration", "capital-markets", "leadership"],
  },
  {
    id: "migration",
    question: "Tell me about the NASD platform migration",
    keywords: ["migration", "migrate", "migrating", "modernization", "modernisation", "modernize", "legacy", "rewrite", "15"],
    answer: `David led the migration of **15+ legacy modules** across NASD's web and mobile trading platforms to **React, TypeScript and Node.js**, improving load performance.

To make the new stack stick across the organization, he introduced CI/CD pipelines, code-review standards and a **shared component library adopted by 3 engineering teams**, which shortened feature rollout time.`,
    related: ["nasd", "leadership", "frontend"],
  },
  {
    id: "capital-markets",
    question: "What capital markets work has he done?",
    keywords: ["capital markets", "commercial paper", "tranche", "series", "issuance", "invoicing", "trade report", "securities", "trading", "approval", "workflow", "workflows"],
    answer: `At NASD he is building **commercial paper issuance** — modelling the program → series → tranche hierarchy — along with admin **trade-report exports** and **invoicing with multi-stage review** by legal, finance and executive approvers.

He also built the **NASD Mobile App** for trading (real-time market data, portfolio tracking, secure auth) and the **Data Portal** with 10+ years of market history.`,
    related: ["fintech", "nasd", "projects"],
  },
  {
    id: "fintech",
    question: "What fintech experience does David have?",
    keywords: ["fintech", "finance", "financial", "payments", "payment", "dividend", "bank", "banking", "money", "investors", "investment"],
    answer: `Most of his recent work is fintech and capital markets:

- **NASD Mobile App** — OTC securities trading for 5,000+ active investors
- **E-Mandate Portal** — automated dividend payments linking BVN to stockbroker accounts, 50,000+ mandate forms a year
- **NASDeP** — connects SMEs with accredited investors; $2M+ in potential investments facilitated
- **Crowdfunding platform** — real-time donation tracking at 99.9% uptime
- **Fern Life** — payment-gateway integrations among 12+ REST APIs`,
    related: ["capital-markets", "projects", "backend"],
  },
  {
    id: "ai",
    question: "Has David worked with AI or LLMs?",
    keywords: ["ai", "llm", "llms", "openai", "gpt", "gemini", "rag", "vector", "machine learning", "ml", "langchain", "artificial intelligence", "genai", "generative"],
    answer: `Yes — his toolkit includes the **OpenAI and Gemini APIs**, **RAG** (retrieval-augmented generation) and **vector search**, and he completed *Generative AI for Node.js: OpenAI, LangChain, TypeScript*.

His AI work sits on top of his main strength: shipping it inside real full-stack products with TypeScript and Node.js.`,
    related: ["stack", "learning", "backend"],
  },
  {
    id: "stack",
    question: "What's his tech stack?",
    keywords: ["stack", "tech", "technologies", "technology", "skills", "skill", "tools", "languages", "language", "toolkit"],
    answer: `- **Languages:** TypeScript, JavaScript, Python, PHP, SQL
- **Frontend:** React, Next.js, React Native, Vue.js, Redux, Zustand, TanStack Query, Tailwind, Shadcn/UI
- **Backend:** Node.js, Express, NestJS, Laravel, REST, GraphQL, microservices, event-driven architecture, message queues
- **Cloud:** AWS (EC2, S3, Lambda, RDS, ECS), Docker, GitHub Actions / GitLab CI
- **Data:** PostgreSQL, MySQL, MongoDB, Redis, Elasticsearch
- **AI & Web3:** OpenAI/Gemini APIs, RAG, vector search; ethers.js, Web3.js`,
    related: ["frontend", "backend", "cloud"],
  },
  {
    id: "frontend",
    question: "How strong is he on the frontend?",
    keywords: ["frontend", "front end", "front-end", "react", "next", "nextjs", "vue", "ui", "redux", "zustand", "tailwind", "component", "design system"],
    answer: `Very — React and TypeScript are daily tools. He led NASD's migration of 15+ modules to React, built a **shared component library adopted by 3 teams**, and has shipped React, Next.js and Vue.js apps (Vue for Releaf's geospatial tool).

State and data: Redux, Zustand and TanStack Query; styling with Tailwind and Shadcn/UI.`,
    related: ["mobile", "migration", "stack"],
  },
  {
    id: "mobile",
    question: "Does David build mobile apps?",
    keywords: ["mobile", "react native", "ios", "android", "app store", "play store", "native"],
    answer: `Yes. He builds and maintains the **NASD Mobile App** in React Native — an OTC securities trading app with real-time market data, portfolio tracking and secure authentication, used by **5,000+ active investors**. [See it on Google Play](https://play.google.com/store/apps/details?id=com.nasd).`,
    related: ["nasd", "frontend", "projects"],
  },
  {
    id: "backend",
    question: "What backend experience does he have?",
    keywords: ["backend", "back end", "back-end", "node", "nodejs", "nestjs", "express", "api", "apis", "rest", "graphql", "microservices", "laravel", "server", "event-driven", "redis", "queues"],
    answer: `Backend is where he started (Safelife, 2020) and still a big part of his work:

- Shared **APIs and microservices** powering NASD's Mobile App, Private Market Platform and Data Portal
- **Event-driven microservices and Redis caching** at ValucideTech to cut response times
- **12+ REST APIs** (Node.js, NestJS) for Fern Life, including payment gateways
- REST APIs handling **10K+ daily requests at sub-100ms** at Safelife

Tools: Node.js, NestJS, Express, Laravel, REST, GraphQL, message queues.`,
    related: ["databases", "cloud", "stack"],
  },
  {
    id: "databases",
    question: "Which databases does he know?",
    keywords: ["database", "databases", "db", "sql", "postgres", "postgresql", "mysql", "mongodb", "mongo", "elasticsearch", "indexing", "query"],
    answer: `PostgreSQL, MySQL, MongoDB, Redis and Elasticsearch. At Safelife he tuned indexing across PostgreSQL, MySQL and MongoDB to cut server costs, and he has written about [rolling back in MongoDB](https://medium.com/p/27406a50c6a2).`,
    related: ["backend", "writing", "cloud"],
  },
  {
    id: "cloud",
    question: "What's his cloud and DevOps experience?",
    keywords: ["aws", "cloud", "devops", "docker", "ci", "cd", "cicd", "ci/cd", "pipeline", "pipelines", "deploy", "deployment", "infrastructure", "lambda", "ecs", "s3", "github actions"],
    answer: `He works mainly on **AWS** (EC2, S3, Lambda, RDS, ECS) with Docker and GitHub Actions / GitLab CI. He introduced CI/CD pipelines at NASD, deployed Releaf's SALT platform on AWS at **99.5% uptime through peak harvest**, and is preparing for the **AWS Certified Developer – Associate** exam.`,
    related: ["leadership", "backend", "learning"],
  },
  {
    id: "web3",
    question: "Has he done Web3 or blockchain work?",
    keywords: ["web3", "blockchain", "crypto", "ethers", "ethersjs", "web3js", "smart contract", "smart contracts", "wallet", "ethereum", "renbee"],
    answer: `Yes. For **Renbee** (a UK client) he led a full rebuild of a legacy platform into a component-driven, Web3-enabled app with **wallet connectivity and smart-contract interactions via ethers.js**, serving 500+ daily active users.`,
    related: ["remote", "frontend", "projects"],
  },
  {
    id: "agritech",
    question: "What did he build at Releaf?",
    keywords: ["agritech", "agriculture", "releaf", "farmers", "farm", "salt", "ussd", "logistics", "geospatial", "arcgis", "mapping", "map"],
    answer: `At **Releaf Africa** (Apr 2022 – Feb 2023) he built:

- **SALT** — a USSD-based sourcing and logistics platform connecting 2,000+ stakeholders and smallholder farmers, on AWS at 99.5% uptime through peak harvest season
- **A geospatial platform** (Vue.js, NestJS, ArcGIS) that helped field agents choose optimal factory locations`,
    related: ["cloud", "projects", "experience"],
  },
  {
    id: "valucide",
    question: "What did he do at ValucideTech?",
    keywords: ["valucide", "valucidetech", "scratch and play", "scratch", "gamification", "rewards", "247comcare", "revenue", "dashboard"],
    answer: `At **ValucideTech** (Jun – Dec 2023) he built **Scratch and Play**, a rewards platform with a randomized prize engine handling 10K+ daily interactions at 70% retention; introduced event-driven microservices and Redis caching; and built a real-time **revenue dashboard** for department heads.`,
    related: ["backend", "projects", "experience"],
  },
  {
    id: "early-career",
    question: "What did he do at Decagon and Safelife?",
    keywords: ["decagon", "safelife", "first job", "early career", "started", "start", "junior", "beginning", "chat tool", "encrypted"],
    answer: `- **Decagon** (Oct 2020 – Mar 2022) — built full-stack apps (Node.js, TypeScript, NestJS) for 500+ internal users, including an **end-to-end encrypted chat tool**, and introduced Jest/Supertest testing and code reviews that cut production bugs.
- **Safelife International** (Apr – Sep 2020) — his first engineering role: REST APIs handling **10K+ daily requests at sub-100ms**, plus database index tuning that cut server costs.`,
    related: ["background", "testing", "backend"],
  },
  {
    id: "experience",
    question: "Where has David worked?",
    keywords: ["worked", "companies", "company", "employers", "employer", "career", "history", "experience", "previous", "past", "roles"],
    answer: experience
      .map((r) => `- **${r.company}** — ${r.role} (${r.start} – ${r.end})`)
      .join("\n"),
    related: ["nasd", "remote", "background"],
  },
  {
    id: "years",
    question: "How many years of experience does he have?",
    keywords: ["years", "how many years", "years of experience", "how long", "experience level", "senior", "seniority", "since"],
    answer: `${years}+ years. He started as a backend engineer at Safelife International in April 2020 and has been in senior full-stack roles since mid-2023.`,
    related: ["experience", "background", "strengths"],
  },
  {
    id: "remote",
    question: "Is David open to remote roles?",
    keywords: ["remote", "timezone", "time zone", "utc", "hours", "relocate", "relocation", "europe", "uk", "us", "overlap", "async", "work from"],
    answer: `Yes — he's **open to remote** roles. He's based in Lagos (**UTC+1**), which gives full overlap with UK and European business hours, and he has already worked remotely for UK clients (Renbee & Fern Life) and for ValucideTech.`,
    related: ["availability", "contact", "web3"],
  },
  {
    id: "availability",
    question: "Is David available for new roles?",
    keywords: ["available", "availability", "open", "new role", "new roles", "looking", "hiring", "hire", "job search", "opportunities", "notice", "start"],
    answer: `Yes — he's open to **senior full-stack roles**, especially remote ones and in fintech or capital markets. The quickest way to talk is to [book a 30-minute call](#book), or email: ${contact}`,
    related: ["book", "remote", "contact"],
  },
  {
    id: "leadership",
    question: "Has he led teams or mentored?",
    keywords: ["lead", "leader", "leadership", "led", "mentor", "mentored", "mentoring", "team", "teams", "standards", "code review", "management", "manage"],
    answer: `Yes. At NASD he introduced **CI/CD pipelines, code-review standards and a shared component library adopted by 3 engineering teams**, and led the 15+ module migration. He has **mentored 15+ junior developers** through Decagon's and NASD's training programs.`,
    related: ["migration", "testing", "nasd"],
  },
  {
    id: "testing",
    question: "How does he approach testing and code quality?",
    keywords: ["test", "tests", "testing", "jest", "supertest", "quality", "bugs", "reliability", "review"],
    answer: `At Decagon he introduced automated testing with **Jest and Supertest** plus code-review processes that cut production bugs; at NASD he set up CI/CD and code-review standards across teams.`,
    related: ["leadership", "cloud", "backend"],
  },
  {
    id: "projects",
    question: "What are his best projects?",
    keywords: [
      "projects", "project", "built", "build", "shipped", "products", "portfolio", "apps", "live", "examples", "show me",
      "small business", "bakery", "barber", "barbershop", "freelance", "client sites", "websites",
    ],
    answer: `Live products he's built:

- [NASD Mobile App](https://play.google.com/store/apps/details?id=com.nasd) — OTC trading for 5,000+ investors
- [NASD Data Portal](https://app.nasdng.com/) — 10+ years of market data
- [E-Mandate Portal](https://nasdotcng.com/e_mandate/) — 50,000+ dividend mandates a year
- [NASDeP](https://nasdep.com/) — SME ↔ investor discovery, $2M+ facilitated
- [SALT](https://salt.releaf.ng/) — logistics for 2,000+ farmers
- [Scratch and Play](https://scratchandplayng.com) — rewards platform, 10K+ daily interactions
- [Rejicakery and Creamz](https://rejicakeryandcreamz.vercel.app/) — bakery ordering site with WhatsApp booking and a voice assistant
- [PJ BarberShop](https://pjbarbershop.vercel.app/) — barbershop booking site with home-service booking and a voice assistant`,
    related: ["fintech", "mobile", "agritech"],
  },
  {
    id: "background",
    question: "What's his educational background?",
    keywords: ["education", "degree", "university", "school", "study", "studied", "college", "uniben", "biology", "bootcamp", "fellowship", "self taught", "career change", "switch"],
    answer: `He holds a **B.Sc. in Animal and Environmental Biology** from the University of Benin (2017), and moved into software engineering through **Decagon's technical fellowship** in 2020 — then stayed on at Decagon as a software engineer.`,
    related: ["learning", "years", "experience"],
  },
  {
    id: "learning",
    question: "What courses or certifications has he done?",
    keywords: ["aws certified", "certification", "certifications", "certified", "certificate", "courses", "course", "learning", "udemy", "training", "exam"],
    answer: `- **AWS Certified Developer – Associate (DVA-C02)** — exam prep in progress
- **Generative AI for Node.js** (OpenAI, LangChain, TypeScript) — Udemy
- **Software Architecture & Design of Modern Large-Scale Systems** — Udemy`,
    related: ["ai", "cloud", "writing"],
  },
  {
    id: "writing",
    question: "Has David published anything?",
    keywords: ["writing", "write", "article", "articles", "blog", "medium", "published", "publication", "publications"],
    answer: `Yes — [How to Perform a Rollback in MongoDB](https://medium.com/p/27406a50c6a2) on Medium (Nov 2025).`,
    related: ["databases", "learning", "leadership"],
  },
  {
    id: "book",
    question: "Can I book a call with David?",
    keywords: ["book", "booking", "schedule", "call", "meeting", "meet", "calendar", "chat", "slot", "appointment", "interview", "zoom", "meet up"],
    answer: `Yes — [book a 30-minute call](#book) straight from his calendar. Times show in your timezone; David is in Lagos (${profile.timezone}), with full overlap with UK and European hours.`,
    related: ["availability", "remote", "cv"],
  },
  {
    id: "cv",
    question: "Can I download David's CV?",
    keywords: ["cv", "resume", "résumé", "download", "pdf", "curriculum"],
    answer: `Yes — [download David's CV (PDF)](${profile.cv}). It covers his full experience, skills and selected live products on two pages.`,
    related: ["experience", "availability", "contact"],
  },
  {
    id: "contact",
    question: "How can I contact David?",
    keywords: ["contact", "email", "reach", "phone", "call", "linkedin", "github", "message", "talk", "connect", "get in touch", "interview"],
    answer: `[Book a 30-minute call](#book), or email: ${contact}

You can also call **${profile.phone}** (Lagos, UTC+1).`,
    related: ["availability", "remote", "summary"],
  },
];

export const suggestedTopicIds = ["strengths", "nasd", "ai", "remote"];

const byId = new Map(topics.map((t) => [t.id, t]));
export const getTopic = (id: string) => byId.get(id);

const STOPWORDS = new Set(
  "a an the is are was were be been do does did has have had of in on at to for with and or but what whats what's who how why when where which can could would will his him he david david's davids me tell about you your any some there this that it its i my does".split(
    " ",
  ),
);
// "about", "who" and "tell me about david" are deliberately still matched as
// phrases by the summary topic, which also serves as the low-signal default.

function normalize(text: string): string {
  return ` ${text
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9'/+.\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;
}

export type Answer = { topic: Topic | null; text: string; related: Topic[] };

/** Finds the best-matching topic for a free-text question. */
export function answerQuestion(question: string): Answer {
  const q = normalize(question);
  const tokens = new Set(q.trim().split(" ").filter((t) => t && !STOPWORDS.has(t)));

  let best: Topic | null = null;
  let bestScore = 0;
  for (const topic of topics) {
    let score = 0;
    const words = topic.keywords.filter((k) => !k.includes(" ")).map((k) => k.toLowerCase());
    for (const kw of topic.keywords) {
      const k = kw.toLowerCase();
      if (k.includes(" ") && q.includes(` ${k} `)) score += 3; // phrases are strong signals
    }
    // Each word of the question counts once per topic, so near-duplicate
    // keywords ("skill", "skills") can't stack up.
    for (const t of tokens) {
      if (words.some((k) => k === t || `${k}s` === t || k === `${t}s`)) score += 2;
      else if (t.length >= 5 && words.some((k) => k.length >= 4 && t.startsWith(k))) score += 1; // "migrated" → "migrat…"
    }
    if (words.some((k) => STOPWORDS.has(k) && q.includes(` ${k} `))) score += 0.5;
    if (normalize(topic.question) === q) score += 10;
    if (score > bestScore) {
      bestScore = score;
      best = topic;
    }
  }

  // "who is he" / "tell me about david" → summary even with no strong keywords.
  if (bestScore < 1.5 && /\b(who|about|summary|overview)\b/.test(q)) best = getTopic("summary") ?? null;
  else if (bestScore < 1.5) best = null;

  if (!best) {
    return {
      topic: null,
      text: `I don't have that detail in David's résumé. He's happy to answer directly — ${contact}`,
      related: suggestedTopicIds.map((id) => getTopic(id)!).filter(Boolean),
    };
  }
  return {
    topic: best,
    text: best.answer,
    related: (best.related ?? []).map((id) => getTopic(id)).filter((t): t is Topic => !!t),
  };
}
