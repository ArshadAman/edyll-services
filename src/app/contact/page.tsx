import { Clock, Mail, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { SubpageShell } from "@/components/SubpageShell";
import { CONTACT_EMAIL, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Edyll Services | Start Your Software or MVP Build",
  description:
    "Tell us about your idea or product spec. Book a free 20-minute discovery call and get a clear MVP milestone plan and timeline within 24 hours.",
  path: "/contact",
  keywords: ["contact Edyll Services", "hire MVP developer", "software quote"],
});

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <SubpageShell breadcrumbs={breadcrumbs}>
      <JsonLd
        data={breadcrumbJsonLd(
          breadcrumbs.map((b) => ({ name: b.name, path: b.href }))
        )}
      />

      <section className="border-b border-white/12 bg-[#051320] py-14 sm:py-16 text-white">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00C4B8]">
            Free 20-Min Discovery Call
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-fluid-hero font-bold text-white">
            Start your software or MVP build.
          </h1>
          <p className="mt-4 max-w-2xl text-fluid-lead text-slate-300">
            Share a few lines about what you want to launch. An engineer on our
            team replies directly—no sales scripts.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl safe-px sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-slate-300 bg-white p-6">
              <div className="flex items-center gap-3 text-[#081B2C]">
                <Mail className="h-5 w-5 text-[#008A83]" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                  Direct Email
                </span>
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-3 block font-display text-lg font-bold text-[#081B2C] hover:text-[#006D68]"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            <div className="border border-slate-300 bg-white p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#008A83] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-display font-bold text-[#081B2C]">
                    Reply within 24 hours
                  </p>
                  <p className="text-sm text-slate-600">
                    Clear thoughts on timeline, scope, and suggested v1 milestones.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 border-t border-slate-200 pt-4">
                <ShieldCheck className="h-5 w-5 text-[#008A83] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-display font-bold text-[#081B2C]">
                    NDA friendly &amp; 100% IP yours
                  </p>
                  <p className="text-sm text-slate-600">
                    Happy to sign a mutual NDA before you share sensitive specs.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
