"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { servicePillars } from "@/data/services";
import { motionTokens } from "@/lib/motion";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-b border-slate-200 bg-[#F4F6F8] py-16 sm:py-20 lg:py-24 text-[#081B2C]"
    >
      <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#006D68]">
              02 // What We Build
            </p>
            <h2 className="mt-2 font-display text-fluid-h2 font-bold text-[#081B2C]">
              Everything you need to go from spec to live users.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base leading-relaxed text-slate-600">
            Whether you need a lean MVP to validate demand or a custom software
            platform to power daily operations, we build every layer cleanly.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 border-t border-l border-slate-300 sm:grid-cols-2 lg:grid-cols-3">
          {servicePillars.map((service, idx) => {
            const indexLabel = String(idx + 1).padStart(2, "0");
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: motionTokens.distance.small }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={motionTokens.viewportOnce}
                transition={{
                  duration: motionTokens.duration.normal,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: motionTokens.easing.enter,
                }}
              >
                <Link
                  href={`/services/${service.id}`}
                  className="group flex h-full flex-col justify-between border-r border-b border-slate-300 bg-white p-7 transition-colors duration-200 hover:bg-[#051320] hover:text-white"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold text-[#006D68] group-hover:text-[#00C4B8]">
                        BUILD-{indexLabel}
                      </span>
                      <span className="font-mono text-[11px] font-medium text-slate-500 group-hover:text-slate-300">
                        {service.outcomeMetric}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold text-[#081B2C] group-hover:text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 group-hover:text-slate-300">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-4 group-hover:border-white/15">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 group-hover:text-slate-400">
                      {service.capabilities.slice(0, 2).join(" • ")}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#081B2C] group-hover:text-[#00C4B8]">
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
