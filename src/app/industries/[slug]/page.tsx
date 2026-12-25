import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SubpageShell } from "@/components/SubpageShell";
import { industries } from "@/data/industries";
import {
  SITE_NAME,
  SITE_URL,
  breadcrumbJsonLd,
  buildMetadata,
  faqJsonLd,
} from "@/lib/seo";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = industries.find((i) => i.slug === slug);
  if (!item) return {};
  return buildMetadata({
    title: item.seoTitle,
    description: item.seoDescription,
    path: `/industries/${item.slug}`,
    keywords: item.keywords,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = industries.find((i) => i.slug === slug);
  if (!item) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Industries", href: "/industries" },
    { name: item.shortLabel, href: `/industries/${item.slug}` },
  ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: item.name,
    description: item.seoDescription,
    provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    areaServed: "Worldwide",
    url: `${SITE_URL}/industries/${item.slug}`,
  };

  return (
    <SubpageShell breadcrumbs={breadcrumbs}>
      <JsonLd data={serviceJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd(
          breadcrumbs.map((b) => ({ name: b.name, path: b.href }))
        )}
      />
      <JsonLd data={faqJsonLd(item.faqs)} />

      <section className="border-b border-white/12 bg-[#051320] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00C4B8]">
            {item.shortLabel} // {item.timeline}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-fluid-hero font-bold text-white">
            {item.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-fluid-lead text-slate-300">
            {item.overview}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center gap-2 bg-[#00A8A0] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#04101A] hover:bg-[#00C4B8]"
            >
              Scope Your {item.shortLabel} MVP
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/mvp-planner"
              className="inline-flex min-h-[48px] items-center gap-2 border border-white/20 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:border-[#00C4B8]"
            >
              Estimate Timeline
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
                Problems We Solve
              </p>
              <ul className="mt-4 space-y-3 border-l-2 border-slate-300 pl-5 text-sm sm:text-base text-slate-700">
                {item.painPoints.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
                Recommended Stack
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-slate-300 bg-[#F4F6F8] px-3 py-1 font-mono text-xs text-[#081B2C]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 border border-slate-300 bg-[#F4F6F8] p-6 sm:p-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
              Typical V1 MVP Scope
            </p>
            <ul className="mt-5 space-y-3">
              {item.mvpScope.map((scope) => (
                <li
                  key={scope}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-[#081B2C]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#008A83]"
                    aria-hidden="true"
                  />
                  <span>{scope}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F8] py-16">
        <div className="mx-auto max-w-4xl safe-px sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
            FAQs
          </p>
          <div className="mt-6 divide-y divide-slate-300 border-t border-b border-slate-300">
            {item.faqs.map((faq) => (
              <div key={faq.question} className="py-5">
                <h2 className="font-display text-lg font-bold text-[#081B2C]">
                  {faq.question}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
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
