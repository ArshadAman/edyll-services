export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePillar {
  id: string;
  title: string;
  summary: string;
  capabilities: string[];
  outcomeMetric: string;
  iconName: "cloud" | "cpu" | "code" | "shield" | "layers" | "activity";
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  headline: string;
  overview: string;
  deliverables: string[];
  stack: string[];
  idealFor: string[];
  timeline: string;
  faqs: ServiceFaq[];
}

export const servicePillars: ServicePillar[] = [
  {
    id: "mvp-design-build",
    title: "MVP Design & Build",
    summary:
      "Turn a rough idea or spec into a live, revenue-ready product. We scope what matters for v1, build fast, and launch in weeks—not quarters.",
    capabilities: ["Product Scoping", "Full-Stack Build", "Production Launch"],
    outcomeMetric: "4–6 weeks to launch",
    iconName: "layers",
    seoTitle: "MVP Design & Build Services | Ship in 4–6 Weeks | Edyll Services",
    seoDescription:
      "Go from idea or Notion spec to a live, production-ready MVP in 4–6 weeks. Clean code, full IP ownership, and weekly staging demos.",
    keywords: ["MVP development", "build MVP fast", "startup software development", "MVP agency"],
    headline: "Go from idea to live paying users in 4–6 weeks.",
    overview:
      "Most MVPs stall because teams try to build v3 features before testing v1 with a single customer. Edyll scopes the leanest valuable product, designs clickable flows in Week 1, ships a staging link in Week 2, and launches cleanly to production with real auth, database, and billing.",
    deliverables: [
      "Prioritized v1 scope & user-flow blueprint",
      "Responsive UI design system & clickable prototype",
      "Full-stack web or mobile application in clean TypeScript",
      "Auth, database, payments & email notifications wired end-to-end",
      "Production deployment, custom domain SSL & analytics",
      "100% source code transfer in your GitHub organization",
    ],
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Stripe", "Cloudflare"],
    idealFor: [
      "Pre-seed & seed founders validating a new product",
      "Non-technical operators replacing manual workflows",
      "Teams needing an investor-ready live demo on a deadline",
    ],
    timeline: "4–6 weeks from kickoff to production launch",
    faqs: [
      {
        question: "How fast can we see something working?",
        answer:
          "You receive a clickable UI flow in Week 1 and your first live staging URL running real code in Week 2.",
      },
      {
        question: "Do I own 100% of the code and IP?",
        answer:
          "Yes. Every commit lives inside your GitHub repository and deploys directly to your cloud account from day one.",
      },
      {
        question: "Will the MVP need a rewrite when we scale?",
        answer:
          "No. We build on clean TypeScript, Next.js/React, and Postgres so you can keep adding v2 features directly on the same codebase.",
      },
    ],
  },
  {
    id: "web-saas-platforms",
    title: "Custom Web & SaaS Platforms",
    summary:
      "Modern, responsive web apps and multi-tenant SaaS products engineered with user authentication, subscriptions, admin panels, and fast APIs.",
    capabilities: ["Next.js & React", "Stripe Billing", "Role-Based Dashboards"],
    outcomeMetric: "Built for real traffic",
    iconName: "code",
    seoTitle: "Custom Web & SaaS Development | Edyll Services",
    seoDescription:
      "Build scalable multi-tenant SaaS platforms and custom web applications with authentication, Stripe billing, dashboards, and fast APIs.",
    keywords: ["SaaS development", "custom web application", "Next.js agency", "multi-tenant SaaS"],
    headline: "Multi-tenant SaaS engineered for revenue and reliability.",
    overview:
      "We architect and ship custom web platforms designed for real B2B and B2C usage—complete with tenant isolation, role-based access control, subscription billing webhooks, audit trails, and snappy responsive dashboards.",
    deliverables: [
      "Multi-tenant workspace & organization management",
      "Role-based access control (Admin, Member, Viewer)",
      "Stripe / Razorpay subscriptions, trials & invoice webhooks",
      "Searchable data tables, filters & CSV/PDF exports",
      "Internal super-admin panel & usage monitoring",
      "SEO-ready marketing pages paired with your app",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma / Drizzle", "Redis", "Stripe"],
    idealFor: [
      "Founders launching subscription B2B or B2C SaaS",
      "Businesses replacing spreadsheets with a unified portal",
      "Teams rebuilding slow legacy web apps",
    ],
    timeline: "5–8 weeks depending on integrations and roles",
    faqs: [
      {
        question: "Can you integrate Stripe or Razorpay billing?",
        answer:
          "Yes—we handle checkout sessions, plan upgrades/downgrades, webhook signature verification, and seat-based limits end-to-end.",
      },
      {
        question: "Do you build responsive mobile web views too?",
        answer:
          "Every screen is engineered mobile-first and tested across 320px phones, tablets, laptops, and widescreen monitors.",
      },
    ],
  },
  {
    id: "mobile-apps",
    title: "Mobile App Development",
    summary:
      "Native-feeling iOS and Android apps shipped from a single maintainable codebase—complete with push notifications, offline states, and store submission.",
    capabilities: ["React Native / Expo", "iOS & Android", "App Store Launch"],
    outcomeMetric: "1 codebase, 2 platforms",
    iconName: "activity",
    seoTitle: "Mobile App Development (iOS & Android) | Edyll Services",
    seoDescription:
      "Ship native-feeling iOS and Android apps faster with React Native and Expo. Push notifications, smooth UX, and App Store/Play Store launch included.",
    keywords: ["mobile app development", "React Native agency", "Expo app development", "iOS Android MVP"],
    headline: "Ship iOS and Android together from one clean codebase.",
    overview:
      "Building two separate native teams doubles cost and slows iteration. We use React Native and Expo to ship fast, fluid mobile apps for both iOS and Android—sharing business logic, types, and API layers with your web backend.",
    deliverables: [
      "iOS & Android builds via React Native / Expo",
      "Auth, biometrics, push notifications & deep linking",
      "Smooth loading, empty, error & offline-safe states",
      "Backend REST/API layer & real-time sync",
      "TestFlight & Google Play internal testing setup",
      "Store listing guidance & production submission support",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Node.js", "PostgreSQL", "Firebase"],
    idealFor: [
      "Consumer apps & on-demand marketplace founders",
      "Field-service, logistics & delivery operations",
      "Web SaaS teams expanding to mobile companions",
    ],
    timeline: "5–8 weeks to beta / store submission",
    faqs: [
      {
        question: "Will the app work on both iPhone and Android?",
        answer:
          "Yes. React Native lets us deliver true native navigation and performance on both iOS and Android from a single codebase.",
      },
      {
        question: "Do you handle TestFlight and Play Store builds?",
        answer:
          "Yes. We configure Expo EAS builds so you can install test versions directly on your phone every week.",
      },
    ],
  },
  {
    id: "ai-features",
    title: "AI Features & Automation",
    summary:
      "Embed practical AI directly inside your software—smart search, document intake, workflow automation, and chat assistants wired to your real data.",
    capabilities: ["AI Copilots", "Document Parsing", "API Automation"],
    outcomeMetric: "Real user time saved",
    iconName: "cpu",
    seoTitle: "AI Features & Workflow Automation for Software | Edyll Services",
    seoDescription:
      "Add practical AI features to your app or MVP: document extraction, semantic search, copilots, and reliable LLM workflow automation.",
    keywords: ["AI feature development", "LLM integration", "AI MVP development", "workflow automation"],
    headline: "Practical AI wired to your real product and data.",
    overview:
      "Skip fragile prompt demos. We build production AI features with strict schema validation, retries, source citations, cost controls, and human-in-the-loop review so your users actually trust the output.",
    deliverables: [
      "Structured document & PDF extraction pipelines",
      "Private RAG search & citation-backed assistants",
      "Automated email, ticket & CRM routing workflows",
      "Token-usage logging, rate limits & fallback handling",
      "Clean review UI for human approval & overrides",
    ],
    stack: ["TypeScript", "Python", "FastAPI", "OpenAI / Gemini API", "pgvector", "Redis"],
    idealFor: [
      "SaaS products adding AI automation as a paid tier",
      "Operations teams drowning in manual PDF/data entry",
      "AI-native startups launching their first commercial tool",
    ],
    timeline: "2–5 weeks depending on data sources",
    faqs: [
      {
        question: "Is our customer data used to train external models?",
        answer:
          "No. We integrate via zero-training enterprise API endpoints and keep your application data isolated in your own database.",
      },
      {
        question: "How do you prevent AI hallucinations from breaking workflows?",
        answer:
          "We enforce strict JSON schemas, source citations, confidence checks, and fallback states before writing extracted data to your database.",
      },
    ],
  },
  {
    id: "ui-ux-prototyping",
    title: "Product UI/UX & Prototyping",
    summary:
      "Clean, intuitive interfaces and interactive prototypes designed to win early customers, close investor demos, and eliminate guesswork before engineering starts.",
    capabilities: ["User Flows", "Interactive Mockups", "Design Systems"],
    outcomeMetric: "Demo-ready in days",
    iconName: "shield",
    seoTitle: "Product UI/UX Design & Interactive Prototyping | Edyll Services",
    seoDescription:
      "Validate your software idea fast with sharp UI/UX design, user flows, and clickable interactive prototypes before committing full build budget.",
    keywords: ["MVP UI UX design", "interactive prototype", "SaaS design system", "product design agency"],
    headline: "Validate the experience before you pay for full engineering.",
    overview:
      "Great software feels effortless on the very first click. We map your core user journeys, eliminate unnecessary screens, and deliver sharp, accessible, developer-ready interfaces that turn skeptical prospects into early adopters.",
    deliverables: [
      "Core user journey & screen architecture map",
      "High-contrast responsive UI screens (mobile & desktop)",
      "Clickable prototype for user testing or investor pitches",
      "Reusable component tokens (colors, spacing, typography)",
      "Accessible WCAG-aligned contrast & touch targets",
    ],
    stack: ["Figma", "Tailwind CSS", "Design Tokens", "Interactive React Prototypes"],
    idealFor: [
      "Founders pitching pre-seed investors or pilot customers",
      "Existing apps needing a sharper, non-generic redesign",
      "Engineering teams needing developer-ready specs",
    ],
    timeline: "1–2 weeks to clickable prototype",
    faqs: [
      {
        question: "Can we transition directly from prototype to build?",
        answer:
          "Yes. Because our designers and engineers work side by side, every component is already scoped for fast implementation.",
      },
    ],
  },
  {
    id: "launch-hosting-scale",
    title: "Launch, Hosting & Iteration",
    summary:
      "We don't disappear after launch. Get rock-solid cloud hosting, analytics, bug fixes, and rapid v2 feature sprints as your user base grows.",
    capabilities: ["Cloudflare / AWS", "CI/CD Pipelines", "Ongoing Sprints"],
    outcomeMetric: "Weekly ship cadence",
    iconName: "cloud",
    seoTitle: "Software Launch, Cloud Hosting & Iteration Sprints | Edyll Services",
    seoDescription:
      "Deploy confidently on Cloudflare or AWS with CI/CD pipelines, monitoring, SSL, bug fixes, and ongoing weekly feature sprints.",
    keywords: ["Cloudflare deployment", "Next.js hosting", "software maintenance sprints", "post-launch engineering"],
    headline: "Clean launches and rapid iteration after day one.",
    overview:
      "Shipping v1 is the starting line. We set up automated deployments, custom domains, SSL, error alerts, and performance monitoring—then stay available for focused weekly feature sprints as real customer feedback rolls in.",
    deliverables: [
      "Production hosting setup (Cloudflare Workers / AWS / Vercel)",
      "Automated CI/CD & preview deployments per pull request",
      "Custom domain DNS, SSL & transactional email setup",
      "Error monitoring, uptime checks & core analytics",
      "Flexible post-launch v2 feature & bug-fix sprints",
    ],
    stack: ["Cloudflare Workers", "AWS", "GitHub Actions", "OpenTelemetry", "Resend"],
    idealFor: [
      "Post-MVP founders turning beta feedback into paid features",
      "Businesses needing reliable deployment & DevOps setup",
      "Teams without a dedicated full-time DevOps engineer",
    ],
    timeline: "Ongoing weekly or monthly sprint cadence",
    faqs: [
      {
        question: "Do you lock us into a long-term retainer?",
        answer:
          "Never. You can pause after launch, bring your own engineers into the clean repo, or continue with flexible sprint blocks.",
      },
    ],
  },
];
