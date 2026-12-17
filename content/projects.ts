export interface CaseStudyContent {
  summary: string;
  problem: string;
  whatIBuilt: string[];
  result: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  kind: "Client project" | "Product";
  blurb: string;
  stack: string[];
  desktopImage: string;
  mobileImage: string;
  imageAlt: string;
  liveUrl?: string;
  githubUrl: string;
  hasCaseStudy: boolean;
  caseStudy?: CaseStudyContent;
}

export const projects: ProjectItem[] = [
  {
    slug: "ppr",
    title: "PPR Fruits & Vegetables",
    kind: "Client project",
    blurb:
      "A live ordering app for a local fruit and vegetable store, with minimum-order subtotal, admin translation and an on-leave banner.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "PWA"],
    desktopImage: "/images/projects/ppr-desktop.png",
    mobileImage: "/images/projects/ppr-mobile.png",
    imageAlt: "PPR Fruits and Vegetables live storefront showing produce catalog and cart",
    liveUrl: "https://www.pprfruitsandvegetables.shop",
    githubUrl: "https://github.com/Kesavaraja67/ppr",
    hasCaseStudy: true,
    caseStudy: {
      summary:
        "A production e-commerce progressive web app built for PPR Fruits & Vegetables, a local produce store in Coimbatore, Tamil Nadu.",
      problem:
        "A neighbourhood produce store needed reliable mobile ordering, bilingual product names, and simple shop status controls without marketplace commissions.",
      whatIBuilt: [
        "Admin-side translation workflow with Tamil name support for local shoppers.",
        "Image source picker allowing the store owner to manage produce listings directly.",
        "Running cart subtotal with minimum order enforcement before checkout.",
        "Order placement reliability fixes and OTP verification flow.",
        "Shop on-leave banner system to pause expectations when the store closes.",
      ],
      result:
        "Deployed live at pprfruitsandvegetables.shop with Drizzle ORM and Neon PostgreSQL backing daily store orders.",
    },
  },
  {
    slug: "pandian-store",
    title: "Pandian Store",
    kind: "Client project",
    blurb:
      "A two-sided grocery platform with bilingual English and Tamil search, guest checkout, wholesale costing and owner order slips.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    desktopImage: "/images/projects/pandian-desktop.png",
    mobileImage: "/images/projects/pandian-mobile.png",
    imageAlt: "Pandian Store live grocery storefront showing categories and bilingual search",
    liveUrl: "https://pandianstore.vercel.app",
    githubUrl: "https://github.com/Kesavaraja67/grocerry-store",
    hasCaseStudy: true,
    caseStudy: {
      summary:
        "A two-sided web platform built for Pandian Store, pairing a bilingual neighbourhood grocery storefront with a protected owner operations portal.",
      problem:
        "Local grocery owners need fast customer ordering alongside wholesale purchase tracking, without ever exposing supplier rates or profit margins.",
      whatIBuilt: [
        "Bilingual English and Tamil catalog search with persistent cart and guest checkout.",
        "Owner portal for wholesale purchase recording, unit conversions and weighted average costing.",
        "Strict public DTO boundary separating storefront models from admin cost records.",
        "Deterministic decimal money arithmetic and printable A5 customer order slips.",
        "One-click Privacy Mode in the admin header to mask wholesale figures at the counter.",
      ],
      result:
        "Deployed live on Vercel with PostgreSQL persistence, Auth.js owner guards and automated privacy boundary checks.",
    },
  },
  {
    slug: "75-club",
    title: "75 Club",
    kind: "Product",
    blurb:
      "Attendance tracker for Indian college students with a safe-bunk calculator, AI timetable scanner and Razorpay Pro plan. 95+ Lighthouse.",
    stack: ["Next.js 15", "TypeScript", "FastAPI", "PostgreSQL"],
    desktopImage: "/images/projects/75-club-desktop.png",
    mobileImage: "/images/projects/75-club-mobile.png",
    imageAlt: "75 Club live web app landing page showing attendance dashboard preview",
    liveUrl: "https://75-club.vercel.app",
    githubUrl: "https://github.com/Kesavaraja67/75-club",
    hasCaseStudy: true,
    caseStudy: {
      summary:
        "A full-stack SaaS progressive web app built solo for Indian college students to track attendance thresholds and plan classes without guesswork.",
      problem:
        "Students across multiple subjects struggle to calculate safe absences against mandatory attendance rules and manually enter complex timetables.",
      whatIBuilt: [
        "Normalized multi-tenant PostgreSQL schema on Supabase with indexed per-user queries.",
        "Safe-bunk calculator projecting exact classes a student can skip or must attend.",
        "Client-side OCR plus AI timetable ingestion pipeline reducing manual schedule setup.",
        "Razorpay subscription integration for upgrading to the Pro plan.",
        "Offline-capable progressive web app deployed via Vercel CI/CD.",
      ],
      result:
        "Achieved 95+ Lighthouse performance in production while running end-to-end as a solo-built SaaS product.",
    },
  },
  {
    slug: "telex",
    title: "Telex",
    kind: "Product",
    blurb:
      "Finds breaking dependency changes, patches the exact call sites and opens human-reviewed pull requests. Never auto-merges. 294 passing tests.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Three.js"],
    desktopImage: "/images/projects/telex-desktop.png",
    mobileImage: "/images/projects/telex-mobile.png",
    imageAlt: "Telex live web interface displaying autonomous dependency healing overview",
    liveUrl: "https://telex-web.vercel.app",
    githubUrl: "https://github.com/Kesavaraja67/telex",
    hasCaseStudy: true,
    caseStudy: {
      summary:
        "A self-healing dependency bot and interactive 3D repository atlas that detects breaking package releases and verifies minimal patches in CI sandboxes.",
      problem:
        "Standard dependency bots bump version numbers without updating broken call sites, leaving engineers to hunt down failing builds manually.",
      whatIBuilt: [
        "Upstream npm and PyPI registry watcher paired with changelog breaking-change extraction.",
        "Tree-sitter AST scanner isolating exact affected call sites without regex guesswork.",
        "Minimal LLM patch synthesizer with fail-closed ephemeral GitHub Actions sandbox verification.",
        "PostgreSQL SKIP LOCKED job queue and human-reviewed pull requests that never auto-merge.",
        "Interactive Three.js 3D Repo Atlas visualizing import cables and blast radius.",
      ],
      result:
        "Verified by 294 passing automated tests across the API and CLI packages, deployed with FastAPI and Next.js.",
    },
  },
  {
    slug: "ratelimiter",
    title: "API Rate Limiter",
    kind: "Product",
    blurb:
      "Sliding-window rate limiting on Redis sorted sets, built with Spring Boot, MySQL logging and a live developer dashboard.",
    stack: ["Java 21", "Spring Boot", "Redis", "MySQL"],
    desktopImage: "/images/projects/ratelimiter-desktop.png",
    mobileImage: "/images/projects/ratelimiter-mobile.png",
    imageAlt: "API Rate Limiter developer interface showing API key and docs entry",
    githubUrl: "https://github.com/Kesavaraja67/ratelimiter",
    hasCaseStudy: false,
  },
];

export const caseStudyProjects = projects.filter((project) => project.hasCaseStudy);

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return caseStudyProjects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): ProjectItem | undefined {
  const idx = caseStudyProjects.findIndex((project) => project.slug === slug);
  if (idx === -1) return undefined;
  return caseStudyProjects[(idx + 1) % caseStudyProjects.length];
}
