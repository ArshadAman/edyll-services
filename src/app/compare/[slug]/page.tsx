import { ArrowUpRight, Check, Minus } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SubpageShell } from "@/components/SubpageShell";
import { comparisons } from "@/data/comparisons";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return comparisons.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = comparisons.find((c) => c.slug === slug);
  if (!item) return {};
  return buildMetadata({
    title: item.seoTitle,
    description: item.seoDescription,
    path: `/compare/${item.slug}`,
    keywords: item.keywords,
  });
}

export default async function CompareDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = comparisons.find((c) => c.slug === slug);
  if (!item) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Compare", href: "/compare" },
    { name: `vs ${item.otherName}`, href: `/compare/${item.slug}` },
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
            Comparison // Edyll vs. {item.otherName}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-fluid-hero font-bold text-white">
            {item.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-fluid-lead text-slate-300">
            {item.summary}
          </p>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
          <div className="hidden md:block border border-slate-200 overflow-hidden">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F4F6F8] font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
                  <th scope="col" className="w-1/4 p-4 border-r border-slate-200">Dimension</th>
                  <th scope="col" className="w-1/3 p-4 border-r border-slate-200">{item.otherName}</th>
                  <th scope="col" className="p-4 bg-[#051320] text-[#00C4B8]">Edyll Build Pods</th>
                </tr>
              </thead>
              <tbody>
                {item.rows.map((row) => (
                  <tr
                    key={row.dimension}
                    className="border-b border-slate-200 last:border-b-0"
                  >
                    <th
                      scope="row"
                      className="p-5 border-r border-slate-200 font-display font-bold text-[#081B2C] align-top"
                    >
                      {row.dimension}
                    </th>
                    <td className="p-5 border-r border-slate-200 text-slate-500 align-top">
                      <span className="flex items-start gap-2">
                        <Minus className="h-4 w-4 mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
                        <span>{row.other}</span>
                      </span>
                    </td>
                    <td className="p-5 font-medium text-[#081B2C] align-top">
                      <span className="flex items-start gap-2">
                        <Check className="h-4 w-4 mt-0.5 shrink-0 text-[#008A83]" aria-hidden="true" />
                        <span>{row.edyll}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-4 md:hidden">
            {item.rows.map((row) => (
              <div key={row.dimension} className="border border-slate-200 bg-[#F4F6F8]">
                <div className="border-b border-slate-200 bg-white px-4 py-3 font-display text-sm font-bold">
                  {row.dimension}
                </div>
                <div className="p-4 space-y-3 text-sm">
                  <p className="text-slate-500">
                    <strong className="font-mono text-[10px] uppercase block text-slate-400">
                      {item.otherName}
                    </strong>
                    {row.other}
                  </p>
                  <p className="border-t border-slate-200 pt-3 text-[#081B2C]">
                    <strong className="font-mono text-[10px] uppercase block text-[#006D68]">
                      Edyll Build Pods
                    </strong>
                    {row.edyll}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border border-slate-200 bg-[#F4F6F8] p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
                Choose {item.otherName} When
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {item.chooseOtherWhen.map((line) => (
                  <li key={line}>— {line}</li>
                ))}
              </ul>
            </div>
            <div className="border border-[#00A8A0]/40 bg-[#00A8A0]/8 p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
                Choose Edyll Services When
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-[#081B2C]">
                {item.chooseEdyllWhen.map((line) => (
                  <li key={line}>— {line}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center gap-2 bg-[#00A8A0] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#04101A] hover:bg-[#00C4B8]"
            >
              Start Your MVP With Edyll
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
