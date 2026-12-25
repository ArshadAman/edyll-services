"use client";

import { motion } from "motion/react";
import { Check, Minus } from "lucide-react";
import { motionTokens } from "@/lib/motion";

const comparisonRows = [
  {
    dimension: "Time to First Working Build",
    legacy: "Months of hiring or endless discovery slide decks",
    edyll: "First clickable staging build inside Week 2",
  },
  {
    dimension: "Scope & Pricing",
    legacy: "Hourly drift, vague timelines, and surprise change orders",
    edyll: "Clear weekly milestones locked before a line of code is written",
  },
  {
    dimension: "Code Quality & Architecture",
    legacy: "Fragile shortcuts that force a costly rewrite after launch",
    edyll: "Clean TypeScript, React & Next.js built to handle real paying users",
  },
  {
    dimension: "Who You Actually Talk To",
    legacy: "Non-technical account managers and slow ticket queues",
    edyll: "Direct Slack or WhatsApp access to the engineers shipping your product",
  },
  {
    dimension: "After You Go Live",
    legacy: "Vanish after handoff—leaving you stuck on bugs and v2",
    edyll: "Smooth repo handoff or fast ongoing feature sprints as you grow",
  },
];

export function TrustComparison() {
  return (
    <section
      id="trust"
      className="border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24 text-[#081B2C]"
    >
      <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#006D68]">
              01 // Why Builders Choose Edyll
            </p>
            <h2 className="mt-2 font-display text-fluid-h2 font-bold text-[#081B2C]">
              No freelancer roulette. No slow agency bloat.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base leading-relaxed text-slate-600">
            Most software projects stall between a great idea and a reliable
            build. Edyll gives you a senior product-engineering team focused on
            one thing: shipping software your customers actually use.
          </p>
        </div>

        {/* Desktop Semantic HTML Table (AI & Screen-Reader Friendly) */}
        <motion.div
          initial={{ opacity: 0, y: motionTokens.distance.medium }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={motionTokens.viewportOnce}
          transition={{ duration: motionTokens.duration.normal }}
          className="mt-12 hidden md:block border border-slate-200 overflow-hidden"
        >
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F4F6F8] font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
                <th scope="col" className="w-1/4 p-4 border-r border-slate-200">
                  What Matters
                </th>
                <th scope="col" className="w-1/3 p-4 border-r border-slate-200">
                  Typical Agencies / Hiring
                </th>
                <th scope="col" className="p-4 bg-[#051320] text-[#00C4B8]">
                  Edyll Build Pods
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr
                  key={row.dimension}
                  className="border-b border-slate-200 last:border-b-0"
                >
                  <th
                    scope="row"
                    className="p-5 border-r border-slate-200 font-display font-bold text-[#081B2C] align-top"
                  >
                    {row.dimension}
                  </th>
                  <td className="p-5 border-r border-slate-200 text-slate-500 align-top">
                    <span className="flex items-start gap-2.5">
                      <Minus className="h-4 w-4 mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
                      <span>{row.legacy}</span>
                    </span>
                  </td>
                  <td className="p-5 bg-[#051320]/[0.02] font-medium text-[#081B2C] align-top">
                    <span className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 mt-0.5 shrink-0 text-[#008A83]" aria-hidden="true" />
                      <span>{row.edyll}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Mobile Stacked Cards */}
        <div className="mt-10 space-y-4 md:hidden">
          {comparisonRows.map((row) => (
            <div
              key={row.dimension}
              className="border border-slate-200 bg-[#F4F6F8]"
            >
              <div className="border-b border-slate-200 bg-white px-4 py-3 font-display text-sm font-bold text-[#081B2C]">
                {row.dimension}
              </div>
              <div className="p-4 space-y-3 text-sm">
                <div className="flex items-start gap-2 text-slate-500">
                  <Minus className="h-4 w-4 mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
                  <span>
                    <strong className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">
                      Typical Agencies / Hiring
                    </strong>
                    {row.legacy}
                  </span>
                </div>
                <div className="flex items-start gap-2 text-[#081B2C] border-t border-slate-200 pt-3">
                  <Check className="h-4 w-4 mt-0.5 shrink-0 text-[#008A83]" aria-hidden="true" />
                  <span>
                    <strong className="font-mono text-[10px] uppercase tracking-wider text-[#006D68] block">
                      Edyll Build Pods
                    </strong>
                    {row.edyll}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
