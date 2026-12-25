export interface SolutionFaq {
  question: string;
  answer: string;
}

export interface SolutionPage {
  slug: string;
  title: string;
  shortLabel: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  headline: string;
  problem: string;
  steps: string[];
  deliverables: string[];
  timeline: string;
  faqs: SolutionFaq[];
}

export const solutions: SolutionPage[] = [
  {
    slug: "startup-mvp-in-30-days",
    title: "Ship a Startup MVP in 30 Days",
    shortLabel: "30-Day MVP",
    seoTitle: "Ship a Startup MVP in 30 Days | Edyll Services",
    seoDescription:
      "Go from idea to live, user-ready startup MVP in 30 days with fixed weekly milestones, clean code, and 100% IP ownership.",
    keywords: ["30 day MVP", "startup MVP launch", "build MVP in a month"],
    headline: "From raw idea to live URL in 30 focused days.",
    problem:
      "Endless planning docs and slow hiring kill momentum before a single user tries your product. You need a focused v1 live quickly—without building throwaway spaghetti code.",
    steps: [
      "Week 1: Cut scope to the core user loop & approve clickable UI flows.",
      "Week 2: Build core screens, database schema & deploy live staging URL.",
      "Week 3: Wire authentication, payments, emails & key integrations.",
      "Week 4: Mobile/desktop QA, custom domain SSL, analytics & launch.",
    ],
    deliverables: [
      "Live production web app in your cloud account",
      "Full GitHub repo & documentation ownership",
      "Working auth, database & billing ready for real users",
    ],
    timeline: "4 weeks (30 days)",
    faqs: [
      {
        question: "What if I only have a rough idea on a voice note or doc?",
        answer:
          "That's totally fine. Week 1 exists specifically to turn your rough concept into a crisp, buildable spec.",
      },
    ],
  },
  {
    slug: "replace-spreadsheets-with-software",
    title: "Replace Spreadsheets With Custom Software",
    shortLabel: "Replace Sheets",
    seoTitle: "Replace Spreadsheets With Custom Software | Edyll Services",
    seoDescription:
      "Turn fragile Excel and Google Sheets workflows into a fast, secure, role-based web application your whole team can trust.",
    keywords: ["replace spreadsheets with web app", "custom operations software", "internal portal"],
    headline: "Outgrow fragile spreadsheets without overbuying bloated ERPs.",
    problem:
      "When critical business orders, approvals, and billing live across 12 linked sheets, one accidental delete breaks everything and nobody knows which tab is current.",
    steps: [
      "Audit your existing sheet columns, formulas & manual bottlenecks.",
      "Design a clean database schema & simple role-based screens.",
      "Import existing data cleanly with automated validation rules.",
      "Train your team & deploy automated notifications/exports.",
    ],
    deliverables: [
      "Role-based web portal with search, filters & audit history",
      "One-click CSV/PDF reports & status notifications",
      "Clean data migration from your existing sheets",
    ],
    timeline: "3–5 weeks",
    faqs: [
      {
        question: "Can our team still export data to Excel/CSV?",
        answer:
          "Yes—every list view supports clean CSV/Excel exports whenever finance or leadership needs a snapshot.",
      },
    ],
  },
  {
    slug: "add-ai-to-existing-saas",
    title: "Add AI Features to Your Existing SaaS",
    shortLabel: "Add AI to SaaS",
    seoTitle: "Add Practical AI Features to Your SaaS | Edyll Services",
    seoDescription:
      "Ship reliable AI copilots, document extraction, smart search, and workflow automation directly inside your existing product.",
    keywords: ["add AI to SaaS", "LLM feature integration", "AI product engineering"],
    headline: "Ship AI features customers actually pay extra for.",
    problem:
      "Generic chatbots rarely solve real user problems—and fragile prompts break in production. We wire structured, reliable AI directly into your existing product workflows.",
    steps: [
      "Identify the highest-ROI manual task inside your app.",
      "Build secure server-side LLM endpoints with schema validation.",
      "Design clean review, citation & fallback UX for users.",
      "Add token cost tracking, rate limits & production monitoring.",
    ],
    deliverables: [
      "Production AI endpoint integrated with your current backend",
      "Cost-controlled prompt & model routing configuration",
      "Polished user-facing AI UI with clear loading/error states",
    ],
    timeline: "2–4 weeks",
    faqs: [
      {
        question: "Can you integrate into our existing React/Node/Python app?",
        answer:
          "Yes—we work cleanly inside your existing repository without forcing a rewrite.",
      },
    ],
  },
  {
    slug: "internal-tools-admin-portals",
    title: "Internal Tools & Admin Portals",
    shortLabel: "Internal Tools",
    seoTitle: "Custom Internal Tools & Admin Portals | Edyll Services",
    seoDescription:
      "Build fast, secure internal dashboards, approval tools, and customer ops portals tailored to how your team actually works.",
    keywords: ["custom admin portal", "internal tool development", "operations dashboard"],
    headline: "Give your ops team software that speeds them up.",
    problem:
      "Engineers shouldn't waste sprint cycles manually editing database rows for support or sales. We build clean internal portals with permissions and audit trails.",
    steps: [
      "Map your core ops actions, approvals & read/write roles.",
      "Build fast searchable tables, detail drawers & action forms.",
      "Connect securely to your existing database & internal APIs.",
      "Ship with role permissions & activity logging.",
    ],
    deliverables: [
      "Secure internal web app behind auth/SSO",
      "Granular permissions (Support, Ops, Finance, Admin)",
      "Full action audit trail & error handling",
    ],
    timeline: "3–4 weeks",
    faqs: [
      {
        question: "How fast can we ship an internal ops dashboard?",
        answer:
          "Focused internal tools typically launch in 3 weeks with live team testing in Week 2.",
      },
    ],
  },
  {
    slug: "investor-demo-prototype",
    title: "Investor-Ready Demo & Clickable Prototype",
    shortLabel: "Investor Demo",
    seoTitle: "Investor-Ready Prototype & Live Demo Builds | Edyll Services",
    seoDescription:
      "Walk into your next investor pitch or enterprise pilot with a sharp, clickable interactive product prototype built in 1–2 weeks.",
    keywords: ["investor demo prototype", "clickable MVP prototype", "pitch deck product demo"],
    headline: "Show investors a working product—not just static slides.",
    problem:
      "Slide decks ask investors to imagine your product. A crisp, clickable demo running in a real browser makes your vision tangible and builds instant conviction.",
    steps: [
      "Focus strictly on the 3–5 hero screens that tell your story.",
      "Design sharp, non-generic UI matching your brand identity.",
      "Build an interactive clickable prototype with realistic flows.",
      "Deploy to a shareable live URL ready for live screen-share.",
    ],
    deliverables: [
      "Live shareable URL working on desktop & phone",
      "Interactive key user flows with realistic sample data",
      "Reusable components ready to power the full MVP build",
    ],
    timeline: "1–2 weeks",
    faqs: [
      {
        question: "Will this work carry forward if we build the full MVP?",
        answer:
          "Yes—we build interactive prototypes with real React/Tailwind components so nothing is wasted.",
      },
    ],
  },
  {
    slug: "legacy-app-redesign",
    title: "Redesign & Rebuild Slow Web Apps",
    shortLabel: "App Redesign",
    seoTitle: "Web App Redesign & Modernization | Edyll Services",
    seoDescription:
      "Turn slow, outdated web software into a fast, modern, mobile-friendly product without losing your existing users or data.",
    keywords: ["web app redesign", "legacy app rebuild", "modernize SaaS UI"],
    headline: "Modernize slow, dated software without breaking your business.",
    problem:
      "Outdated UIs and sluggish load times cost you signups, inflate support tickets, and make prospects assume your product is abandoned.",
    steps: [
      "Audit current UX bottlenecks, slow pages & mobile defects.",
      "Design a sharp, high-contrast modern interface system.",
      "Rebuild incrementally with clean API compatibility & zero downtime.",
      "Migrate users smoothly & monitor performance post-launch.",
    ],
    deliverables: [
      "Modern mobile-first UI & unified component system",
      "Fast page loads & improved Core Web Vitals",
      "Zero-data-loss transition plan",
    ],
    timeline: "4–8 weeks",
    faqs: [
      {
        question: "Can we keep our existing database and users?",
        answer:
          "Yes—we routinely modernize frontends and APIs directly on top of existing databases and user accounts.",
      },
    ],
  },
];
