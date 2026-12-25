export interface GuideSection {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface GuideArticle {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  category: string;
  readTime: string;
  publishedDate: string;
  excerpt: string;
  sections: GuideSection[];
}

export const guides: GuideArticle[] = [
  {
    slug: "how-to-scope-an-mvp-in-4-weeks",
    title: "How to Scope an MVP That Ships in 4 Weeks (Without Cutting Quality)",
    seoTitle: "How to Scope an MVP in 4 Weeks | Founder Guide | Edyll Services",
    seoDescription:
      "A practical framework to cut feature bloat, lock a clear 4-week MVP sprint plan, and launch production-ready software to real users.",
    keywords: ["how to scope an MVP", "4 week MVP plan", "MVP checklist for founders"],
    category: "MVP Strategy",
    readTime: "5 min read",
    publishedDate: "2026-12-22",
    excerpt:
      "The difference between an MVP that launches in 30 days and one that drags on for 6 months comes down to ruthlessly protecting one core user loop.",
    sections: [
      {
        heading: "1. Define one core outcome your user will pay for",
        body: [
          "Most first versions fail because founders try to ship an entire competitor roadmap on day one. Write a single sentence that describes the job your product completes from start to finish.",
          "If a feature does not directly enable that core loop—or unblock charging money—it belongs in v2, not Week 1.",
        ],
        bullets: [
          "Keep: User signup, core workflow, basic dashboard, payment capture.",
          "Defer: Referral programs, dark-mode toggles, complex analytics charts, multi-language packs.",
        ],
      },
      {
        heading: "2. Lock a clickable flow before writing production code",
        body: [
          "Changing a button or step in a wireframe takes two minutes. Changing it after database migrations and API routes are wired takes days. Spend Week 1 confirming every screen and edge case.",
        ],
      },
      {
        heading: "3. Ship to a real staging URL by the end of Week 2",
        body: [
          "Nothing forces clarity like opening your real product on your phone. Weekly Friday demos catch UX friction early and keep your launch date honest.",
        ],
      },
      {
        heading: "4. Build on boring, scalable defaults",
        body: [
          "An MVP should never require a full rewrite the moment you get your first 100 paying customers. TypeScript, Next.js/React, PostgreSQL, and managed auth/billing give you startup speed and long-term durability.",
        ],
      },
    ],
  },
  {
    slug: "mvp-vs-full-product-when-to-build",
    title: "MVP vs. Full Product: Which One Should You Build First?",
    seoTitle: "MVP vs Full Product: What to Build First | Edyll Services",
    seoDescription:
      "Deciding between a lean MVP and a full-featured custom software build? Use this clear decision checklist to protect your budget and launch faster.",
    keywords: ["MVP vs full product", "when to build an MVP", "software product strategy"],
    category: "Product Engineering",
    readTime: "4 min read",
    publishedDate: "2026-12-22",
    excerpt:
      "Building a full v1 too early wastes budget on guesses. Building too thin hurts trust. Here is how to pick the exact right scope.",
    sections: [
      {
        heading: "When a Lean MVP (3–4 Weeks) wins",
        body: [
          "Choose a lean MVP when you are still testing pricing, audience demand, or whether users will switch from their existing spreadsheet or manual process.",
        ],
        bullets: [
          "You need real user feedback within 30 days.",
          "You are pitching early investors or signing first pilot customers.",
          "You want to preserve runway for marketing and v2 iteration.",
        ],
      },
      {
        heading: "When a Full V1 Launch (6–8+ Weeks) makes sense",
        body: [
          "Choose a fuller v1 when you already have validated demand, signed LOIs, or are replacing an existing internal tool that handles live operational volume.",
        ],
        bullets: [
          "Multiple user roles (admin, staff, vendor, customer) are required on day one.",
          "Regulatory, billing, or third-party ERP integrations cannot be skipped.",
        ],
      },
      {
        heading: "The smart middle ground: Production-Grade MVP",
        body: [
          "You don't need to choose between 'ugly prototype' and '6-month enterprise build.' A production-grade MVP gives you clean architecture, sharp UI, and real auth/billing—with a tightly focused feature set.",
        ],
      },
    ],
  },
  {
    slug: "mvp-launch-checklist-before-going-live",
    title: "The Practical MVP Launch Checklist Before You Onboard Real Users",
    seoTitle: "MVP Launch Checklist for Founders & Startups | Edyll Services",
    seoDescription:
      "A step-by-step pre-launch checklist covering mobile UX, payments, error monitoring, SEO metadata, and IP ownership before shipping your MVP.",
    keywords: ["MVP launch checklist", "software launch checklist", "SaaS pre-launch guide"],
    category: "Launch & Scale",
    readTime: "5 min read",
    publishedDate: "2026-12-22",
    excerpt:
      "Before sending your launch link to customers or investors, run through these 12 engineering and UX checks to avoid embarrassing day-one bugs.",
    sections: [
      {
        heading: "Product & Responsive UX Checks",
        body: [
          "Most early users open launch links from their phone—inside WhatsApp, LinkedIn, or email. Always verify mobile ergonomics first.",
        ],
        bullets: [
          "Zero horizontal overflow on 375px mobile screens.",
          "Clear empty states, loading spinners, and friendly error messages on every form.",
          "Working password reset, sign-out, and duplicate-submit protection.",
        ],
      },
      {
        heading: "Billing, Email & Security Basics",
        body: [
          "Test real webhook events before announcing publicly so paid users never hit a broken paywall.",
        ],
        bullets: [
          "Verify payment webhooks in production mode (success, failure, cancellation).",
          "Confirm transactional emails deliver cleanly with SPF/DKIM or verified sender.",
          "Keep all API keys in server-side environment secrets—never in frontend code.",
        ],
      },
      {
        heading: "SEO, Performance & Analytics",
        body: [
          "Give search engines and social shares clean metadata on day one so every link preview looks sharp.",
        ],
        bullets: [
          "Unique title, meta description, canonical URL, and Open Graph image per page.",
          "Auto-generated sitemap.xml, robots.txt, and llms.txt.",
          "Basic analytics tracking signups, demo requests, and core actions.",
        ],
      },
    ],
  },
];
