import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SubpageShell } from "@/components/SubpageShell";
import { solutions } from "@/data/solutions";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Software & MVP Solutions by Use Case | Edyll Services",
  description:
    "Focused software solutions: ship a startup MVP in 30 days, replace spreadsheets, add AI to your SaaS, build internal tools, or redesign slow web apps.",
  path: "/solutions",
  keywords: ["startup MVP solutions", "replace spreadsheets", "internal tools build"],
});

export default function SolutionsIndexPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Solutions", href: "/solutions" },
  ];

  return (
    <SubpageShell breadcrumbs={breadcrumbs}>
      <JsonLd
        data={breadcrumbJsonLd(
          breadcrumbs.map((b) => ({ name: b.name, path: b.href }))
        )}
      />

      <section className="border-b border-white/12 bg-[#051320] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00C4B8]">
            Edyll Services // Solutions
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-fluid-hero font-bold text-white">
            Focused build paths for every stage of growth.
          </h1>
          <p className="mt-5 max-w-2xl text-fluid-lead text-slate-300">
            Pick the exact outcome you need—from a 30-day startup MVP to
            replacing fragile spreadsheets with clean custom software.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 border-t border-l border-slate-300 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((item, idx) => (
              <Link
                key={item.slug}
                href={`/solutions/${item.slug}`}
                className="group flex flex-col justify-between border-r border-b border-slate-300 bg-white p-7 transition-colors hover:bg-[#051320] hover:text-white"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#006D68] group-hover:text-[#00C4B8]">
                      SOL-{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-slate-500 group-hover:text-slate-300">
                      {item.timeline}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-[#081B2C] group-hover:text-white">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-slate-600 group-hover:text-slate-300 leading-relaxed">
                    {item.seoDescription}
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#081B2C] group-hover:text-[#00C4B8]">
                  See Plan
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
