// All site content, taken from David's résumé. Edit this file to update the
// page, voice navigation, the command palette and the "Ask about David" panel.

export const profile = {
  name: "David Momoh",
  role: "Senior Full-Stack Engineer",
  location: "Lagos, Nigeria",
  timezone: "UTC+1",
  phone: "+234 810 604 2495",
  email: "momohdavid21@gmail.com",
  linkedin: "linkedin.com/in/david-momoh-17ab3518b",
  github: "github.com/Inaboya",
  site: "david-momoh.vercel.app",
  /**
   * Cal.com booking page for 30-minute calls, e.g. "https://cal.com/david-momoh/30min".
   * Leave empty to fall back to an email draft until it's set up.
   */
  booking: "https://cal.com/david-momoh-e5gaob/30min",
  /** Served from public/. Replace that file to update the CV. */
  cv: "/David_Momoh_CV.pdf",
  availability:
    "Open to remote senior full-stack roles — Lagos-based (UTC+1) with full overlap with UK and European business hours.",
  summary:
    "Senior Full-Stack Engineer with 6+ years building production systems end-to-end — infrastructure, APIs, and frontend — in capital markets, fintech, agritech, and Web3. At NASD PLC, Nigeria's OTC securities exchange, I lead platform modernization in React, Node.js, TypeScript, and AWS: migrating 15+ legacy trading-platform modules and shipping products used by 5,000+ investors.",
};

export const tickerStats = [
  { label: "Years in production", value: "6+" },
  { label: "Legacy modules migrated", value: "15+" },
  { label: "Active investors served", value: "5,000+" },
  { label: "Data Portal daily users", value: "1,000+" },
  { label: "Donation pipeline uptime", value: "99.9%" },
  { label: "Mandate forms / yr", value: "50K+" },
  { label: "Potential investments facilitated", value: "$2M+" },
  { label: "Farmers & stakeholders connected", value: "2,000+" },
  { label: "Developers mentored", value: "15+" },
];

export const heroStats = [
  { value: 6, suffix: "+", label: "Years shipping production" },
  { value: 15, suffix: "+", label: "Legacy modules modernized" },
  { value: 5000, suffix: "+", label: "Investors on his products" },
  { value: 99.9, suffix: "%", label: "Uptime on live pipelines" },
];

export type Experience = {
  ticker: string;
  company: string;
  companyNote?: string;
  role: string;
  location: string;
  start: string;
  end: string;
  bullets: { label: string; detail: string }[];
};

export const experience: Experience[] = [
  {
    ticker: "$NASD",
    company: "NASD PLC",
    companyNote: "OTC Securities Exchange",
    role: "Senior Full-Stack Engineer",
    location: "Lagos, Nigeria",
    start: "Dec 2023",
    end: "Present",
    bullets: [
      {
        label: "Platform Modernization",
        detail:
          "Led migration of 15+ legacy modules across NASD's web and mobile trading platforms to React, TypeScript, and Node.js, improving load performance.",
      },
      {
        label: "Trading & Market Data Products",
        detail:
          "Built and maintains the NASD Mobile App (React Native) for 5,000+ active investors and the Data Portal serving 1,000+ daily users with 10+ years of market history.",
      },
      {
        label: "Capital Markets Workflows",
        detail:
          "Building commercial paper issuance (program, series, and tranche hierarchy), admin trade-report exports, and invoicing with multi-stage review by legal, finance, and executive approvers.",
      },
      {
        label: "Crowdfunding Platform",
        detail:
          "Built NASD's multi-level crowdfunding product end-to-end (React, Vite, TypeScript, Node.js), including a real-time donation-tracking pipeline running at 99.9% uptime.",
      },
      {
        label: "Shared Services",
        detail:
          "Built shared APIs and microservices powering the Mobile App, Private Market Platform, and Data Portal, reducing data-processing time across teams.",
      },
      {
        label: "Technical Leadership",
        detail:
          "Introduced CI/CD pipelines, code-review standards, and a shared component library adopted by 3 engineering teams, shortening feature rollout time.",
      },
    ],
  },
  {
    ticker: "$VLCD",
    company: "ValucideTech",
    role: "Senior Full-Stack Engineer",
    location: "Lagos, Nigeria (Remote)",
    start: "Jun 2023",
    end: "Dec 2023",
    bullets: [
      {
        label: "Gamification Product",
        detail:
          "Built \"Scratch and Play,\" a rewards platform with a randomized prize engine processing 10K+ daily interactions at 70% user retention.",
      },
      {
        label: "System Architecture",
        detail:
          "Introduced event-driven microservices and Redis caching to cut API response times and support traffic growth.",
      },
      {
        label: "Revenue Analytics",
        detail:
          "Built a real-time revenue dashboard (React, Node.js, MongoDB) giving department heads live visibility into performance.",
      },
    ],
  },
  {
    ticker: "$RNFL",
    company: "Renbee & Fern Life",
    role: "Contract Software Engineer",
    location: "London, UK (Remote)",
    start: "Mar 2023",
    end: "Jun 2023",
    bullets: [
      {
        label: "Web3 Platform Rebuild (Renbee)",
        detail:
          "Led a full rebuild of a legacy platform into a component-driven, Web3-enabled application with wallet connectivity and smart-contract interactions (ethers.js) for 500+ daily active users.",
      },
      {
        label: "Product APIs (Fern Life)",
        detail:
          "Designed and shipped 12+ REST APIs (Node.js, NestJS) for product customization and third-party integrations, including virtual room visualization and payment gateways.",
      },
    ],
  },
  {
    ticker: "$RLAF",
    company: "Releaf Africa",
    role: "Full-Stack Engineer",
    location: "Lagos, Nigeria",
    start: "Apr 2022",
    end: "Feb 2023",
    bullets: [
      {
        label: "SALT Logistics Platform",
        detail:
          "Built a USSD-based sourcing and logistics platform connecting 2,000+ stakeholders and smallholder farmers, deployed on AWS at 99.5% uptime through peak harvest season.",
      },
      {
        label: "Geospatial Platform",
        detail:
          "Built a mapping and spatial-analytics tool (Vue.js, NestJS, ArcGIS) that helped field agents choose optimal factory locations.",
      },
    ],
  },
  {
    ticker: "$DCGN",
    company: "Decagon",
    role: "Software Engineer",
    location: "Lagos, Nigeria",
    start: "Oct 2020",
    end: "Mar 2022",
    bullets: [
      {
        label: "Enterprise Applications",
        detail:
          "Built and maintained full-stack applications (Node.js, TypeScript, NestJS) for 500+ internal users, including an end-to-end encrypted internal chat tool.",
      },
      {
        label: "Code Quality",
        detail:
          "Introduced automated testing (Jest, Supertest) and code-review processes that cut production bugs.",
      },
    ],
  },
  {
    ticker: "$SFLI",
    company: "Safelife International",
    role: "Backend Engineer",
    location: "Rivers, Nigeria",
    start: "Apr 2020",
    end: "Sep 2020",
    bullets: [
      {
        label: "APIs & Databases",
        detail:
          "Built REST APIs handling 10K+ daily requests at sub-100ms response times, and tuned PostgreSQL, MySQL, and MongoDB indexing to cut server costs.",
      },
    ],
  },
];

export const skillGroups = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "PHP", "SQL"] },
  {
    label: "Frontend",
    items: ["React", "Next.js", "React Native", "Vue.js", "Redux", "Zustand", "TanStack Query", "TailwindCSS", "Shadcn/UI"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "NestJS", "Laravel", "REST", "GraphQL", "Microservices", "Event-Driven Architecture", "Message Queues"],
  },
  { label: "Cloud & DevOps", items: ["AWS (EC2, S3, Lambda, RDS, ECS)", "Docker", "CI/CD (GitHub Actions, GitLab CI)"] },
  { label: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch"] },
  { label: "AI", items: ["OpenAI APIs", "Gemini APIs", "RAG", "Vector Search"] },
  { label: "Web3", items: ["ethers.js", "Web3.js", "Smart Contract Integration"] },
  { label: "Testing & Tools", items: ["Jest", "Supertest", "Git", "Postman", "Jira", "Firebase", "Vite", "Webpack"] },
];

export type Project = {
  name: string;
  stack: string;
  description: string;
  tag: string;
  url: string;
};

export const projects: Project[] = [
  {
    name: "NASD Mobile App",
    stack: "React Native, TypeScript, Node.js, MongoDB, MySQL",
    description:
      "OTC securities trading app with real-time market data, portfolio tracking, and secure authentication, used by 5,000+ active investors.",
    tag: "Capital Markets",
    url: "https://play.google.com/store/apps/details?id=com.nasd",
  },
  {
    name: "NASD Data Portal",
    stack: "React, TypeScript, Node.js, Express, MongoDB",
    description:
      "Market data archive with 10+ years of price trends and corporate-action tracking, serving 1,000+ daily users.",
    tag: "Capital Markets",
    url: "https://app.nasdng.com/",
  },
  {
    name: "E-Mandate Portal",
    stack: "PHP, Laravel, MySQL",
    description:
      "Automated dividend-payment system linking BVN to stockbroker accounts, processing 50,000+ mandate forms a year.",
    tag: "Fintech",
    url: "https://nasdotcng.com/e_mandate/",
  },
  {
    name: "NASDeP",
    stack: "PHP, Laravel, MySQL",
    description:
      "Discovery platform connecting SMEs with accredited investors through verified business data, facilitating $2M+ in potential investments.",
    tag: "Fintech",
    url: "https://nasdep.com/",
  },
  {
    name: "SALT (Sourcing & Logistics Tool)",
    stack: "Vue.js, Node.js, NestJS, MongoDB, AWS",
    description:
      "USSD-based sourcing and logistics platform connecting 2,000+ stakeholders and smallholder farmers, at 99.5% uptime through peak harvest.",
    tag: "Agritech",
    url: "https://salt.releaf.ng/",
  },
  {
    name: "Scratch and Play",
    stack: "React, Node.js, MongoDB, TailwindCSS",
    description:
      "Gamified rewards platform with a randomized prize engine processing 10K+ daily interactions at 70% user retention.",
    tag: "Product",
    url: "https://scratchandplayng.com",
  },
  {
    name: "247Comcare Revenue Reports",
    stack: "React, Node.js, MongoDB, Express",
    description: "Real-time revenue dashboard giving department heads live visibility into performance.",
    tag: "Product",
    url: "https://reports.247comcare.com/",
  },
  {
    name: "Rejicakery and Creamz",
    stack: "React, Tailwind CSS, Web Speech API",
    description:
      "Online ordering site for a Lagos bakery: a one-minute booking flow for cakes, pastries and small chops confirmed on WhatsApp, a voice-enabled \"Ask Reji\" assistant, and local-business SEO.",
    tag: "Small Business",
    url: "https://rejicakeryandcreamz.vercel.app/",
  },
  {
    name: "PJ BarberShop",
    stack: "React, Tailwind CSS, Supabase, Web Speech API",
    description:
      "Booking site for a barbershop in Sangotedo, Ajah: online chair and home-service booking with WhatsApp confirmation, a voice-enabled \"Ask PJ\" assistant, and local SEO for Lagos search.",
    tag: "Small Business",
    url: "https://pjbarbershop.vercel.app/",
  },
];

export const courses = [
  { label: "AWS Certified Developer – Associate (DVA-C02)", meta: "Exam prep" },
  { label: "Generative AI for Node.js: OpenAI, LangChain, TypeScript", meta: "Udemy" },
  { label: "Software Architecture & Design of Modern Large-Scale Systems", meta: "Udemy" },
];

export const publications = [
  {
    title: "How to Perform a Rollback in MongoDB",
    meta: "Medium · Nov 2025",
    url: "https://medium.com/p/27406a50c6a2",
  },
];

export const community = "Mentored 15+ junior developers through Decagon and NASD's internal training programs.";

export const education = {
  school: "University of Benin, Nigeria",
  degree: "B.Sc. Animal and Environmental Biology",
  years: "2017",
  note: "Moved into software engineering through Decagon's technical fellowship (2020).",
};

/** Page sections, in order. Drives the nav, voice navigation and command palette. */
export const sections = [
  { id: "top", label: "Home", aliases: ["home", "top", "start", "intro", "beginning", "hero"] },
  { id: "log", label: "Experience", aliases: ["experience", "log", "trade log", "work history", "career", "jobs", "roles", "employment"] },
  { id: "watchlist", label: "Skills", aliases: ["skills", "skill", "stack", "watchlist", "tech", "technologies", "tools"] },
  { id: "positions", label: "Projects", aliases: ["projects", "project", "positions", "portfolio", "work", "apps", "products"] },
  { id: "profile", label: "Profile", aliases: ["profile", "courses", "certifications", "education", "publications", "writing", "learning"] },
  { id: "contact", label: "Contact", aliases: ["contact", "footer", "bottom", "get in touch", "reach out", "hire"] },
] as const;

export type SectionId = (typeof sections)[number]["id"];
