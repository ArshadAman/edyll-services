import { ArrowUpRight, CheckCircle2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SubpageShell } from "@/components/SubpageShell";
import { samplePortfolio } from "@/data/portfolio";
import { SITE_NAME, SITE_URL, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return samplePortfolio.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = samplePortfolio.find((p) => p.id === slug);
  if (!study) return {};
  return buildMetadata({
    title: `${study.title} — ${study.industry} Case Study | ${SITE_NAME}`,
    description: study.summary,
    path: `/work/${study.id}`,
    keywords: [study.title, study.category, study.industry, ...study.stack],
    type: "article",
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = samplePortfolio.find((p) => p.id === slug);
  if (!study) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Shipped Work", href: "/work" },
    { name: study.title, href: `/work/${study.id}` },
  ];

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.summary,
    image: `${SITE_URL}${study.image}`,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/work/${study.id}`,
  };

  return (
    <SubpageShell breadcrumbs={breadcrumbs}>
      <JsonLd data={articleJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd(
          breadcrumbs.map((b) => ({ name: b.name, path: b.href }))
        )}
      />

      <section className="border-b border-white/12 bg-[#051320] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider">
              <span className="border border-[#00C4B8]/40 bg-[#00A8A0]/15 px-2.5 py-1 text-[#5EEAD4]">
                {study.headlineMetric}
              </span>
              <span className="text-slate-400">
                {study.industry} • {study.timeline}
              </span>
            </div>
            <h1 className="mt-4 font-display text-fluid-hero font-bold text-white">
              {study.title}
            </h1>
            <p className="mt-5 text-fluid-lead text-slate-300">
              {study.summary}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#00A8A0] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#04101A] hover:bg-[#00C4B8]"
                >
                  Visit Live Product
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <Link
                href="/contact"
                className="inline-flex min-h-[46px] items-center gap-2 border border-white/20 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:border-[#00C4B8]"
              >
                Build Something Similar
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-white/15 bg-[#081B2C]">
              <img
                src={study.image}
                alt={`${study.title} screenshot`}
                className="h-full w-full object-cover aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
                The Challenge
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-slate-700">
                {study.challenge}
              </p>
            </div>

            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
                Architecture &amp; Delivery
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-slate-700">
                {study.architecture}
              </p>
            </div>

            <div className="border border-[#00A8A0]/30 bg-[#00A8A0]/8 p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
                Outcomes &amp; Highlights
              </h2>
              <ul className="mt-3 space-y-2.5">
                {study.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-[#081B2C]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#008A83]"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="border border-slate-300 bg-[#F4F6F8] p-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
                Technology Stack
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-slate-300 bg-white px-3 py-1 font-mono text-xs text-[#081B2C]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="border border-[#051320] bg-[#051320] p-6 text-white">
              <h3 className="font-display text-xl font-bold">
                Want to ship your own product like {study.title}?
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Share your idea or spec and we&apos;ll send back a clear weekly
                milestone plan and timeline.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#00A8A0] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#04101A] hover:bg-[#00C4B8] transition-colors"
              >
                Scope Your MVP
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
