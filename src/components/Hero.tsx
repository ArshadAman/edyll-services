"use client";

import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motionTokens } from "@/lib/motion";

interface HeroProps {
  onOpenDemo: () => void;
}

const guarantees = [
  {
    code: "G-01",
    title: "Live MVP in 4–6 Weeks",
    detail: "Fixed weekly milestones with a clickable staging link every Friday so you watch your product come alive.",
  },
  {
    code: "G-02",
    title: "100% Code & IP Ownership",
    detail: "Every commit lives in your GitHub repo and deploys to your cloud account. Zero vendor lock-in.",
  },
  {
    code: "G-03",
    title: "Built to Scale Past Day One",
    detail: "Real auth, payments, APIs, and clean TypeScript architecture—never brittle throwaway prototypes.",
  },
];

export function Hero({ onOpenDemo }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/12 bg-[#051320] text-white">
      {/* Crisp 45-degree geometric vector lattice echoing the Edyll 'E' angle */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-full max-w-4xl opacity-[0.14]"
        viewBox="0 0 800 600"
        fill="none"
        preserveAspectRatio="xMaxYMin slice"
      >
        <defs>
          <pattern
            id="edyll-lattice"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M80 0L0 80M40 0L0 40M80 40L40 80"
              stroke="#00C4B8"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="800" height="600" fill="url(#edyll-lattice)" />
        <path d="M460 0H800V600H180L460 0Z" fill="#051320" fillOpacity="0.65" />
        <path d="M510 80L740 80L660 170H430L510 80Z" stroke="#00C4B8" strokeWidth="1.2" />
        <path d="M430 220L660 220L580 310H350L430 220Z" stroke="#00C4B8" strokeOpacity="0.6" strokeWidth="1.2" />
      </svg>

      <div className="relative mx-auto max-w-7xl safe-px pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8 lg:pt-24 lg:pb-20">
        {/* Swiss Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5 font-mono text-xs uppercase tracking-widest text-slate-400">
          <span>EDYLL SERVICES // SOFTWARE &amp; MVP ENGINEERING</span>
          <span className="text-[#00C4B8]">WEB • MOBILE • SAAS • AI</span>
        </div>

        {/* Main Editorial Headline */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: motionTokens.distance.medium }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: motionTokens.duration.moderate,
              ease: motionTokens.easing.enter,
            }}
            className="lg:col-span-8"
          >
            <h1 className="font-display text-fluid-hero font-bold text-white">
              Turn your idea into{" "}
              <span className="text-[#00C4B8] underline decoration-[#00C4B8]/40 decoration-2 underline-offset-8">
                shipped
              </span>{" "}
              software.
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: motionTokens.distance.medium }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: motionTokens.duration.moderate,
              delay: 0.08,
              ease: motionTokens.easing.enter,
            }}
            className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8"
          >
            <p className="text-base leading-relaxed text-slate-300">
              We partner with founders and growing businesses to design, build,
              and launch custom software and production-ready MVPs—no hiring
              delays, no agency bloat, real users in weeks.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <motion.button
                type="button"
                onClick={onOpenDemo}
                whileTap={{ scale: motionTokens.scale.pressed }}
                transition={{ duration: motionTokens.duration.instant }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap bg-[#00A8A0] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#04101A] transition-colors hover:bg-[#00C4B8] cursor-pointer"
              >
                Start Your MVP
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </motion.button>

              <a
                href="#demos"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap border border-white/20 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#00C4B8] hover:text-[#00C4B8]"
              >
                Estimate Your Build
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* 3-Tier Founder Guarantee Ledger */}
        <div className="mt-14 grid grid-cols-1 border-t border-l border-white/12 md:grid-cols-3">
          {guarantees.map((item) => (
            <div
              key={item.code}
              className="border-r border-b border-white/12 bg-[#081B2C]/60 p-6"
            >
              <span className="font-mono text-xs font-semibold text-[#00C4B8]">
                {item.code}
              </span>
              <h2 className="mt-2 font-display text-base font-bold text-white">
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
