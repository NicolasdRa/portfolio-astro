interface Project {
  n: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  stack: string[];
  link?: { text: string; url: string };
}

const projects: Project[] = [
  {
    n: "01",
    title: "BakeWind",
    subtitle: "full-stack saas · bakery management",
    paragraphs: [
      "An operating system for independent bakeries: orders, stock and production planning. I built the SolidJS front end and the NestJS API, and designed the data model.",
      "The core is the scheduling logic that turns incoming orders into a daily production plan.",
    ],
    stack: [
      "NestJS: API & domain logic",
      "Solid.js: reactive UI",
      "PostgreSQL: data model",
      "Design + full-stack",
    ],
    link: { text: "visit project", url: "https://bakewind.com" },
  },
  {
    n: "02",
    title: "BikeChecked",
    subtitle: "web3 mvp · digital ownership titles for bikes",
    paragraphs: [
      "Check a used bike before you pay for it. Shops register a bike when they sell it, owners transfer the title or report it stolen, and anyone can look up a frame number with no wallet and no account.",
      "Each bike is one Token-2022 title on Solana devnet. A stolen title freezes on-chain and cannot be resold, the registry pays every fee, and the title address is derived from the frame number, so there is no database.",
    ],
    stack: [
      "Next.js: app & API routes",
      "Solana Token-2022: on-chain titles",
      "Privy + Phantom: email or wallet login",
      "Sole developer",
    ],
    link: { text: "visit project", url: "https://bike-checked.vercel.app" },
  },
  {
    n: "03",
    title: "Vetanota",
    subtitle: "ai scribe · veterinary consultations · in development",
    paragraphs: [
      "A web app that records a vet consultation and drafts the clinical record and a summary for the pet owner, in German, Portuguese and Spanish. The vet reviews and approves the draft in under a minute instead of typing it.",
      "A Next.js app on a NestJS API, with a job queue that runs the audio through speech-to-text and Mistral models. Hosted in the EU, with EU data handling built in from the start.",
    ],
    stack: [
      "Next.js: web app & marketing site",
      "NestJS + Fastify: API",
      "PostgreSQL + Drizzle: data model",
      "BullMQ + Mistral: AI pipeline",
      "Sole developer",
    ],
    link: { text: "visit project", url: "https://staging.vetanota.com" },
  },
  {
    n: "04",
    title: "School Management API",
    subtitle: "backend · production rest service",
    paragraphs: [
      "A NestJS API for school administration, with authentication, role-based access and security built in from the start.",
      "Structured, tested, and ready to hand to a team.",
    ],
    stack: [
      "NestJS: modular architecture",
      "PostgreSQL: relational model",
      "JWT + RBAC: auth & roles",
      "Sole backend engineer",
    ],
    link: { text: "view on github", url: "https://github.com/NicolasdRa/school-admin-back" },
  },
];

export default projects;
