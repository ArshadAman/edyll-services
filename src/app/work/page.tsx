import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SubpageShell } from "@/components/SubpageShell";
import { samplePortfolio } from "@/data/portfolio";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Shipped Work & Real Products | Edyll Services",
  description:
    "Browse 7 real shipped software products across fintech, ERP SaaS, mobile apps, Web3, and analytics—including KryptoSlider, Cenvora, Credbird, PinkSurfing, Hovr, Plenty, and Wizard of Odds.",
  path: "/work",
  keywords: [
    "shipped software portfolio",
    "MVP case studies",
    "KryptoSlider",
    "Cenvora",
    "Credbird",
  ],
});

export default function WorkIndexPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Shipped Work", href: "/work" },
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
            Edyll Services // Shipped Products Ledger
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-fluid-hero font-bold text-white">
            7 real products we&apos;ve built and shipped.
          </h1>
          <p className="mt-5 max-w-2xl text-fluid-lead text-slate-300">
            Fintech platforms, ERP SaaS, mobile apps, Web3 marketplaces, and
            analytics tools taken from concept to live production.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 border-t border-l border-slate-300 sm:grid-cols-2 lg:grid-cols-3">
            {samplePortfolio.map((study) => (
              <Link
                key={study.id}
                href={`/work/${study.id}`}
                className="group flex flex-col justify-between border-r border-b border-slate-300 bg-white transition-colors hover:bg-[#051320] hover:text-white overflow-hidden"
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
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 group-hover:text-slate-400">
                        {study.category}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#006D68] group-hover:text-[#00C4B8]">
                        {study.headlineMetric}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-bold text-[#081B2C] group-hover:text-white">
                      {study.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 group-hover:text-slate-300">
                      {study.summary}
                    </p>
                  </div>
                </div>

                <div className="mx-6 mb-6 mt-2 flex items-center justify-between border-t border-slate-200 pt-4 group-hover:border-white/15">
                  <span className="font-mono text-[11px] text-slate-500 group-hover:text-slate-400">
                    {study.stack.slice(0, 3).join(" • ")}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#081B2C] group-hover:text-[#00C4B8]">
                    View Case
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
