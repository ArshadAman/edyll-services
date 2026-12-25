"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import {
  samplePortfolio,
  type CaseStudy,
  type PortfolioCategory,
} from "@/data/portfolio";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import { motionTokens } from "@/lib/motion";

const categories: PortfolioCategory[] = [
  "All",
  "Fintech",
  "SaaS & ERP",
  "Mobile",
  "Web3",
  "Analytics",
];

export function PortfolioSection({ onOpenDemo }: { onOpenDemo: () => void }) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All");
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const filtered =
    activeCategory === "All"
      ? samplePortfolio
      : samplePortfolio.filter((item) => item.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24 text-[#081B2C]"
    >
      <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#006D68]">
              04 // Shipped Work &amp; Products
            </p>
            <h2 className="mt-2 font-display text-fluid-h2 font-bold text-[#081B2C]">
              Real software we&apos;ve built and shipped.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              7 shipped products across fintech, ERP SaaS, mobile apps, Web3,
              and analytics. Click any card to inspect the build and stack.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter portfolio by category"
            className="flex flex-wrap border-t border-l border-slate-300"
          >
            {categories.map((cat) => {
              const isActive = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[44px] border-r border-b border-slate-300 px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#051320] text-[#00C4B8]"
                      : "bg-[#F4F6F8] text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 border-t border-l border-slate-300 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((study) => (
            <motion.button
              key={study.id}
              type="button"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: motionTokens.duration.normal }}
              onClick={() => setSelectedStudy(study)}
              className="group flex flex-col justify-between border-r border-b border-slate-300 bg-[#F4F6F8]/60 text-left transition-colors duration-200 hover:bg-white cursor-pointer overflow-hidden"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-[#051320]">
                  <img
                    src={study.image}
                    alt={`${study.title} — ${study.industry}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 pb-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      {study.industry}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#006D68]">
                      {study.headlineMetric}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-[#081B2C] group-hover:text-[#006D68] transition-colors">
                    {study.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-3">
                    {study.summary}
                  </p>
                </div>
              </div>

              <div className="mx-6 mb-6 mt-2 flex items-center justify-between border-t border-slate-200 pt-4">
                <span className="font-mono text-[11px] text-slate-600">
                  {study.stack.slice(0, 3).join(" • ")}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#081B2C] group-hover:text-[#006D68]">
                  Inspect
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onBookSimilar={onOpenDemo}
      />
    </section>
  );
}
