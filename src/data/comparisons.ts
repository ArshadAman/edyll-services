export interface ComparisonRow {
  dimension: string;
  other: string;
  edyll: string;
}

export interface ComparisonPage {
  slug: string;
  title: string;
  otherName: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  headline: string;
  summary: string;
  rows: ComparisonRow[];
  chooseOtherWhen: string[];
  chooseEdyllWhen: string[];
}

export const comparisons: ComparisonPage[] = [
  {
    slug: "edyll-vs-freelancers",
    title: "Edyll Services vs. Hiring Freelancers",
    otherName: "Freelancers",
    seoTitle: "Edyll Services vs Freelancers for MVP Development",
    seoDescription:
      "Compare building your software MVP with individual freelancers versus a coordinated Edyll Services build pod across speed, reliability, and ownership.",
    keywords: ["MVP agency vs freelancer", "hire developer for MVP", "Edyll vs freelancers"],
    headline: "Coordinated engineering vs. single-person risk.",
    summary:
      "Great freelancers exist—but managing separate UI, backend, and DevOps contractors yourself turns you into a full-time project manager.",
    rows: [
      {
        dimension: "Coordination",
        other: "You manage handoffs between designer, frontend & backend",
        edyll: "One cohesive build pod handling design, code & launch together",
      },
      {
        dimension: "Bus Factor / Reliability",
        other: "If one contractor disappears, the entire build freezes",
        edyll: "Shared repo, documented code & continuous team accountability",
      },
      {
        dimension: "Time to Launch",
        other: "Often slips while stitching mismatched code together",
        edyll: "Weekly Friday staging demos & locked MVP milestones",
      },
      {
        dimension: "Code Ownership",
        other: "Varies—often scattered across personal accounts",
        edyll: "100% in your GitHub org & cloud account from Day 1",
      },
    ],
    chooseOtherWhen: [
      "You need a single tiny bug fix or isolated 4-hour tweak.",
      "You already have a technical co-founder managing contractors full time.",
    ],
    chooseEdyllWhen: [
      "You want one accountable partner to take an idea from spec to live users.",
      "You need design, frontend, backend, payments & hosting aligned cleanly.",
    ],
  },
  {
    slug: "edyll-vs-traditional-agencies",
    title: "Edyll Services vs. Traditional Agencies",
    otherName: "Traditional Agencies",
    seoTitle: "Edyll Services vs Traditional Software Agencies",
    seoDescription:
      "See why founders choose lean Edyll build pods over slow, high-overhead traditional software agencies for MVP launches.",
    keywords: ["lean MVP studio vs agency", "software agency comparison", "Edyll vs agencies"],
    headline: "Direct builder access vs. layers of account management.",
    summary:
      "Traditional agencies price in glossy offices, sales teams, and months of paid discovery slides before a single feature goes live.",
    rows: [
      {
        dimension: "Communication",
        other: "Filtered through non-technical account managers",
        edyll: "Direct Slack or WhatsApp with the engineers building your app",
      },
      {
        dimension: "Discovery Phase",
        other: "4–6 weeks of slide decks before coding begins",
        edyll: "Week 1 clickable flows, Week 2 live staging URL",
      },
      {
        dimension: "Pricing Structure",
        other: "Heavy retainers & expensive change-order markups",
        edyll: "Clear fixed MVP scope locked before kickoff",
      },
      {
        dimension: "Speed of Iteration",
        other: "Slow ticket queues & formal approvals for small tweaks",
        edyll: "Fast weekly shipping cycles aligned with user feedback",
      },
    ],
    chooseOtherWhen: [
      "You are a Fortune 500 enterprise running a multi-year procurement RFP.",
      "You need 40+ full-time seats staffed across legacy systems.",
    ],
    chooseEdyllWhen: [
      "You want senior product execution and a live MVP in 4–6 weeks.",
      "You value direct communication and zero overhead bloat.",
    ],
  },
  {
    slug: "edyll-vs-in-house-hiring",
    title: "Edyll Services vs. Hiring In-House First",
    otherName: "In-House Hiring",
    seoTitle: "Edyll Services vs Hiring In-House Developers for MVP",
    seoDescription:
      "Should you hire full-time engineers before launching your MVP or partner with a build pod first? Honest side-by-side breakdown.",
    keywords: ["outsource MVP vs hire in-house", "startup hiring vs build pod", "MVP speed"],
    headline: "Launch your v1 while keeping full-time runway flexible.",
    summary:
      "Hiring a strong full-stack engineer takes 2–4 months plus salaries, benefits, and equity—before you even know if customers will pay for v1.",
    rows: [
      {
        dimension: "Time to First Commit",
        other: "8–16 weeks of sourcing, interviews & notice periods",
        edyll: "Kickoff inside days, live staging link in Week 2",
      },
      {
        dimension: "Upfront Commitment",
        other: "Long-term payroll, benefits, hardware & equity dilution",
        edyll: "Focused MVP engagement you can pause or scale anytime",
      },
      {
        dimension: "Skill Breadth",
        other: "Hard to find one hire strong in UI/UX, backend, AI & cloud",
        edyll: "Instant access to full-stack, mobile, UI & deployment expertise",
      },
      {
        dimension: "Post-Launch Transition",
        other: "Already in-house (good once product-market fit is clear)",
        edyll: "Clean documented repo ready to hand to your future team",
      },
    ],
    chooseOtherWhen: [
      "You already have live revenue, product-market fit, and 18+ months of runway.",
      "You're building deep proprietary R&D algorithms from scratch.",
    ],
    chooseEdyllWhen: [
      "You want to validate demand and onboard paying users before committing payroll.",
      "You want a clean codebase ready to hand over once you raise or grow.",
    ],
  },
  {
    slug: "edyll-vs-no-code-tools",
    title: "Edyll Services vs. No-Code Tools",
    otherName: "No-Code Platforms",
    seoTitle: "Custom Code MVP vs No-Code Tools | Edyll Services",
    seoDescription:
      "Compare shipping your MVP with custom TypeScript/Next.js code versus Bubble or no-code builders across ownership, speed, and scale.",
    keywords: ["custom code vs no-code MVP", "Bubble alternative", "scalable MVP"],
    headline: "No ceiling, no lock-in, no painful v2 rewrite.",
    summary:
      "No-code tools are great for quick surveys or waitlists—but complex permissions, custom UX, billing edge cases, and ownership limits force expensive rewrites fast.",
    rows: [
      {
        dimension: "Ownership & Portability",
        other: "Locked inside the platform vendor's proprietary hosting",
        edyll: "100% standard TypeScript, React & Postgres you own forever",
      },
      {
        dimension: "Performance & SEO",
        other: "Heavy client bundles & weak SEO control on dynamic pages",
        edyll: "Edge-rendered Next.js with fast load times & full SEO control",
      },
      {
        dimension: "Custom Logic & AI",
        other: "Hits walls on complex workflows, webhooks & multi-tenant roles",
        edyll: "Unlimited flexibility for APIs, AI pipelines & custom UI",
      },
      {
        dimension: "Long-Term Cost",
        other: "Usage-based vendor pricing spikes sharply as traffic grows",
        edyll: "Runs lean on Cloudflare/AWS with predictable low infra cost",
      },
    ],
    chooseOtherWhen: [
      "You only need a simple waitlist form or weekend smoke-test page.",
      "Your budget is under a few hundred dollars to validate interest.",
    ],
    chooseEdyllWhen: [
      "You're building a real SaaS, marketplace, mobile app, or client-facing tool.",
      "You want to own your IP and scale without rewriting from zero.",
    ],
  },
];
