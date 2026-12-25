"use client";

import { motion } from "motion/react";
import { motionTokens } from "@/lib/motion";

const stages = [
  {
    step: "01",
    title: "Discover & Architect",
    duration: "Week 1–2",
    description:
      "Principal architects audit your current stack, compliance boundaries, and unit economics—delivering a concrete migration & delivery blueprint.",
  },
  {
    step: "02",
    title: "Senior Pod Mobilization",
    duration: "Week 2–3",
    description:
      "No junior bench-filling. A dedicated cross-functional pod (Cloud, Backend, AI, QA) integrates directly into your Slack, Jira, and GitHub.",
  },
  {
    step: "03",
    title: "Iterative Production Drops",
    duration: "Bi-weekly",
    description:
      "Automated CI/CD, infrastructure-as-code, and testable milestones ship every two weeks with live stakeholder demos.",
  },
  {
    step: "04",
    title: "24/7 Managed Scale",
    duration: "Ongoing SLA",
    description:
      "Seamless handoff to our follow-the-sun SRE team with OpenTelemetry observability, FinOps optimization, and guaranteed response SLAs.",
  },
];

export function DeliveryModel() {
  return (
    <section
      id="delivery"
      className="border-y border-slate-200 bg-white py-16 sm:py-20 lg:py-24 text-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#006D68]">
              How We Deliver
            </p>
            <h2 className="mt-2 font-display text-fluid-h2 font-bold text-[#081B2C]">
              Built for speed without sacrificing enterprise governance.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#475569]">
            Where legacy consultancies take quarters to staff a discovery team,
            Edyll pods ship production architecture in weeks.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage, idx) => (
            <motion.div
              key={stage.step}
              initial={{ opacity: 0, y: motionTokens.distance.medium }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={motionTokens.viewportOnce}
              transition={{
                duration: motionTokens.duration.normal,
                delay: idx * 0.06,
                ease: motionTokens.easing.enter,
              }}
              className="relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F7F9FB] p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-bold text-[#008A83]">
                    {stage.step}
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 font-mono text-xs font-medium text-slate-700 border border-slate-200">
                    {stage.duration}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-[#081B2C]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {stage.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
