"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { motionTokens } from "@/lib/motion";

export function CtaBanner({ onOpenDemo }: { onOpenDemo: () => void }) {
  return (
    <section className="bg-[#F4F6F8] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
        <div className="border border-[#051320] bg-[#051320] px-6 py-12 sm:px-12 sm:py-16 text-white">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00C4B8]">
                05 // Start Building
              </p>
              <h2 className="mt-2 font-display text-fluid-h2 font-bold text-white">
                Have an idea or spec ready? Let&apos;s scope your MVP this week.
              </h2>
              <p className="mt-3 text-base text-slate-300">
                Book a free 20-minute discovery call with our engineers. Leave
                with a clear milestone plan and timeline—no sales fluff.
              </p>
            </div>

            <motion.button
              type="button"
              onClick={onOpenDemo}
              whileTap={{ scale: motionTokens.scale.pressed }}
              transition={{ duration: motionTokens.duration.instant }}
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 bg-[#00A8A0] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#04101A] hover:bg-[#00C4B8] transition-colors cursor-pointer"
            >
              Start Your MVP
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
