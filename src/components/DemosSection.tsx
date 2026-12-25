"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  Activity,
  Calculator,
  CheckCircle2,
  Cpu,
  Layers,
  Play,
  RefreshCw,
} from "lucide-react";
import { useEffect, useState } from "react";
import { motionTokens } from "@/lib/motion";

type DemoTab = "roadmap" | "estimator" | "architecture";

const demoTabs: { id: DemoTab; index: string; label: string; icon: typeof Layers }[] = [
  { id: "roadmap", index: "01", label: "4-Week MVP Sprint Map", icon: Layers },
  { id: "estimator", index: "02", label: "MVP Timeline Estimator", icon: Calculator },
  { id: "architecture", index: "03", label: "Feature Stack Preview", icon: Cpu },
];

const sprintWeeks = [
  {
    id: "week-1",
    code: "WEEK 01",
    title: "Scope, Flows & Clickable Design",
    milestone: "Zero guesswork before code",
    owner: "Product Lead + UI/UX",
    summary:
      "We cut bloated wishlists down to the exact core features needed for launch, map every screen, and deliver a clickable prototype + database schema you approve.",
    deliverables: [
      "Prioritized MVP feature spec",
      "Clickable Figma/interactive UI flows",
      "Architecture & repo setup in your GitHub",
    ],
  },
  {
    id: "week-2",
    code: "WEEK 02",
    title: "Core Frontend & API Build",
    milestone: "First live staging URL",
    owner: "Full-Stack Engineers",
    summary:
      "We build your primary user journeys end-to-end—responsive UI, database models, and core API endpoints—deployed to a live staging link you can test on your phone.",
    deliverables: [
      "Core screens & responsive layouts",
      "Database schema & REST/server APIs",
      "Friday staging demo link",
    ],
  },
  {
    id: "week-3",
    code: "WEEK 03",
    title: "Auth, Payments & Integrations",
    milestone: "Revenue & user ready",
    owner: "Full-Stack + AI Engineer",
    summary:
      "We wire real-world essentials: secure sign-up/login, role permissions, Stripe/Razorpay billing, email notifications, and any AI or third-party API integrations.",
    deliverables: [
      "Auth, roles & protected routes",
      "Subscriptions / checkout & webhooks",
      "Email alerts, AI or API workflows",
    ],
  },
  {
    id: "week-4",
    code: "WEEK 04",
    title: "QA, Launch & Full Handoff",
    milestone: "Live with real users",
    owner: "Entire Build Pod",
    summary:
      "Cross-device QA, speed tuning, error monitoring, and custom-domain production launch—followed by clean documentation and full repo ownership.",
    deliverables: [
      "Mobile & desktop QA pass",
      "Production deploy + custom domain SSL",
      "Analytics, docs & optional v2 roadmap",
    ],
  },
] as const;

const productTypes = [
  { id: "saas", label: "Web App / SaaS", baseWeeks: 3 },
  { id: "mobile", label: "Mobile App", baseWeeks: 4 },
  { id: "internal", label: "Internal Portal", baseWeeks: 2 },
  { id: "ai", label: "AI Product", baseWeeks: 3 },
] as const;

const complexities = [
  { id: "lean", label: "Lean MVP", desc: "Core workflow only", addWeeks: 1 },
  { id: "standard", label: "Standard V1", desc: "Ready for paying users", addWeeks: 2 },
  { id: "full", label: "Full Launch", desc: "Multi-role & integrations", addWeeks: 4 },
] as const;

const addonOptions = [
  { id: "payments", label: "Payments & Billing", weeks: 0.5 },
  { id: "admin", label: "Admin Dashboard", weeks: 0.5 },
  { id: "ai", label: "AI Copilot / Automation", weeks: 1 },
  { id: "apis", label: "Third-Party APIs", weeks: 0.5 },
] as const;

const featureTraces = [
  {
    id: "billing",
    name: "Payments & Subscriptions Flow",
    inputSample: "User upgrades workspace from Free Trial to Pro Monthly plan.",
    steps: [
      "Authenticated checkout session created server-side (42 ms)",
      "Stripe / Razorpay payment intent verified via webhook (128 ms)",
      "Tenant plan, seat limits & invoice record updated atomically (31 ms)",
      "Confirmation email & in-app Pro features unlocked instantly (19 ms)",
    ],
    readiness: "Production-Ready",
    stack: "Next.js + Webhooks",
    timeline: "2–3 days",
  },
  {
    id: "ai-flow",
    name: "AI Document / Intake Feature",
    inputSample: "Customer uploads PDF invoice or brief; system extracts structured data.",
    steps: [
      "Secure file upload & schema validation in private storage (55 ms)",
      "Structured extraction with retry & fallback guardrails (380 ms)",
      "Confidence check flags ambiguous fields for quick review (24 ms)",
      "Clean record saved to database & searchable dashboard (18 ms)",
    ],
    readiness: "Zero-Lock-In API",
    stack: "TypeScript + LLM API",
    timeline: "3–5 days",
  },
];

export function DemosSection({ onOpenDemo }: { onOpenDemo: () => void }) {
  const [activeTab, setActiveTab] = useState<DemoTab>("roadmap");
  const [selectedWeekId, setSelectedWeekId] =
    useState<(typeof sprintWeeks)[number]["id"]>("week-1");

  // Estimator state
  const [productType, setProductType] =
    useState<(typeof productTypes)[number]["id"]>("saas");
  const [complexity, setComplexity] =
    useState<(typeof complexities)[number]["id"]>("standard");
  const [addons, setAddons] = useState<string[]>(["payments", "admin"]);

  const toggleAddon = (id: string) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const baseObj = productTypes.find((p) => p.id === productType) ?? productTypes[0];
  const compObj = complexities.find((c) => c.id === complexity) ?? complexities[1];
  const addonWeeks = addonOptions
    .filter((a) => addons.includes(a.id))
    .reduce((sum, a) => sum + a.weeks, 0);
  const totalWeeks = Math.ceil(baseObj.baseWeeks + compObj.addWeeks + addonWeeks);
  const podComposition =
    totalWeeks >= 7
      ? "1 Product Lead + 2 Full-Stack + 1 Designer"
      : totalWeeks >= 5
      ? "1 Full-Stack Lead + 1 Engineer + UI/UX"
      : "1 Senior Full-Stack Engineer + UI/UX";

  // Feature trace state
  const [selectedTraceId, setSelectedTraceId] = useState(featureTraces[0].id);
  const [simStep, setSimStep] = useState<number>(4);
  const [isRunning, setIsRunning] = useState(false);

  const activeWeek =
    sprintWeeks.find((w) => w.id === selectedWeekId) ?? sprintWeeks[0];
  const activeTrace =
    featureTraces.find((t) => t.id === selectedTraceId) ?? featureTraces[0];

  useEffect(() => {
    if (!isRunning) return;
    if (simStep >= 4) {
      setIsRunning(false);
      return;
    }
    const timer = setTimeout(() => setSimStep((prev) => prev + 1), 400);
    return () => clearTimeout(timer);
  }, [isRunning, simStep]);

  return (
    <section
      id="demos"
      className="border-b border-white/12 bg-[#051320] py-16 sm:py-20 lg:py-24 text-white"
    >
      <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00C4B8]">
              03 // MVP Planner &amp; Process
            </p>
            <h2 className="mt-2 font-display text-fluid-h2 font-bold text-white">
              Plan your launch before you spend a dollar.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base leading-relaxed text-slate-300">
            See exactly how we ship week by week, estimate your MVP timeline, or
            inspect how core SaaS features fit together under the hood.
          </p>
        </div>

        {/* Swiss Hairline Tab Bar */}
        <div
          role="tablist"
          aria-label="MVP Planner Tools"
          className="mt-10 grid grid-cols-1 border-t border-l border-white/15 sm:grid-cols-3"
        >
          {demoTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex min-h-[54px] items-center justify-between border-r border-b border-white/15 px-5 py-3 text-left text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#00A8A0] text-[#04101A]"
                    : "bg-[#081B2C] text-slate-300 hover:bg-[#0d273d] hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`font-mono text-xs ${
                      isActive ? "text-[#04101A]/75" : "text-[#00C4B8]"
                    }`}
                  >
                    {tab.index}
                  </span>
                  <span>{tab.label}</span>
                </span>
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        {/* Tab Panel */}
        <div className="border-x border-b border-white/15 bg-[#081B2C] p-5 sm:p-8">
          <AnimatePresence mode="wait">
            {activeTab === "roadmap" && (
              <motion.div
                key="roadmap"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: motionTokens.duration.fast }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Click any week to see deliverables
                    </span>
                    <span className="font-mono text-xs text-[#00C4B8]">
                      Typical MVP Cadence
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {sprintWeeks.map((week) => {
                      const active = week.id === selectedWeekId;
                      return (
                        <button
                          key={week.id}
                          type="button"
                          onClick={() => setSelectedWeekId(week.id)}
                          className={`min-h-[116px] border p-4 text-left transition-all cursor-pointer ${
                            active
                              ? "border-[#00C4B8] bg-[#051320] shadow-[inset_3px_0_0_0_#00C4B8]"
                              : "border-white/12 bg-[#051320]/60 hover:border-white/30"
                          }`}
                        >
                          <div className="flex items-center justify-between font-mono text-[11px]">
                            <span className={active ? "text-[#00C4B8]" : "text-slate-400"}>
                              {week.code}
                            </span>
                            <span className="text-slate-400">{week.owner}</span>
                          </div>
                          <p className="mt-2 font-display text-base font-bold text-white">
                            {week.title}
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-[#5EEAD4]">
                            {week.milestone}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between border border-white/12 bg-[#051320] p-6">
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="font-mono text-xs font-semibold text-[#00C4B8]">
                        {activeWeek.code} DELIVERABLES
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {activeWeek.milestone}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-white">
                      {activeWeek.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {activeWeek.summary}
                    </p>

                    <div className="mt-6">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        What You Receive
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {activeWeek.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 font-mono text-xs text-slate-200"
                          >
                            <CheckCircle2
                              className="h-3.5 w-3.5 text-[#00C4B8] shrink-0"
                              aria-hidden="true"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenDemo}
                    className="mt-6 min-h-[46px] w-full bg-[#00A8A0] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#04101A] hover:bg-[#00C4B8] transition-colors cursor-pointer"
                  >
                    Book Your Week 01 Kickoff Call
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === "estimator" && (
              <motion.div
                key="estimator"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: motionTokens.duration.fast }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      1. What are you building?
                    </p>
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      {productTypes.map((type) => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setProductType(type.id)}
                          className={`min-h-[44px] border px-3 text-sm font-semibold transition-colors cursor-pointer ${
                            productType === type.id
                              ? "border-[#00C4B8] bg-[#00A8A0]/20 text-[#5EEAD4]"
                              : "border-white/15 bg-[#051320] text-slate-300 hover:border-white/30"
                          }`}
                        >
                          {type.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      2. Scope / Complexity
                    </p>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {complexities.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setComplexity(c.id)}
                          className={`min-h-[52px] border px-3 py-2 text-left transition-colors cursor-pointer ${
                            complexity === c.id
                              ? "border-[#00C4B8] bg-[#00A8A0]/20 text-white"
                              : "border-white/15 bg-[#051320] text-slate-300"
                          }`}
                        >
                          <span className="block text-sm font-semibold">{c.label}</span>
                          <span className="block text-[11px] text-slate-400">{c.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      3. Key Modules (toggle any)
                    </p>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {addonOptions.map((addon) => {
                        const selected = addons.includes(addon.id);
                        return (
                          <button
                            key={addon.id}
                            type="button"
                            onClick={() => toggleAddon(addon.id)}
                            className={`min-h-[44px] border px-3.5 text-left text-xs font-mono font-medium transition-colors cursor-pointer flex items-center justify-between ${
                              selected
                                ? "border-[#00C4B8] bg-[#00A8A0]/15 text-[#5EEAD4]"
                                : "border-white/12 bg-[#051320] text-slate-300 hover:border-white/25"
                            }`}
                          >
                            <span>{addon.label}</span>
                            <span>{selected ? "ON" : "+"}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 flex flex-col justify-between border border-white/12 bg-[#051320] p-6">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Estimated MVP Launch Plan
                    </p>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="border border-[#00A8A0]/40 bg-[#00A8A0]/10 p-4">
                        <p className="text-xs text-slate-300">
                          Estimated Time to Launch
                        </p>
                        <p className="mt-1 font-mono text-3xl font-bold text-[#5EEAD4]">
                          {totalWeeks} weeks
                        </p>
                      </div>
                      <div className="border border-white/12 bg-[#081B2C] p-4">
                        <p className="text-xs text-slate-300">
                          First Clickable Build
                        </p>
                        <p className="mt-1 font-mono text-3xl font-bold text-white">
                          Week 2
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2.5 border border-white/10 bg-[#081B2C]/60 p-4 text-sm">
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                        <span className="text-slate-400">Recommended Pod</span>
                        <span className="font-mono text-xs font-semibold text-white sm:text-right">
                          {podComposition}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Product Type</span>
                        <span className="font-mono text-xs text-slate-200">{baseObj.label}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Code &amp; IP Ownership</span>
                        <span className="font-mono text-xs text-[#5EEAD4]">100% Yours</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenDemo}
                    className="mt-6 min-h-[46px] w-full bg-[#00A8A0] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#04101A] hover:bg-[#00C4B8] transition-colors cursor-pointer"
                  >
                    Get a Fixed Scope Quote for This {baseObj.label}
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === "architecture" && (
              <motion.div
                key="architecture"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: motionTokens.duration.fast }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 space-y-3">
                  {featureTraces.map((tr) => (
                    <button
                      key={tr.id}
                      type="button"
                      onClick={() => {
                        setSelectedTraceId(tr.id);
                        setSimStep(4);
                        setIsRunning(false);
                      }}
                      className={`w-full min-h-[48px] border p-4 text-left transition-colors cursor-pointer ${
                        selectedTraceId === tr.id
                          ? "border-[#00C4B8] bg-[#051320] text-white"
                          : "border-white/12 bg-[#051320]/60 text-slate-300 hover:border-white/30"
                      }`}
                    >
                      <p className="text-sm font-semibold">{tr.name}</p>
                      <p className="mt-1 text-xs text-slate-400">{tr.inputSample}</p>
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => {
                      setSimStep(0);
                      setIsRunning(true);
                    }}
                    disabled={isRunning}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#00A8A0] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#04101A] hover:bg-[#00C4B8] disabled:opacity-60 cursor-pointer"
                  >
                    {isRunning ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Simulating Flow...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" aria-hidden="true" />
                        Run Flow Preview
                      </>
                    )}
                  </button>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between border border-white/12 bg-[#051320] p-6">
                  <div className="space-y-3">
                    {activeTrace.steps.map((stepText, index) => {
                      const completed = simStep > index;
                      return (
                        <div
                          key={stepText}
                          className={`flex items-center gap-3 border p-3.5 transition-all duration-200 ${
                            completed
                              ? "border-[#00A8A0]/50 bg-[#00A8A0]/10 text-white"
                              : "border-white/8 bg-[#081B2C]/50 text-slate-500"
                          }`}
                        >
                          <Activity
                            className={`h-4 w-4 shrink-0 ${
                              completed ? "text-[#00C4B8]" : "text-slate-600"
                            }`}
                            aria-hidden="true"
                          />
                          <span className="font-mono text-xs sm:text-sm">{stepText}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
                    <div>
                      <p className="text-xs text-slate-400">Status</p>
                      <p className="mt-1 font-mono text-sm sm:text-base font-bold text-[#5EEAD4]">
                        {activeTrace.readiness}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Stack</p>
                      <p className="mt-1 font-mono text-sm sm:text-base font-bold text-white">
                        {activeTrace.stack}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Typical Build</p>
                      <p className="mt-1 font-mono text-sm sm:text-base font-bold text-white">
                        {activeTrace.timeline}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
