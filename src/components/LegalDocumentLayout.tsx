import { ArrowUpRight, Mail, ShieldCheck } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { SubpageShell, type BreadcrumbItem } from "@/components/SubpageShell";
import { CONTACT_EMAIL, breadcrumbJsonLd } from "@/lib/seo";

export interface LegalTocItem {
  id: string;
  label: string;
}

interface LegalDocumentLayoutProps {
  eyebrow: string;
  title: string;
  summary: string;
  effectiveDate: string;
  lastUpdated: string;
  jurisdictionBadge: string;
  breadcrumbs: BreadcrumbItem[];
  toc: LegalTocItem[];
  relatedLink: {
    label: string;
    href: string;
    description: string;
  };
  children: ReactNode;
}

export function LegalDocumentLayout({
  eyebrow,
  title,
  summary,
  effectiveDate,
  lastUpdated,
  jurisdictionBadge,
  breadcrumbs,
  toc,
  relatedLink,
  children,
}: LegalDocumentLayoutProps) {
  return (
    <SubpageShell breadcrumbs={breadcrumbs}>
      <JsonLd
        data={breadcrumbJsonLd(
          breadcrumbs.map((b) => ({ name: b.name, path: b.href }))
        )}
      />

      {/* Hero Header */}
      <section className="border-b border-white/12 bg-[#051320] py-14 sm:py-16 text-white">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00C4B8]">
              {eyebrow}
            </p>
            <span className="inline-flex items-center gap-1.5 border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-slate-300">
              <ShieldCheck className="h-3.5 w-3.5 text-[#00C4B8]" aria-hidden="true" />
              {jurisdictionBadge}
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl font-display text-fluid-hero font-bold text-white">
            {title}
          </h1>
          <p className="mt-4 max-w-3xl text-fluid-lead text-slate-300 leading-relaxed">
            {summary}
          </p>

          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6 font-mono text-xs">
            <div>
              <dt className="uppercase tracking-wider text-slate-400">
                Effective Date
              </dt>
              <dd className="mt-1 text-white">{effectiveDate}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-wider text-slate-400">
                Last Updated
              </dt>
              <dd className="mt-1 text-white">{lastUpdated}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-wider text-slate-400">
                Data Fiduciary / Contact
              </dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#00C4B8] hover:text-white transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Main Legal Body */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Sticky Sidebar TOC */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="lg:sticky lg:top-24 space-y-6">
              <nav
                aria-label="Table of Contents"
                className="border border-slate-300 bg-white p-5"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#006D68]">
                  On This Page
                </p>
                <ol className="mt-4 space-y-2 text-sm">
                  {toc.map((item, idx) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="group flex items-baseline gap-2.5 text-slate-600 hover:text-[#081B2C] transition-colors"
                      >
                        <span className="font-mono text-[11px] text-slate-400 group-hover:text-[#008A83] shrink-0">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="leading-snug">{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="border border-slate-300 bg-white p-5">
                <div className="flex items-center gap-2 text-[#081B2C]">
                  <Mail className="h-4 w-4 text-[#008A83]" aria-hidden="true" />
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                    Questions or Rights Requests
                  </p>
                </div>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  Contact our Grievance Officer directly for privacy requests,
                  data deletion, or legal inquiries.
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-3 block font-mono text-xs font-semibold text-[#006D68] hover:text-[#081B2C] break-all"
                >
                  {CONTACT_EMAIL}
                </a>
                <p className="mt-1 font-mono text-[11px] text-slate-500">
                  Indore, Madhya Pradesh, India
                </p>
              </div>

              <Link
                href={relatedLink.href}
                className="group block border border-slate-300 bg-white p-5 hover:border-[#00A8A0] transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#081B2C]">
                    {relatedLink.label}
                  </p>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-400 group-hover:text-[#008A83] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  {relatedLink.description}
                </p>
              </Link>
            </div>
          </aside>

          {/* Prose Content */}
          <article className="lg:col-span-8 xl:col-span-9 border border-slate-300 bg-white p-6 sm:p-10 lg:p-12 space-y-10 text-slate-700 leading-relaxed">
            {children}
          </article>
        </div>
      </section>
    </SubpageShell>
  );
}

export function LegalSection({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-slate-200 pt-8 first:border-t-0 first:pt-0">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-xs font-semibold text-[#008A83] shrink-0">
          {number}
        </span>
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#081B2C]">
          {title}
        </h2>
      </div>
      <div className="mt-4 space-y-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
        {children}
      </div>
    </section>
  );
}
