import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SubpageShell } from "@/components/SubpageShell";
import { guides } from "@/data/guides";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Founder Guides on Building & Shipping MVPs | Edyll Services",
  description:
    "Practical engineering guides for founders and startups: how to scope a 4-week MVP, MVP vs. full product decisions, and pre-launch checklists.",
  path: "/guides",
  keywords: ["MVP guides", "how to build an MVP", "startup engineering blog"],
});

export default function GuidesIndexPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Founder Guides", href: "/guides" },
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
            Edyll Services // Playbooks &amp; Guides
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-fluid-hero font-bold text-white">
            Practical playbooks for shipping software fast.
          </h1>
          <p className="mt-5 max-w-2xl text-fluid-lead text-slate-300">
            Straightforward checklists and frameworks to help founders scope,
            build, and launch without wasting budget on rewrites.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 border-t border-l border-slate-300 md:grid-cols-3">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group flex flex-col justify-between border-r border-b border-slate-300 bg-white p-7 transition-colors hover:bg-[#051320] hover:text-white"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-slate-500 group-hover:text-slate-400">
                    <span>{guide.category}</span>
                    <span>{guide.readTime}</span>
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-[#081B2C] group-hover:text-white">
                    {guide.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 group-hover:text-slate-300">
                    {guide.excerpt}
                  </p>
                </div>

                <span className="mt-8 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#006D68] group-hover:text-[#00C4B8]">
                  Read Guide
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
