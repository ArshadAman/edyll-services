import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SubpageShell } from "@/components/SubpageShell";
import { TrustComparison } from "@/components/TrustComparison";
import { breadcrumbJsonLd, buildMetadata, faqJsonLd } from "@/lib/seo";

const generalFaqs = [
  {
    question: "How does Edyll Services differ from a typical dev shop?",
    answer:
      "You talk directly with the engineers writing your code, get a clickable staging link every Friday, and keep 100% of your GitHub repository and IP from day one.",
  },
  {
    question: "What stack do you build MVPs with?",
    answer:
      "We standardize on TypeScript, Next.js/React, React Native/Expo for mobile, PostgreSQL, Stripe/Razorpay for billing, and Cloudflare/AWS for fast hosting.",
  },
  {
    question: "Can you sign an NDA before I share my idea?",
    answer:
      "Yes—just mention it in the project inquiry form and we will sign a mutual NDA before the discovery call.",
  },
];

export const metadata = buildMetadata({
  title: "Why Founders Build With Edyll Services | Process & Guarantees",
  description:
    "Compare Edyll build pods against traditional agencies and in-house hiring. Learn about our IP ownership, weekly Friday demos, and MVP launch guarantees.",
  path: "/why-edyll",
  keywords: ["why choose Edyll Services", "MVP partner vs agency", "dedicated build pod"],
});

export default function WhyEdyllPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Why Edyll", href: "/why-edyll" },
  ];

  return (
    <SubpageShell breadcrumbs={breadcrumbs}>
      <JsonLd
        data={breadcrumbJsonLd(
          breadcrumbs.map((b) => ({ name: b.name, path: b.href }))
        )}
      />
      <JsonLd data={faqJsonLd(generalFaqs)} />

      <section className="border-b border-white/12 bg-[#051320] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00C4B8]">
            About // How We Work
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-fluid-hero font-bold text-white">
            Built for founders who want working software—not status slides.
          </h1>
          <p className="mt-5 max-w-2xl text-fluid-lead text-slate-300">
            We keep teams small, communication direct, and weekly deliverables
            visible so your product ships cleanly and on time.
          </p>
        </div>
      </section>

      <TrustComparison />

      <section className="bg-[#F4F6F8] py-16">
        <div className="mx-auto max-w-4xl safe-px sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
            Common Questions
          </p>
          <div className="mt-6 divide-y divide-slate-300 border-t border-b border-slate-300">
            {generalFaqs.map((faq) => (
              <div key={faq.question} className="py-5">
                <h2 className="font-display text-lg font-bold text-[#081B2C]">
                  {faq.question}
                </h2>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center gap-2 bg-[#00A8A0] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#04101A] hover:bg-[#00C4B8]"
            >
              Start Your MVP
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/guides"
              className="inline-flex min-h-[48px] items-center gap-2 border border-slate-300 bg-white px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#081B2C] hover:border-[#00A8A0]"
            >
              Read Founder Guides
            </Link>
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
