import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SubpageShell } from "@/components/SubpageShell";
import { solutions } from "@/data/solutions";
import { breadcrumbJsonLd, buildMetadata, faqJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = solutions.find((s) => s.slug === slug);
  if (!item) return {};
  return buildMetadata({
    title: item.seoTitle,
    description: item.seoDescription,
    path: `/solutions/${item.slug}`,
    keywords: item.keywords,
  });
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = solutions.find((s) => s.slug === slug);
  if (!item) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Solutions", href: "/solutions" },
    { name: item.shortLabel, href: `/solutions/${item.slug}` },
  ];

  return (
    <SubpageShell breadcrumbs={breadcrumbs}>
      <JsonLd
        data={breadcrumbJsonLd(
          breadcrumbs.map((b) => ({ name: b.name, path: b.href }))
        )}
      />
      <JsonLd data={faqJsonLd(item.faqs)} />

      <section className="border-b border-white/12 bg-[#051320] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00C4B8]">
            Solution // {item.timeline}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-fluid-hero font-bold text-white">
            {item.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-fluid-lead text-slate-300">
            {item.problem}
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex min-h-[48px] items-center gap-2 bg-[#00A8A0] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#04101A] hover:bg-[#00C4B8]"
          >
            Start This Build
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
              How We Execute
            </p>
            <ol className="mt-5 space-y-4">
              {item.steps.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-4 border border-slate-200 bg-[#F4F6F8] p-4"
                >
                  <span className="font-mono text-sm font-bold text-[#008A83] shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-sm sm:text-base text-[#081B2C]">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5 border border-slate-300 bg-[#F4F6F8] p-6 sm:p-8 h-fit">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
              Key Deliverables
            </p>
            <ul className="mt-4 space-y-3">
              {item.deliverables.map((d) => (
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
        </div>
      </section>

      <section className="bg-[#F4F6F8] py-16">
        <div className="mx-auto max-w-4xl safe-px sm:px-6 lg:px-8">
          <div className="divide-y divide-slate-300 border-t border-b border-slate-300">
            {item.faqs.map((faq) => (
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
