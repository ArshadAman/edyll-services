import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SubpageShell } from "@/components/SubpageShell";
import { technologies } from "@/data/technologies";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Technologies & Modern MVP Tech Stack | Edyll Services",
  description:
    "Explore the proven, scalable stack we use to build custom software and MVPs: Next.js, React, TypeScript, React Native, Node.js, PostgreSQL, Stripe, and Cloudflare Workers.",
  path: "/technologies",
  keywords: ["MVP tech stack", "Next.js TypeScript agency", "React Native Expo"],
});

export default function TechnologiesIndexPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Technologies", href: "/technologies" },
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
            Edyll Services // Tech Stack
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-fluid-hero font-bold text-white">
            Boring, fast, scalable tools—never trendy dead ends.
          </h1>
          <p className="mt-5 max-w-2xl text-fluid-lead text-slate-300">
            We standardize on widely supported, type-safe technologies so your
            product ships fast today and is easy to hire for tomorrow.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 border-t border-l border-slate-300 sm:grid-cols-2 lg:grid-cols-4">
            {technologies.map((tech) => (
              <Link
                key={tech.slug}
                href={`/technologies/${tech.slug}`}
                className="group flex flex-col justify-between border-r border-b border-slate-300 bg-white p-6 transition-colors hover:bg-[#051320] hover:text-white"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#006D68] group-hover:text-[#00C4B8]">
                    {tech.category}
                  </span>
                  <h2 className="mt-3 font-display text-xl font-bold text-[#081B2C] group-hover:text-white">
                    {tech.name}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 group-hover:text-slate-300 leading-relaxed">
                    {tech.seoDescription}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#081B2C] group-hover:text-[#00C4B8]">
                  Learn More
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
