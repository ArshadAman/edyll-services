export interface TechFaq {
  question: string;
  answer: string;
}

export interface TechnologyPage {
  slug: string;
  name: string;
  category: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  headline: string;
  whyWeUseIt: string;
  bestFor: string[];
  deliverables: string[];
  pairsWith: string[];
  faqs: TechFaq[];
}

export const technologies: TechnologyPage[] = [
  {
    slug: "nextjs",
    name: "Next.js",
    category: "Full-Stack Web",
    seoTitle: "Next.js MVP & SaaS Development Services | Edyll Services",
    seoDescription:
      "Build fast, SEO-ready web apps, SaaS platforms, and MVPs with Next.js App Router, TypeScript, and edge deployment.",
    keywords: ["Next.js development agency", "Next.js MVP", "Next.js App Router"],
    headline: "Fast, SEO-ready web apps and SaaS built on Next.js.",
    whyWeUseIt:
      "Next.js lets us ship your marketing pages, dashboard UI, and server APIs in one cohesive TypeScript codebase—giving you instant speed, strong SEO, and lower maintenance cost.",
    bestFor: [
      "B2B & B2C SaaS MVPs requiring strong organic search",
      "Multi-vendor marketplaces & public directories",
      "High-conversion landing pages connected directly to app flows",
    ],
    deliverables: [
      "App Router architecture with Server & Client Components",
      "Per-route metadata, sitemap.xml & structured JSON-LD",
      "API route handlers with strict validation & error handling",
      "Edge deployment on Cloudflare Workers or Vercel",
    ],
    pairsWith: ["TypeScript", "React", "PostgreSQL", "Tailwind CSS", "Cloudflare Workers"],
    faqs: [
      {
        question: "Why Next.js over a plain SPA for my MVP?",
        answer:
          "Because your public pages, guides, and pricing rank immediately in Google while your logged-in app stays ultra-snappy.",
      },
    ],
  },
  {
    slug: "react",
    name: "React",
    category: "Frontend UI",
    seoTitle: "React Application & Dashboard Development | Edyll Services",
    seoDescription:
      "Ship responsive, accessible React dashboards, interactive tools, and customer portals engineered for speed and clarity.",
    keywords: ["React development", "React dashboard agency", "custom React app"],
    headline: "Crisp, responsive React interfaces users trust instantly.",
    whyWeUseIt:
      "React's mature component ecosystem enables rapid, predictable delivery of interactive tables, calculators, forms, and complex multi-step product flows.",
    bestFor: [
      "Interactive SaaS dashboards & analytics views",
      "Customer self-serve portals & configurators",
      "Reusable design systems across web & mobile teams",
    ],
    deliverables: [
      "Clean, modular component architecture",
      "Mobile-first responsive layouts (320px to widescreen)",
      "Accessible keyboard navigation & WCAG contrast",
      "Instant optimistic UI feedback & loading skeletons",
    ],
    pairsWith: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    faqs: [
      {
        question: "Will our future engineers find the React code easy to extend?",
        answer:
          "Yes—we avoid bloated abstractions and keep components small, typed, and well organized.",
      },
    ],
  },
  {
    slug: "typescript",
    name: "TypeScript",
    category: "Language Standard",
    seoTitle: "Full-Stack TypeScript Software Development | Edyll Services",
    seoDescription:
      "End-to-end TypeScript engineering across frontend, APIs, and database queries to catch bugs before they reach paying users.",
    keywords: ["TypeScript development", "full-stack TypeScript", "type-safe SaaS"],
    headline: "Catch bugs at compile time, not in front of paying users.",
    whyWeUseIt:
      "Sharing strict types across your database schema, API routes, and UI prevents broken payloads and lets small teams refactor confidently as your product evolves.",
    bestFor: [
      "Fast-moving startups shipping weekly updates",
      "Multi-role SaaS apps with complex permissions",
      "Teams planning to hire in-house developers after launch",
    ],
    deliverables: [
      "Strict `tsconfig` setup with zero `any` shortcuts",
      "End-to-end typed API contracts & form validation",
      "Maintainable codebase ready for CI typechecking",
    ],
    pairsWith: ["Next.js", "Node.js", "React Native", "PostgreSQL"],
    faqs: [
      {
        question: "Does TypeScript slow down MVP speed?",
        answer:
          "No—it speeds delivery up after Week 1 by eliminating runtime debugging and making every integration predictable.",
      },
    ],
  },
  {
    slug: "react-native-expo",
    name: "React Native & Expo",
    category: "Mobile Apps",
    seoTitle: "React Native & Expo Mobile App Development | Edyll Services",
    seoDescription:
      "Launch iOS and Android apps together from one clean TypeScript codebase with React Native and Expo EAS builds.",
    keywords: ["React Native development", "Expo mobile app", "cross-platform MVP"],
    headline: "One mobile codebase. Native feel on iOS and Android.",
    whyWeUseIt:
      "Expo eliminates slow native build boilerplate so founders can test real builds on their phones every Friday and ship updates without maintaining two separate teams.",
    bestFor: [
      "Consumer & marketplace mobile MVPs",
      "Field-service, delivery & booking apps",
      "Mobile companions for existing web SaaS products",
    ],
    deliverables: [
      "iOS & Android builds configured with Expo EAS",
      "Push notifications, auth & deep linking",
      "Safe-area & mobile keyboard ergonomics",
      "TestFlight & Google Play internal testing setup",
    ],
    pairsWith: ["TypeScript", "Node.js", "PostgreSQL", "Stripe"],
    faqs: [
      {
        question: "Can it feel as smooth as a native app?",
        answer:
          "Yes—React Native renders real native views and smooth 60fps gestures on both iOS and Android.",
      },
    ],
  },
  {
    slug: "nodejs",
    name: "Node.js",
    category: "Backend & APIs",
    seoTitle: "Node.js Backend & API Development | Edyll Services",
    seoDescription:
      "Reliable REST APIs, webhook handlers, background jobs, and real-time integrations built on Node.js and TypeScript.",
    keywords: ["Node.js API development", "backend engineering", "webhook API"],
    headline: "Predictable APIs, webhooks, and integrations on Node.js.",
    whyWeUseIt:
      "Running one language across frontend and backend lets our compact build pods move twice as fast while delivering secure, well-structured APIs.",
    bestFor: [
      "REST & server-action backends for web and mobile",
      "Payment, email & third-party API webhook pipelines",
      "Scheduled jobs & automated workflow engines",
    ],
    deliverables: [
      "Clean API routes with schema validation",
      "Idempotent webhook handlers & retry logic",
      "Environment-isolated secrets & error logging",
    ],
    pairsWith: ["TypeScript", "PostgreSQL", "Redis", "Stripe"],
    faqs: [
      {
        question: "Can Node.js connect to our existing ERP or CRM?",
        answer:
          "Yes—we regularly integrate REST APIs, GraphQL endpoints, CRMs, payment providers, and messaging tools.",
      },
    ],
  },
  {
    slug: "postgresql",
    name: "PostgreSQL",
    category: "Database",
    seoTitle: "PostgreSQL Database Design & SaaS Modeling | Edyll Services",
    seoDescription:
      "Clean relational database modeling, multi-tenant isolation, fast indexing, and safe migrations with PostgreSQL.",
    keywords: ["PostgreSQL development", "SaaS database design", "multi-tenant Postgres"],
    headline: "Rock-solid relational data modeling built to grow.",
    whyWeUseIt:
      "PostgreSQL handles transactional billing, multi-tenant SaaS workspaces, analytics queries, and even vector search (`pgvector`) without juggling five extra databases.",
    bestFor: [
      "SaaS workspaces, billing & audit-logged ledgers",
      "Marketplaces with complex orders & inventory",
      "AI apps using pgvector for semantic search",
    ],
    deliverables: [
      "Normalized schema with foreign keys & indexes",
      "Version-controlled migrations (Prisma / Drizzle)",
      "Multi-tenant access patterns & backup readiness",
    ],
    pairsWith: ["Next.js", "Node.js", "TypeScript", "pgvector"],
    faqs: [
      {
        question: "Will we ever outgrow Postgres?",
        answer:
          "Almost never during MVP through Series B. Clean Postgres schemas scale to millions of rows effortlessly.",
      },
    ],
  },
  {
    slug: "stripe",
    name: "Stripe",
    category: "Payments & Billing",
    seoTitle: "Stripe Billing & Connect Integration Services | Edyll Services",
    seoDescription:
      "Launch subscriptions, free trials, usage-based billing, and marketplace split payouts with rock-solid Stripe webhook handling.",
    keywords: ["Stripe integration", "Stripe Connect marketplace", "SaaS subscription billing"],
    headline: "Start charging real customers cleanly on day one.",
    whyWeUseIt:
      "Getting billing right early validates real willingness to pay. We wire secure checkout, customer self-serve portals, plan upgrades, and bulletproof webhook reconciliation.",
    bestFor: [
      "Monthly & annual SaaS subscriptions",
      "Free trials & seat-based workspace billing",
      "Multi-vendor marketplace payouts (Stripe Connect)",
    ],
    deliverables: [
      "Server-verified checkout sessions & billing portal",
      "Idempotent webhook handlers for lifecycle events",
      "Feature gating & plan-limit enforcement",
      "End-to-end test & live-mode verification",
    ],
    pairsWith: ["Next.js", "Node.js", "PostgreSQL", "TypeScript"],
    faqs: [
      {
        question: "Do you also support Razorpay for Indian businesses?",
        answer:
          "Yes—we implement the same clean server-verified webhook pattern for both Stripe and Razorpay.",
      },
    ],
  },
  {
    slug: "cloudflare-workers",
    name: "Cloudflare Workers",
    category: "Hosting & Edge",
    seoTitle: "Cloudflare Workers & Edge Hosting Setup | Edyll Services",
    seoDescription:
      "Deploy Next.js and APIs globally on Cloudflare Workers for ultra-low latency, automatic SSL, and tiny hosting bills.",
    keywords: ["Cloudflare Workers deployment", "OpenNext Cloudflare", "fast SaaS hosting"],
    headline: "Global edge speed and predictable low hosting costs.",
    whyWeUseIt:
      "Modern MVPs shouldn't burn $500/month on idle servers. Cloudflare Workers delivers instant global latency, automatic HTTPS, and effortless scaling from zero to viral traffic.",
    bestFor: [
      "Startups wanting fast global load times & low bills",
      "SEO-heavy Next.js websites & web apps",
      "API routes requiring zero cold-start pain",
    ],
    deliverables: [
      "OpenNext Cloudflare Workers configuration",
      "Custom domain DNS, SSL & CDN asset caching",
      "Secure server secrets management (`wrangler secret`)",
      "One-command build & production deploy pipeline",
    ],
    pairsWith: ["Next.js", "TypeScript", "Resend", "PostgreSQL"],
    faqs: [
      {
        question: "Can I deploy to my own Cloudflare account?",
        answer:
          "Yes—this exact Edyll Services website runs live on Cloudflare Workers inside our own account.",
      },
    ],
  },
];
