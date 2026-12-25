export type PortfolioCategory =
  | "All"
  | "Fintech"
  | "SaaS & ERP"
  | "Mobile"
  | "Web3"
  | "Analytics";

export interface CaseStudy {
  id: string;
  title: string;
  industry: string;
  category: Exclude<PortfolioCategory, "All">;
  headlineMetric: string;
  timeline: string;
  image: string;
  liveUrl?: string;
  summary: string;
  challenge: string;
  architecture: string;
  stack: string[];
  outcomes: string[];
}

export const samplePortfolio: CaseStudy[] = [
  {
    id: "kryptoslider",
    title: "KryptoSlider",
    industry: "Fintech · Web3",
    category: "Fintech",
    headlineMetric: "8 Weeks to v1",
    timeline: "2024–2025 · Ongoing",
    image: "/projects/kryptoslider.jpg",
    liveUrl: "https://kryptoslider.com",
    summary:
      "KYC-gated P2P marketplace for INRT and USDT on Polygon—verified users match merchants, lock escrow, and settle from one wallet.",
    challenge:
      "The client needed a regulated-feeling P2P experience for INRT and USDT on Polygon with verified users only, transparent fees, and merchant tools without forcing every trade through traditional bank rails.",
    architecture:
      "Escrow-first order flows with Advance KYC separating user and merchant capabilities, Polygon wallets with full ledger history, and P2P USDT + INRT liquidity ads sharing one login and balance.",
    stack: ["React", "Next.js", "Polygon", "Node.js", "KYC", "Escrow"],
    outcomes: [
      "Live 24/7 P2P + liquidity desk settled on Polygon USDT",
      "Fees and order IDs shown upfront before every trade commit",
      "Merchant offers with min/max limits, payment windows & ratings",
    ],
  },
  {
    id: "cenvora",
    title: "Cenvora",
    industry: "ERP · SaaS · India",
    category: "SaaS & ERP",
    headlineMetric: "50+ Businesses Live",
    timeline: "2024–2025 · Ongoing",
    image: "/projects/cenvora.png",
    liveUrl: "https://cenvora.co.in",
    summary:
      "Perpetual-license GST billing, live stock, and ERP software built for Indian shop owners and distributors—zero monthly per-seat traps.",
    challenge:
      "Indian SMEs and distributors were tired of subscription ERPs that charge per staff seat and lock business data behind recurring monthly rent.",
    architecture:
      "Web app (app.cenvora.com) for sales, GST invoicing with auto CGST/SGST/IGST, live stock valuation, customer ledgers, credit notes, GSTR-1 readiness, and hosted/white-label/self-hosted deployment tiers.",
    stack: ["Next.js", "React", "PostgreSQL", "GST", "ERP"],
    outcomes: [
      "50+ businesses live with unlimited staff logins & devices",
      "India-hosted data sovereignty with perpetual database ownership",
      "GSP gateway readiness for e-way bills & NIC e-invoicing",
    ],
  },
  {
    id: "credbird",
    title: "Credbird",
    industry: "Mobile · Fintech",
    category: "Mobile",
    headlineMetric: "4 Weeks to Play Store",
    timeline: "2024 · ~4 weeks MVP",
    image: "/projects/credbird.jpg",
    liveUrl: "https://play.google.com/store/apps/details?id=com.credbird.app",
    summary:
      "Cross-border Android fintech app for students and travelers—shipped to Google Play with clean onboarding and strict data-safety compliance.",
    challenge:
      "Credbird Innovations needed a credible Android presence for international financial services with store compliance, clear support channels, and trustworthy UX for students abroad.",
    architecture:
      "Flutter app architecture wired against REST backends, Play Store data-safety declarations, and global onboarding flows with in-app support mapped directly from the listing.",
    stack: ["Flutter", "Android", "REST APIs", "Firebase"],
    outcomes: [
      "Live on Google Play (com.credbird.app) in ~4 weeks",
      "No third-party data sharing declared in Play data safety",
      "Built for international students & travelers managing money",
    ],
  },
  {
    id: "pinksurfing",
    title: "PinkSurfing",
    industry: "Mobile · E-commerce · Web3",
    category: "Mobile",
    headlineMetric: "16 Weeks End-to-End",
    timeline: "2024 · 4 months",
    image: "/projects/pinksurfing.png",
    summary:
      "Messenger-centric multivendor marketplace with a dual crypto wallet—shop, chat, and pay inside one connected ecosystem.",
    challenge:
      "PinkSurfing wanted commerce inside conversations—multivendor catalogs, wallet settlement, and mobile-first UX—without three disconnected products glued together.",
    architecture:
      "Django and Next.js for web services, Flutter for mobile storefronts, Solidity on Polygon for wallet logic, vendor admin with SSO, and Dockerized production deploys.",
    stack: ["Django", "React", "Next.js", "Flutter", "Solidity", "Polygon"],
    outcomes: [
      "Unified app + web multivendor storefronts and messenger hub",
      "On-chain + platform dual wallet built on Polygon",
      "1.5+ year client partnership with scalable Dockerized stack",
    ],
  },
  {
    id: "hovr",
    title: "Hovr",
    industry: "Blockchain · Web",
    category: "Web3",
    headlineMetric: "2.5 Months to Launch",
    timeline: "2023 · 2.5 months",
    image: "/projects/hovr.jpg",
    summary:
      "Web3 NFT marketplace for P2E gaming and digital avatars—designed for lower mint/trade friction and creator-friendly royalties.",
    challenge:
      "Creators and players needed a fast, approachable NFT exchange with transparent royalty dashboards and low friction across minting and secondary trading.",
    architecture:
      "React marketplace frontend connected to Node.js & MongoDB APIs, Ethereum smart contracts, and IPFS decentralized media storage.",
    stack: ["Node.js", "React", "MongoDB", "Ethereum", "IPFS"],
    outcomes: [
      "Delivered in agile sprints from Jul–Oct 2023",
      "Creator dashboards with streamlined mint & royalty tracking",
      "Decentralized asset storage via IPFS",
    ],
  },
  {
    id: "plenty",
    title: "Plenty",
    industry: "DeFi · Web · Mobile",
    category: "Web3",
    headlineMetric: "3 Months to Launch",
    timeline: "2024 · 3 months",
    image: "/projects/plenty.jpg",
    summary:
      "Tezos DeFi trading platform for swaps, bridges, and liquidity pools with clear routing previews and non-custodial wallet support.",
    challenge:
      "DeFi traders needed an intuitive swap, bridge, and liquidity pool interface on Tezos with transparent route previews across both web and mobile.",
    architecture:
      "React web trading UI and pool explorer backed by SmartPy Tezos contracts, Django services, and a Flutter mobile companion app.",
    stack: ["Tezos", "SmartPy", "React", "Django", "Flutter"],
    outcomes: [
      "End-to-end swap, bridge & liquidity pool explorer",
      "Web trading interface paired with Flutter companion app",
      "Non-custodial wallet support shipped Jan–May 2024",
    ],
  },
  {
    id: "wizard-of-odds",
    title: "Wizard of Odds",
    industry: "Web · Sports Analytics",
    category: "Analytics",
    headlineMetric: "4 Weeks MVP",
    timeline: "2023 · ~4 weeks MVP",
    image: "/projects/wizard-of-odds.jpg",
    summary:
      "MLB prediction engine letting users weight ERA, batting average, and live stats to model game outcomes and track prediction history.",
    challenge:
      "Sports analysts wanted a fast, customizable web tool to adjust statistical weightings against live MLB feeds and review historical accuracy.",
    architecture:
      "Next.js frontend with interactive stat-weighting controls, Python modeling backend, live MLB data feeds, user auth, and PostgreSQL prediction history.",
    stack: ["Next.js", "Python", "PostgreSQL", "REST APIs"],
    outcomes: [
      "MVP shipped in ~4 weeks with season-long engagement",
      "Live MLB data ingestion & custom stat-weighting engine",
      "Authenticated prediction history stored in PostgreSQL",
    ],
  },
];
