import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SubpageShell } from "@/components/SubpageShell";
import { comparisons } from "@/data/comparisons";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Compare Edyll Services | Freelancers, Agencies, Hiring & No-Code",
  description:
    "Honest side-by-side comparisons showing when to pick Edyll build pods versus freelancers, traditional agencies, in-house hiring, or no-code tools.",
  path: "/compare",
  keywords: ["MVP agency comparison", "custom code vs no-code", "Edyll vs freelancers"],
});

export default function CompareIndexPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Compare", href: "/compare" },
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
            Edyll Services // Honest Comparisons
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-fluid-hero font-bold text-white">
            How Edyll compares to every other way to build.
          </h1>
          <p className="mt-5 max-w-2xl text-fluid-lead text-slate-300">
            We believe in picking the right tool for your stage—even when
            that&apos;s not us. Compare speed, risk, ownership, and cost clearly.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 border-t border-l border-slate-300 md:grid-cols-2">
            {comparisons.map((item) => (
              <Link
                key={item.slug}
                href={`/compare/${item.slug}`}
                className="group flex flex-col justify-between border-r border-b border-slate-300 bg-white p-8 transition-colors hover:bg-[#051320] hover:text-white"
              >
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#006D68] group-hover:text-[#00C4B8]">
                    VS {item.otherName}
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-bold text-[#081B2C] group-hover:text-white">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm text-slate-600 group-hover:text-slate-300 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#081B2C] group-hover:text-[#00C4B8]">
                  Read Comparison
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
