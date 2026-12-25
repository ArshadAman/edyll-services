import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SubpageShell } from "@/components/SubpageShell";
import { servicePillars } from "@/data/services";
import {
  SITE_NAME,
  SITE_URL,
  breadcrumbJsonLd,
  buildMetadata,
  faqJsonLd,
} from "@/lib/seo";

export function generateStaticParams() {
  return servicePillars.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicePillars.find((s) => s.id === slug);
  if (!service) return {};
  return buildMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.id}`,
    keywords: service.keywords,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicePillars.find((s) => s.id === slug);
  if (!service) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: service.title, href: `/services/${service.id}` },
  ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: "Worldwide",
    url: `${SITE_URL}/services/${service.id}`,
  };

  const related = servicePillars.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <SubpageShell breadcrumbs={breadcrumbs}>
      <JsonLd data={serviceJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd(
          breadcrumbs.map((b) => ({ name: b.name, path: b.href }))
        )}
      />
      <JsonLd data={faqJsonLd(service.faqs)} />

      <section className="border-b border-white/12 bg-[#051320] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00C4B8]">
            Service // {service.outcomeMetric}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-fluid-hero font-bold text-white">
            {service.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-fluid-lead text-slate-300">
            {service.overview}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center gap-2 bg-[#00A8A0] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#04101A] hover:bg-[#00C4B8] transition-colors"
            >
              Start This Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/mvp-planner"
              className="inline-flex min-h-[48px] items-center gap-2 border border-white/20 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:border-[#00C4B8] hover:text-[#00C4B8] transition-colors"
            >
              Estimate Timeline
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
              Exact Deliverables
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#081B2C]">
              What ships with {service.title}.
            </h2>
            <ul className="mt-6 space-y-3 border-t border-slate-200 pt-6">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#008A83]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="border border-slate-300 bg-[#F4F6F8] p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
                Typical Timeline
              </p>
              <p className="mt-2 font-display text-lg font-bold text-[#081B2C]">
                {service.timeline}
              </p>
            </div>

            <div className="border border-slate-300 bg-[#F4F6F8] p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
                Best Fit For
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {service.idealFor.map((fit) => (
                  <li key={fit}>— {fit}</li>
                ))}
              </ul>
            </div>

            <div className="border border-slate-300 bg-[#F4F6F8] p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
                Core Tech Stack
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {service.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-slate-300 bg-white px-2.5 py-1 font-mono text-xs text-[#081B2C]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-[#F4F6F8] py-16">
        <div className="mx-auto max-w-4xl safe-px sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
            Frequently Asked Questions
          </p>
          <div className="mt-6 divide-y divide-slate-300 border-t border-b border-slate-300">
            {service.faqs.map((faq) => (
              <div key={faq.question} className="py-5">
                <h3 className="font-display text-lg font-bold text-[#081B2C]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
            Related Capabilities
          </p>
          <div className="mt-6 grid grid-cols-1 border-t border-l border-slate-300 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/services/${item.id}`}
                className="group flex flex-col justify-between border-r border-b border-slate-300 bg-[#F4F6F8]/60 p-6 hover:bg-white transition-colors"
              >
                <div>
                  <span className="font-mono text-[11px] text-[#006D68]">
                    {item.outcomeMetric}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#081B2C] group-hover:text-[#006D68]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#081B2C]">
                  View Service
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
