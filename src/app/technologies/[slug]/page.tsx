import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SubpageShell } from "@/components/SubpageShell";
import { technologies } from "@/data/technologies";
import { breadcrumbJsonLd, buildMetadata, faqJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return technologies.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tech = technologies.find((t) => t.slug === slug);
  if (!tech) return {};
  return buildMetadata({
    title: tech.seoTitle,
    description: tech.seoDescription,
    path: `/technologies/${tech.slug}`,
    keywords: tech.keywords,
  });
}

export default async function TechnologyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tech = technologies.find((t) => t.slug === slug);
  if (!tech) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Technologies", href: "/technologies" },
    { name: tech.name, href: `/technologies/${tech.slug}` },
  ];

  return (
    <SubpageShell breadcrumbs={breadcrumbs}>
      <JsonLd
        data={breadcrumbJsonLd(
          breadcrumbs.map((b) => ({ name: b.name, path: b.href }))
        )}
      />
      <JsonLd data={faqJsonLd(tech.faqs)} />

      <section className="border-b border-white/12 bg-[#051320] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00C4B8]">
            {tech.category} // {tech.name}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-fluid-hero font-bold text-white">
            {tech.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-fluid-lead text-slate-300">
            {tech.whyWeUseIt}
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex min-h-[48px] items-center gap-2 bg-[#00A8A0] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#04101A] hover:bg-[#00C4B8]"
          >
            Build With {tech.name}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
              What We Deliver
            </p>
            <ul className="mt-4 space-y-3">
              {tech.deliverables.map((d) => (
                <li
                  key={d}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-[#081B2C]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#008A83]"
                    aria-hidden="true"
                  />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="border border-slate-300 bg-[#F4F6F8] p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
                Best Fit For
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {tech.bestFor.map((b) => (
                  <li key={b}>— {b}</li>
                ))}
              </ul>
            </div>

            <div className="border border-slate-300 bg-[#F4F6F8] p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
                Pairs Cleanly With
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {tech.pairsWith.map((p) => (
                  <span
                    key={p}
                    className="border border-slate-300 bg-white px-3 py-1 font-mono text-xs text-[#081B2C]"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F8] py-16">
        <div className="mx-auto max-w-4xl safe-px sm:px-6 lg:px-8">
          <div className="divide-y divide-slate-300 border-t border-b border-slate-300">
            {tech.faqs.map((faq) => (
              <div key={faq.question} className="py-5">
                <h2 className="font-display text-lg font-bold text-[#081B2C]">
                  {faq.question}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
