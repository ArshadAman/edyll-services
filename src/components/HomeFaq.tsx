import { JsonLd } from "@/components/JsonLd";
import { faqJsonLd } from "@/lib/seo";

const homeFaqs = [
  {
    question: "What does Edyll Services build and who is it for?",
    answer:
      "Edyll Services builds custom web apps, multi-tenant SaaS platforms, iOS/Android mobile apps, ERP/billing tools, fintech platforms, and AI product features. We partner with startup founders, operators, and growing businesses that need production-ready software shipped in weeks without hiring delays.",
  },
  {
    question: "How fast can Edyll Services ship a production-ready MVP?",
    answer:
      "Most MVPs launch to live paying users in 4–6 weeks. Week 1 locks scope and clickable UI flows, Week 2 delivers your first live staging URL, Week 3 wires auth and billing, and Week 4–6 completes QA and production deployment.",
  },
  {
    question: "Do clients own 100% of the source code and IP?",
    answer:
      "Yes. Every line of code, database migration, and deployment config lives inside your own GitHub repository and deploys directly to your own Cloudflare or AWS cloud account from day one. There is zero proprietary framework lock-in.",
  },
  {
    question: "What real software products has Edyll Services shipped?",
    answer:
      "Our engineering team has shipped 7 products across fintech, ERP SaaS, mobile, Web3, and sports analytics: KryptoSlider (Polygon P2P escrow desk), Cenvora (GST billing ERP with 50+ businesses live), Credbird (Flutter fintech app on Google Play), PinkSurfing, Hovr, Plenty, and Wizard of Odds.",
  },
  {
    question: "How does Edyll Services compare to freelancers, agencies, or no-code tools?",
    answer:
      "Unlike solo freelancers, you get a coordinated build pod covering design, engineering, and launch. Unlike traditional agencies, you talk directly to builders without bloated retainers. Unlike no-code tools, you own a fast TypeScript, Next.js, and PostgreSQL codebase built to scale without rewrites.",
  },
];

export function HomeFaq() {
  return (
    <section
      id="faq"
      className="border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24 text-[#081B2C]"
    >
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <div className="mx-auto max-w-4xl safe-px sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#006D68]">
          05 // Direct Answers (FAQ)
        </p>
        <h2 className="mt-2 font-display text-fluid-h2 font-bold text-[#081B2C]">
          Straight answers about building your software with Edyll.
        </h2>

        <div className="mt-10 divide-y divide-slate-300 border-t border-b border-slate-300">
          {homeFaqs.map((faq) => (
            <article key={faq.question} className="py-6">
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#081B2C]">
                {faq.question}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600 max-w-[68ch]">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
