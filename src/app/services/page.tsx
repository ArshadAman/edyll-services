import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SubpageShell } from "@/components/SubpageShell";
import { servicePillars } from "@/data/services";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Software & MVP Engineering Services | Edyll Services",
  description:
    "Explore all 6 software and MVP engineering capabilities: MVP Design & Build, Custom Web & SaaS, Mobile Apps, AI Features, UI/UX Prototyping, and Cloud Launch.",
  path: "/services",
  keywords: [
    "software engineering services",
    "MVP development services",
    "custom SaaS development",
    "mobile app development",
  ],
});

export default function ServicesIndexPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
  ];

  return (
    <SubpageShell breadcrumbs={breadcrumbs}>
      <JsonLd
        data={breadcrumbJsonLd(
          breadcrumbs.map((b) => ({ name: b.name, path: b.href }))
        )}
      />

      <section className="bg-[#051320] py-16 sm:py-20 text-white border-b border-white/12">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00C4B8]">
            Edyll Services // Capabilities Index
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-fluid-hero font-bold text-white">
            Software &amp; MVP engineering, end to end.
          </h1>
          <p className="mt-5 max-w-2xl text-fluid-lead text-slate-300">
            Select any capability below to inspect deliverables, tech stack,
            typical timeline, and frequently asked questions.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 border-t border-l border-slate-300 sm:grid-cols-2 lg:grid-cols-3">
            {servicePillars.map((service, idx) => {
              const code = `BUILD-${String(idx + 1).padStart(2, "0")}`;
              return (
                <Link
                  key={service.id}
                  href={`/services/${service.id}`}
                  className="group flex flex-col justify-between border-r border-b border-slate-300 bg-white p-7 transition-colors hover:bg-[#051320] hover:text-white"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#006D68] group-hover:text-[#00C4B8]">
                        {code}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500 group-hover:text-slate-300">
                        {service.outcomeMetric}
                      </span>
                    </div>
                    <h2 className="mt-5 font-display text-xl font-bold text-[#081B2C] group-hover:text-white">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 group-hover:text-slate-300">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-4 group-hover:border-white/15">
                    <span className="font-mono text-[11px] text-slate-500 group-hover:text-slate-400">
                      {service.stack.slice(0, 3).join(" • ")}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#081B2C] group-hover:text-[#00C4B8]">
                      Explore
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
