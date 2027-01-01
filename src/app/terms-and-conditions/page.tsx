import Link from "next/link";
import {
  LegalDocumentLayout,
  LegalSection,
  type LegalTocItem,
} from "@/components/LegalDocumentLayout";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL, buildMetadata } from "@/lib/seo";

const EFFECTIVE_DATE = "January 2, 2027";
const LAST_UPDATED = "January 2, 2027";

export const metadata = buildMetadata({
  title: "Terms & Conditions | Edyll Services",
  description:
    "Terms and conditions governing use of edyllservices.in, project inquiries, intellectual property, service engagements, disclaimers, limitation of liability, and governing law.",
  path: "/terms-and-conditions",
  keywords: [
    "Edyll Services terms and conditions",
    "terms of service",
    "software development terms",
    "MVP engineering agreement",
  ],
});

const toc: LegalTocItem[] = [
  { id: "acceptance", label: "Acceptance of Terms" },
  { id: "about-edyll", label: "About Edyll Services" },
  { id: "scope-and-sow", label: "Website Terms vs. Client Contracts" },
  { id: "acceptable-use", label: "Acceptable Use of the Website" },
  { id: "inquiries-and-estimates", label: "Inquiries, MVP Planner & Estimates" },
  { id: "intellectual-property", label: "Intellectual Property & Portfolio" },
  { id: "client-ip-and-payment", label: "Client Engagement Terms & IP Transfer" },
  { id: "confidentiality", label: "Confidentiality & NDAs" },
  { id: "third-party-services", label: "Third-Party Services & Links" },
  { id: "disclaimers", label: "Disclaimers & No Outcome Guarantees" },
  { id: "liability", label: "Limitation of Liability" },
  { id: "indemnification", label: "Indemnification" },
  { id: "suspension", label: "Suspension & Termination" },
  { id: "governing-law", label: "Governing Law & Jurisdiction" },
  { id: "general", label: "General Provisions & Contact" },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalDocumentLayout
      eyebrow="Legal & Service Terms"
      title="Terms & Conditions"
      summary="These Terms & Conditions govern your access to and use of edyllservices.in, our interactive planning tools and inquiry forms, and establish baseline terms for prospective software engineering engagements with Edyll Services."
      effectiveDate={EFFECTIVE_DATE}
      lastUpdated={LAST_UPDATED}
      jurisdictionBadge="Laws of India • Indore, MP"
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Terms & Conditions", href: "/terms-and-conditions" },
      ]}
      toc={toc}
      relatedLink={{
        label: "Privacy Policy",
        href: "/privacy-policy",
        description:
          "Learn how we collect, use, and protect personal data under the EU/UK GDPR and India's DPDP Act, 2023.",
      }}
    >
      <div className="border-l-4 border-[#00A8A0] bg-[#F4F6F8] p-4 sm:p-5 text-sm text-slate-700">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#006D68]">
          Key Highlights
        </p>
        <ul className="mt-2 list-disc pl-5 space-y-1.5">
          <li>
            Submitting an inquiry or using the MVP Planner does{" "}
            <strong>not</strong> create a binding service contract or obligation
            to hire.
          </li>
          <li>
            For paid software engagements, your signed Master Services Agreement
            (MSA), Statement of Work (SOW), or written proposal{" "}
            <strong>overrides</strong> these website terms where there is any
            conflict.
          </li>
          <li>
            Upon full payment under a client agreement,{" "}
            <strong>100% of custom deliverable code and IP</strong> transfers to
            the client (excluding pre-existing tools and open-source libraries).
          </li>
        </ul>
      </div>

      <LegalSection id="acceptance" number="01" title="Acceptance of Terms">
        <p>
          By accessing, browsing, or using{" "}
          <Link href="/" className="text-[#006D68] underline underline-offset-2">
            {SITE_URL}
          </Link>{" "}
          (the &ldquo;Website&rdquo;), or by submitting an inquiry through our
          forms, you agree to be bound by these Terms &amp; Conditions
          (&ldquo;Terms&rdquo;) and our{" "}
          <Link
            href="/privacy-policy"
            className="text-[#006D68] underline underline-offset-2"
          >
            Privacy Policy
          </Link>
          . If you do not agree with these Terms, please discontinue use of the
          Website.
        </p>
        <p>
          You represent that you are at least <strong>18 years of age</strong>{" "}
          and legally capable of entering into a binding agreement. If you use
          the Website on behalf of a company or other entity, you represent that
          you have authority to bind that entity to these Terms.
        </p>
      </LegalSection>

      <LegalSection id="about-edyll" number="02" title="About Edyll Services">
        <p>
          <strong>{SITE_NAME}</strong> (&ldquo;Edyll,&rdquo; &ldquo;we,&rdquo;
          &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is a custom software
          engineering and MVP development practice (sole proprietorship /
          independent brand) operating from{" "}
          <strong>Indore, Madhya Pradesh, India</strong>, providing web
          application, SaaS, mobile application, UI/UX prototyping, AI
          integration, and launch engineering services to clients worldwide.
        </p>
      </LegalSection>

      <LegalSection id="scope-and-sow" number="03" title="Website Terms vs. Client Contracts">
        <p>
          These Terms apply to your general use of the Website and establish
          baseline terms for service inquiries. When you hire {SITE_NAME} for a
          project, both parties execute a written agreement—such as a Master
          Services Agreement (MSA), Statement of Work (SOW), or accepted project
          proposal (collectively, a &ldquo;Client Agreement&rdquo;).
        </p>
        <p>
          <strong>Order of Precedence:</strong> If any provision of these
          website Terms conflicts with a signed Client Agreement, the signed
          Client Agreement takes precedence with respect to that specific
          project, deliverables, pricing, milestones, warranties, and IP
          assignment.
        </p>
      </LegalSection>

      <LegalSection id="acceptable-use" number="04" title="Acceptable Use of the Website">
        <p>You agree to use the Website only for lawful purposes. You must not:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            Attempt to gain unauthorized access to our servers, edge functions,
            APIs (including <code className="text-xs">/api/demo</code>), or
            connected third-party services;
          </li>
          <li>
            Probe, scan, vulnerability-test, disrupt, or overload the Website
            through DDoS attacks, automated scraping, or spam submissions;
          </li>
          <li>
            Submit false, misleading, unlawful, defamatory, infringing, or
            malicious content via our contact forms;
          </li>
          <li>
            Use our Website content, brand marks, or case studies to impersonate
            Edyll Services or misrepresent an affiliation; or
          </li>
          <li>
            Upload or transmit viruses, malware, or any code designed to impair
            the Website&apos;s security or performance.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="inquiries-and-estimates" number="05" title="Inquiries, MVP Planner & Estimates">
        <p>
          Information presented on the Website—including typical timelines (such
          as &ldquo;4–6 weeks&rdquo;), interactive{" "}
          <Link
            href="/mvp-planner"
            className="text-[#006D68] underline underline-offset-2"
          >
            MVP Planner
          </Link>{" "}
          outputs, guides, comparisons, and illustrative architecture scopes—is
          provided for general informational and scoping purposes only.
        </p>
        <p>
          Estimates, timelines, and recommendations are{" "}
          <strong>non-binding</strong> and depend on finalized requirements,
          integrations, third-party approvals, and client responsiveness.
          Submitting an inquiry form or requesting a discovery call does not
          create a binding contract, client relationship, or fiduciary duty
          until a written Client Agreement is signed by both parties.
        </p>
      </LegalSection>

      <LegalSection id="intellectual-property" number="06" title="Intellectual Property & Portfolio">
        <p>
          All content on the Website—including text, source code, layout,
          graphics, logos, brand marks, icons, guides, and visual assets—is the
          property of {SITE_NAME} or its licensors and is protected by
          applicable copyright, trademark, and intellectual property laws.
        </p>
        <p>
          You are granted a limited, non-exclusive, revocable license to view
          and share links to the Website for personal or internal business
          evaluation. You may not copy, republish, modify, redistribute, or
          commercially exploit Website content without our prior written consent.
        </p>
        <p>
          Case studies, product names, and logos displayed on the Website
          belong to their respective owners and are shown to illustrate shipped
          engineering work.
        </p>
      </LegalSection>

      <LegalSection id="client-ip-and-payment" number="07" title="Client Engagement Terms & IP Transfer">
        <p>
          Unless explicitly modified by a signed Client Agreement, the following
          baseline principles apply to paid client projects with {SITE_NAME}:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>100% Custom IP Ownership on Full Payment:</strong> Upon
            receipt of full payment for the applicable milestone or project,{" "}
            {SITE_NAME} assigns to the client all right, title, and interest in
            the custom source code, designs, and deliverables specifically
            created for the client under that SOW.
          </li>
          <li>
            <strong>Background Tools &amp; Open-Source Software:</strong>{" "}
            {SITE_NAME} retains ownership of pre-existing libraries, boilerplates,
            internal utilities, and general engineering know-how, granting the
            client a perpetual, royalty-free license to use any such components
            embedded in the deliverables. Third-party open-source packages remain
            governed by their respective open-source licenses.
          </li>
          <li>
            <strong>Client-Supplied Materials:</strong> The client retains
            ownership of all content, specs, data, and assets supplied to us and
            represents that they hold all rights necessary for us to use them in
            building the project.
          </li>
          <li>
            <strong>Milestones &amp; Scope Changes:</strong> Work is typically
            billed against agreed milestones. Requests outside the agreed SOW
            scope are quoted and approved in writing prior to execution.
          </li>
          <li>
            <strong>Delays &amp; Dependencies:</strong> Delivery schedules rely
            on timely client feedback, approvals, credentials, and third-party
            services (such as app store reviews or payment provider KYC).
            Delays in dependencies extend timelines accordingly.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="confidentiality" number="08" title="Confidentiality & NDAs">
        <p>
          We treat non-public project inquiries and scoping details with
          reasonable care. However, sending an unsolicited idea or general
          concept through a public contact form does not establish formal
          confidentiality obligations equivalent to a signed Non-Disclosure
          Agreement (NDA).
        </p>
        <p>
          If you plan to share sensitive trade secrets, proprietary algorithms,
          or regulated data, please request a mutual NDA by emailing{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Mutual%20NDA%20Request`}
            className="text-[#006D68] underline underline-offset-2"
          >
            {CONTACT_EMAIL}
          </a>{" "}
          before sharing those details.
        </p>
      </LegalSection>

      <LegalSection id="third-party-services" number="09" title="Third-Party Services & Links">
        <p>
          The Website and client software builds may integrate with or link to
          third-party platforms—such as cloud hosts (Cloudflare, AWS, Vercel),
          payment gateways (Stripe, Razorpay), authentication tools, app stores
          (Apple App Store, Google Play), email providers (Resend), or AI APIs.
        </p>
        <p>
          We do not control third-party services and are not responsible for
          their availability, pricing changes, API deprecations, security
          incidents, app-store rejections, or terms of service. Your use of
          third-party services is governed solely by their respective agreements.
        </p>
      </LegalSection>

      <LegalSection id="disclaimers" number="10" title="Disclaimers & No Outcome Guarantees">
        <p>
          <strong>Website &ldquo;As Is&rdquo;:</strong> The Website and all
          informational content are provided on an &ldquo;AS IS&rdquo; and
          &ldquo;AS AVAILABLE&rdquo; basis without warranties of any kind, express
          or implied, including merchantability, fitness for a particular purpose,
          accuracy, or uninterrupted availability.
        </p>
        <p>
          <strong>No Commercial, Revenue, or Regulatory Guarantees:</strong>{" "}
          While we engineer software to professional standards, {SITE_NAME} does
          not guarantee specific commercial outcomes, revenue, user growth,
          fundraising success, search-engine rankings, third-party app-store
          approvals, or regulatory certification of your product. Clients are
          responsible for obtaining independent legal, tax, and compliance
          review for their own businesses and launched products (especially in
          regulated sectors such as FinTech, crypto/Web3, healthcare, or
          payments).
        </p>
      </LegalSection>

      <LegalSection id="liability" number="11" title="Limitation of Liability">
        <p>
          To the fullest extent permitted by applicable law, in no event shall{" "}
          {SITE_NAME}, its founder, engineers, contractors, or affiliates be
          liable for any indirect, incidental, special, consequential, or
          punitive damages—including loss of profits, revenue, business
          opportunity, goodwill, or data—arising out of or related to your use
          of the Website or these Terms, even if advised of the possibility of
          such damages.
        </p>
        <p>
          For claims arising solely from use of the Website (where no paid
          Client Agreement applies), {SITE_NAME}&apos;s total aggregate liability
          shall not exceed <strong>INR 10,000</strong> (or equivalent in your
          local currency). For paid client engagements, liability caps are
          governed by the signed Client Agreement, and unless otherwise stated
          therein, shall not exceed the total fees actually paid by the client
          to {SITE_NAME} for the specific deliverable giving rise to the claim
          in the three (3) months preceding the event.
        </p>
        <p>
          Nothing in these Terms limits liability that cannot be excluded under
          applicable law (such as fraud or willful misconduct).
        </p>
      </LegalSection>

      <LegalSection id="indemnification" number="12" title="Indemnification">
        <p>
          You agree to defend, indemnify, and hold harmless {SITE_NAME}, its
          founder, team members, and contractors from and against any claims,
          damages, liabilities, losses, and reasonable legal expenses arising
          from: (a) your breach of these Terms; (b) your misuse of the Website;
          (c) your violation of any applicable law or third-party rights; or (d)
          content, specifications, or materials you supply to us.
        </p>
      </LegalSection>

      <LegalSection id="suspension" number="13" title="Suspension & Termination">
        <p>
          We may suspend or restrict access to the Website at any time, without
          prior notice, if we reasonably believe you have violated these Terms,
          posed a security risk, or engaged in abusive activity. Clauses that by
          their nature should survive termination—including Intellectual
          Property, Disclaimers, Limitation of Liability, Indemnification, and
          Governing Law—will remain in full force.
        </p>
      </LegalSection>

      <LegalSection id="governing-law" number="14" title="Governing Law & Jurisdiction">
        <p>
          These Terms and any dispute arising out of or relating to the Website
          or these Terms shall be governed by and construed in accordance with
          the <strong>laws of India</strong>, without regard to conflict-of-law
          principles.
        </p>
        <p>
          <strong>Amicable Resolution First:</strong> Before initiating formal
          legal proceedings, both parties agree to attempt in good faith to
          resolve any dispute informally by sending written notice to{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-[#006D68] underline underline-offset-2"
          >
            {CONTACT_EMAIL}
          </a>{" "}
          and allowing <strong>30 calendar days</strong> for good-faith
          discussion.
        </p>
        <p>
          <strong>Exclusive Jurisdiction:</strong> Subject to the above, the
          courts located in <strong>Indore, Madhya Pradesh, India</strong> shall
          have exclusive jurisdiction over any dispute arising out of or in
          connection with these Terms.
        </p>
      </LegalSection>

      <LegalSection id="general" number="15" title="General Provisions & Contact">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Severability:</strong> If any provision of these Terms is
            held invalid or unenforceable, the remaining provisions remain in
            full force and effect.
          </li>
          <li>
            <strong>No Waiver:</strong> Our failure to enforce any right or
            provision under these Terms does not constitute a waiver of that
            right.
          </li>
          <li>
            <strong>Updates to Terms:</strong> We may revise these Terms from
            time to time by posting the updated version on this page with a new
            &ldquo;Last Updated&rdquo; date. Continued use of the Website after
            updates constitutes acceptance of the revised Terms.
          </li>
          <li>
            <strong>Contact Us:</strong> Questions about these Terms may be sent
            to{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-[#006D68] underline underline-offset-2"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            ({SITE_NAME}, Indore, Madhya Pradesh, India).
          </li>
        </ul>
      </LegalSection>
    </LegalDocumentLayout>
  );
}
