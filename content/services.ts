export interface ServiceSlice {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  stackNote: string;
}

export const servicesContent = {
  heading: "What I build for businesses and teams.",
  processVerbs: ["Discuss", "Design", "Build", "Launch"],
  welitoNote:
    "Welito is a small studio I am building with a classmate. We make websites, automations and apps for businesses.",
  items: [
    {
      id: "websites",
      title: "Websites",
      summary:
        "Fast, responsive business sites and online stores, built in Next.js and deployed on Vercel.",
      deliverables: [
        "Storefronts with cart, search and bilingual support",
        "Responsive layouts built for mobile buyers first",
        "Clean metadata, fast loads and direct contact flows",
      ],
      stackNote: "Next.js, TypeScript, Tailwind CSS, Vercel",
    },
    {
      id: "automations",
      title: "Automations",
      summary:
        "Scripts and API integrations that remove repetitive work: orders, forms, reports, notifications.",
      deliverables: [
        "Webhook handlers, background workers and job queues",
        "Scheduled cleanup, PDF slips and WhatsApp or email alerts",
        "LLM and OCR document ingestion pipelines",
      ],
      stackNote: "Python, FastAPI, PostgreSQL, GitHub Actions",
    },
    {
      id: "apps",
      title: "Apps",
      summary:
        "Full-stack web apps and progressive web apps, from database design to deployment, with payments when needed.",
      deliverables: [
        "Normalized database schemas and authenticated admin portals",
        "Offline-ready progressive web apps for phones",
        "Razorpay checkout and webhook verification",
      ],
      stackNote: "React, Next.js, PostgreSQL, Docker, Razorpay",
    },
  ] satisfies ServiceSlice[],
} as const;
