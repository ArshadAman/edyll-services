import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SubpageShell } from "@/components/SubpageShell";
import { guides } from "@/data/guides";
import { SITE_NAME, SITE_URL, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) return {};
  return buildMetadata({
    title: guide.seoTitle,
    description: guide.seoDescription,
    path: `/guides/${guide.slug}`,
    keywords: guide.keywords,
    type: "article",
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Founder Guides", href: "/guides" },
    { name: guide.category, href: `/guides/${guide.slug}` },
  ];

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.seoDescription,
    datePublished: guide.publishedDate,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
  };

  return (
    <SubpageShell breadcrumbs={breadcrumbs}>
      <JsonLd data={articleJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd(
          breadcrumbs.map((b) => ({ name: b.name, path: b.href }))
        )}
      />

      <article>
        <header className="border-b border-white/12 bg-[#051320] py-16 sm:py-20 text-white">
          <div className="mx-auto max-w-3xl safe-px sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-[#00C4B8]">
              <span>{guide.category}</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300">{guide.readTime}</span>
            </div>
            <h1 className="mt-4 font-display text-fluid-h2 font-bold text-white">
              {guide.title}
            </h1>
            <p className="mt-4 text-fluid-lead text-slate-300">{guide.excerpt}</p>
          </div>
        </header>

        <div className="bg-white py-16">
          <div className="mx-auto max-w-3xl safe-px sm:px-6 lg:px-8 space-y-10">
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-bold text-[#081B2C]">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3">
                  {section.body.map((para) => (
                    <p
                      key={para}
                      className="text-base leading-relaxed text-slate-700"
                    >
                      {para}
                    </p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 space-y-2 border-l-2 border-[#00A8A0] pl-5 text-sm sm:text-base text-slate-700">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="mt-12 border border-[#051320] bg-[#051320] p-8 text-white">
              <p className="font-mono text-xs uppercase tracking-wider text-[#00C4B8]">
                Ready to move from guide to shipped product?
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold">
                Scope your MVP with our engineering team.
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Book a free 20-minute discovery call or try our interactive MVP
                Timeline Estimator.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#00A8A0] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#04101A] hover:bg-[#00C4B8]"
                >
                  Start Your MVP
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/mvp-planner"
                  className="inline-flex min-h-[46px] items-center gap-2 border border-white/20 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:border-[#00C4B8]"
                >
                  Open MVP Planner
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </SubpageShell>
  );
}
