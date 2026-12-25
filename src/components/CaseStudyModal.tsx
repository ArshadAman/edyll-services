"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from "lucide-react";
import { useEffect } from "react";
import type { CaseStudy } from "@/data/portfolio";
import { motionTokens } from "@/lib/motion";

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onBookSimilar: () => void;
}

export function CaseStudyModal({
  study,
  onClose,
  onBookSimilar,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: motionTokens.duration.fast }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: motionTokens.scale.subtle, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: motionTokens.scale.subtle, y: 12 }}
            transition={motionTokens.spring.soft}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
            className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto border border-slate-300 bg-white text-[#081B2C] shadow-2xl"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-[#051320]">
              <img
                src={study.image}
                alt={`${study.title} preview`}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study details"
                className="absolute right-3 top-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center bg-[#051320]/85 text-white hover:bg-[#051320] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#051320] px-2.5 py-1 font-mono text-xs font-medium text-[#5EEAD4]">
                  {study.headlineMetric}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#006D68]">
                  {study.industry} • {study.timeline}
                </span>
              </div>
              <h3
                id="case-study-modal-title"
                className="mt-3 font-display text-2xl font-bold text-[#081B2C]"
              >
                {study.title}
              </h3>

              <div className="mt-5 space-y-5">
                <div>
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500">
                    Challenge
                  </h4>
                  <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-slate-700">
                    {study.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500">
                    What We Built
                  </h4>
                  <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-slate-700">
                    {study.architecture}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500">
                    Technology Stack
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-slate-300 bg-[#F4F6F8] px-2.5 py-1 font-mono text-xs font-medium text-[#081B2C]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border border-[#00A8A0]/30 bg-[#00A8A0]/8 p-4">
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#006D68]">
                    Highlights &amp; Outcomes
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {study.outcomes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#081B2C]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#008A83]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200 pt-5 sm:justify-end">
                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-slate-300 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#081B2C] hover:bg-slate-50"
                  >
                    Live Product
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={`/work/${study.id}`}
                  className="inline-flex min-h-[44px] items-center justify-center border border-[#051320] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#051320] hover:bg-slate-50"
                >
                  Full Page
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookSimilar();
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#051320] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#0d273d] cursor-pointer"
                >
                  Build Something Similar
                  <ArrowUpRight className="h-4 w-4 text-[#00C4B8]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
