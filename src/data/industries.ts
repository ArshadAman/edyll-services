export interface IndustryFaq {
  question: string;
  answer: string;
}

export interface IndustryPage {
  slug: string;
  name: string;
  shortLabel: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  headline: string;
  overview: string;
  painPoints: string[];
  mvpScope: string[];
  stack: string[];
  timeline: string;
  faqs: IndustryFaq[];
}

export const industries: IndustryPage[] = [
  {
    slug: "fintech-banking-mvp",
    name: "FinTech & Payments Software",
    shortLabel: "FinTech",
    seoTitle: "FinTech MVP & Payments Software Development | Edyll Services",
    seoDescription:
      "Build secure FinTech MVPs, payment workflows, wallets, and billing dashboards with audit-ready architecture and clean APIs.",
    keywords: ["fintech MVP development", "payments software", "billing SaaS build"],
    headline: "Ship secure FinTech MVPs built for auditability and trust.",
    overview:
      "Financial products cannot afford sloppy webhook handling or fragile ledger math. We build clean, traceable FinTech MVPs with idempotent payment flows, role-based approvals, and clear customer statements.",
    painPoints: [
      "Duplicate charges or out-of-sync subscription states from naive webhooks",
      "Slow bank/PSP onboarding delayed by missing security documentation",
      "Cluttered transaction UIs that erode buyer trust on day one",
    ],
    mvpScope: [
      "Account onboarding, KYC-ready fields & role permissions",
      "Stripe / Razorpay checkout, payout & idempotent webhook engine",
      "Audit-logged transaction ledger & downloadable PDF receipts",
      "Admin risk review & manual reconciliation dashboard",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Cloudflare"],
    timeline: "5–7 weeks to launch",
    faqs: [
      {
        question: "How do you prevent double-billing or missed webhooks?",
        answer:
          "Every payment event is verified by cryptographic signature, stored with an idempotency key, and processed inside atomic database transactions.",
      },
      {
        question: "Do you store raw card details on our servers?",
        answer:
          "Never. We use PCI-compliant hosted fields via Stripe or Razorpay so card data never touches your application database.",
      },
    ],
  },
  {
    slug: "healthcare-healthtech-software",
    name: "Healthcare & Clinic Platforms",
    shortLabel: "HealthTech",
    seoTitle: "Healthcare & Clinic MVP Software Development | Edyll Services",
    seoDescription:
      "Build patient scheduling apps, clinic portals, intake forms, and care-team dashboards designed for clarity, speed, and privacy.",
    keywords: ["healthtech MVP", "clinic scheduling software", "patient portal development"],
    headline: "Calm, reliable software for clinics, patients, and care teams.",
    overview:
      "Healthcare teams waste hours on phone tags, paper intake forms, and disconnected calendars. We design and ship intuitive scheduling, intake, and follow-up platforms that staff actually enjoy using.",
    painPoints: [
      "Missed appointments from manual WhatsApp or phone reminders",
      "Fragmented patient intake PDFs re-typed manually into records",
      "Confusing portals that frustrate older or mobile-first patients",
    ],
    mvpScope: [
      "Patient booking & mobile-friendly digital intake flows",
      "Practitioner schedule board & automated reminders",
      "Role-based access separating front-desk, doctor & admin views",
      "Audit trails & encrypted data storage defaults",
    ],
    stack: ["Next.js", "React Native", "PostgreSQL", "TypeScript", "Resend"],
    timeline: "4–6 weeks to launch",
    faqs: [
      {
        question: "Can patients book smoothly from their phones?",
        answer:
          "Yes. Every intake and booking step is engineered mobile-first with large touch targets and fast loading.",
      },
      {
        question: "Can you add automated appointment reminders?",
        answer:
          "Yes—we wire email, SMS, or WhatsApp-ready reminder triggers into your booking pipeline.",
      },
    ],
  },
  {
    slug: "ecommerce-marketplace-builds",
    name: "E-Commerce & Marketplaces",
    shortLabel: "Marketplaces",
    seoTitle: "Custom Marketplace & E-Commerce MVP Development | Edyll Services",
    seoDescription:
      "Launch multi-vendor marketplaces, B2B wholesale portals, and custom checkout experiences that off-the-shelf templates can't handle.",
    keywords: ["marketplace MVP development", "multi-vendor platform", "custom ecommerce"],
    headline: "Custom marketplaces built for real catalogs and payouts.",
    overview:
      "When your business needs custom wholesale tiers, vendor onboarding, quote requests, or split payouts, Shopify templates hit a wall fast. We ship fast, SEO-ready marketplaces tailored to your exact transaction model.",
    painPoints: [
      "Rigid templates that block custom vendor commissions or B2B pricing",
      "Slow catalog filtering on large SKU lists",
      "Manual payout tracking between buyers, sellers, and platform fees",
    ],
    mvpScope: [
      "Fast searchable catalog with multi-facet filtering",
      "Vendor signup, listing approval & inventory portal",
      "Split-payout checkout (Stripe Connect) & order tracking",
      "SEO-friendly product & category landing pages",
    ],
    stack: ["Next.js", "PostgreSQL", "Stripe Connect", "Tailwind", "Cloudflare"],
    timeline: "5–7 weeks to launch",
    faqs: [
      {
        question: "Can vendors manage their own listings and orders?",
        answer:
          "Yes. Each vendor receives a dedicated dashboard scoped strictly to their own products, orders, and payouts.",
      },
    ],
  },
  {
    slug: "edtech-learning-platforms",
    name: "EdTech & Course Platforms",
    shortLabel: "EdTech",
    seoTitle: "EdTech & LMS MVP Software Development | Edyll Services",
    seoDescription:
      "Build cohort learning portals, interactive quiz apps, student dashboards, and subscription LMS platforms ready for real learners.",
    keywords: ["edtech MVP development", "custom LMS build", "course platform software"],
    headline: "Engaging learning platforms students actually finish.",
    overview:
      "From cohort-based courses to interactive exam prep apps, we build fast, distraction-free EdTech products with progress tracking, gated video/lessons, assessments, and automated certificates.",
    painPoints: [
      "Generic LMS platforms with clunky mobile UX and high per-seat fees",
      "No custom quiz, streak, or cohort accountability logic",
      "Manual enrollment checks across payment sheets and video links",
    ],
    mvpScope: [
      "Student dashboard with lesson progress & bookmarking",
      "Instructor CMS for modules, quizzes & drip scheduling",
      "Subscription or one-time cohort checkout access control",
      "Automated completion tracking & certificate generation",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Cloudflare"],
    timeline: "4–6 weeks to launch",
    faqs: [
      {
        question: "Can we protect paid video and lesson content?",
        answer:
          "Yes—all lesson APIs verify active enrollment and subscription status server-side before returning gated media URLs.",
      },
    ],
  },
  {
    slug: "logistics-fleet-software",
    name: "Logistics & Field-Service Ops",
    shortLabel: "Logistics",
    seoTitle: "Logistics & Field-Service App Development | Edyll Services",
    seoDescription:
      "Replace phone calls and spreadsheets with custom dispatch dashboards, driver mobile apps, and real-time job tracking.",
    keywords: ["logistics software MVP", "field service app", "dispatch dashboard build"],
    headline: "Real-time dispatch and field apps without the chaos.",
    overview:
      "Dispatch teams lose money when job updates live in group chats and paper receipts. We build unified web dispatch boards paired with fast mobile apps for technicians, drivers, and end customers.",
    painPoints: [
      "Zero live visibility into job status between office and field",
      "Delayed proof-of-delivery photos and paper invoice chasing",
      "Missed SLAs from manual route and technician assignments",
    ],
    mvpScope: [
      "Web dispatch console with job status & assignment board",
      "Mobile technician/driver app (React Native / Expo)",
      "Photo proof-of-delivery, digital signature & status alerts",
      "Automated invoice trigger upon job completion",
    ],
    stack: ["React Native", "Expo", "Next.js", "Node.js", "PostgreSQL"],
    timeline: "5–7 weeks to launch",
    faqs: [
      {
        question: "Do field apps handle spotty mobile internet?",
        answer:
          "Yes—we design optimistic UI states, clear retry queues, and compact payloads so field updates don't silently vanish.",
      },
    ],
  },
  {
    slug: "real-estate-proptech-apps",
    name: "Real Estate & PropTech Portals",
    shortLabel: "PropTech",
    seoTitle: "PropTech & Real Estate MVP Development | Edyll Services",
    seoDescription:
      "Ship property listing portals, tenant maintenance apps, broker CRMs, and automated lead-capture tools tailored to real estate.",
    keywords: ["proptech MVP development", "real estate portal", "property management SaaS"],
    headline: "Modern property portals that convert leads and cut admin work.",
    overview:
      "Whether you're launching a curated listing marketplace or a tenant-management SaaS, we build snappy search experiences, agent pipelines, and automated maintenance workflows.",
    painPoints: [
      "Slow, outdated listing sites that leak mobile buyers",
      "Leads scattered across email, portals, and personal phones",
      "Manual rent reminders and maintenance ticket tracking",
    ],
    mvpScope: [
      "SEO-indexed property search with map & filter views",
      "Lead capture CRM & tour-scheduling calendar",
      "Owner / tenant portal for documents & ticket updates",
      "Automated inquiry alerts & follow-up workflows",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Cloudflare", "Resend"],
    timeline: "4–6 weeks to launch",
    faqs: [
      {
        question: "Will property listing pages rank well in Google?",
        answer:
          "Yes—every listing uses server-rendered metadata, clean slugs, structured breadcrumbs, and fast edge delivery.",
      },
    ],
  },
  {
    slug: "hr-recruiting-saas",
    name: "HR, ATS & Recruiting SaaS",
    shortLabel: "HR & ATS",
    seoTitle: "HR & Recruiting SaaS MVP Development | Edyll Services",
    seoDescription:
      "Build applicant tracking systems, candidate pipelines, AI resume screening tools, and onboarding portals cleanly and fast.",
    keywords: ["HR SaaS MVP", "ATS software development", "recruiting platform build"],
    headline: "Hiring pipelines and HR tools built around your workflow.",
    overview:
      "Generic HR suites force growing teams into rigid workflows. We build focused ATS boards, candidate intake flows, interview scheduling, and optional AI resume triage tools.",
    painPoints: [
      "Hiring managers losing strong candidates in cluttered email threads",
      "Manual screening across hundreds of repetitive PDF resumes",
      "Disconnected onboarding checklists across Slack, email & docs",
    ],
    mvpScope: [
      "Public job board & mobile-friendly application flow",
      "Kanban candidate pipeline with notes & stage emails",
      "Optional AI resume parsing & structured scoring",
      "Role-scoped workspace for recruiters & hiring managers",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "LLM API", "Resend"],
    timeline: "4–6 weeks to launch",
    faqs: [
      {
        question: "Can we include AI resume screening safely?",
        answer:
          "Yes—we design AI strictly as a structured assistant that summarizes experience and highlights match criteria for human review.",
      },
    ],
  },
  {
    slug: "creator-media-platforms",
    name: "Creator Economy & Membership Apps",
    shortLabel: "Creator Apps",
    seoTitle: "Creator & Membership Platform Development | Edyll Services",
    seoDescription:
      "Launch branded membership sites, paid newsletter portals, creator analytics dashboards, and subscription apps you fully own.",
    keywords: ["creator platform MVP", "membership SaaS", "subscription app development"],
    headline: "Own your audience, subscriptions, and platform margin.",
    overview:
      "Stop giving away unnecessary marketplace cuts. We build branded membership hubs, paid content portals, and creator analytics dashboards wired directly to your own Stripe account.",
    painPoints: [
      "High platform commissions eating into recurring creator revenue",
      "Zero ownership over member UX, brand feel, or data export",
      "Fragmented tools stitched together with fragile no-code zaps",
    ],
    mvpScope: [
      "Branded member portal with tiered paywall access",
      "Stripe recurring billing, annual plans & trial flows",
      "Creator dashboard for revenue, churn & active members",
      "Fast SEO landing pages & newsletter capture",
    ],
    stack: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Cloudflare"],
    timeline: "4–5 weeks to launch",
    faqs: [
      {
        question: "Can I migrate existing subscribers later?",
        answer:
          "Yes—we design clean member import schemas and Stripe customer mapping from day one.",
      },
    ],
  },
];
