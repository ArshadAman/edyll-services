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
  title: "Privacy Policy (GDPR & DPDP Compliant) | Edyll Services",
  description:
    "How Edyll Services collects, uses, stores, and protects your personal data under the EU/UK GDPR and India's Digital Personal Data Protection (DPDP) Act, 2023.",
  path: "/privacy-policy",
  keywords: [
    "Edyll Services privacy policy",
    "GDPR privacy policy",
    "DPDP Act 2023 privacy notice",
    "data protection policy India",
  ],
});

const toc: LegalTocItem[] = [
  { id: "who-we-are", label: "Who We Are (Controller / Data Fiduciary)" },
  { id: "scope", label: "Scope & Applicability" },
  { id: "data-we-collect", label: "Personal Data We Collect" },
  { id: "purposes-and-lawful-basis", label: "Purposes & Lawful Basis" },
  { id: "consent", label: "Consent & Right to Withdraw" },
  { id: "cookies-and-tracking", label: "Cookies & Analytics" },
  { id: "sharing-and-processors", label: "Data Sharing & Sub-Processors" },
  { id: "international-transfers", label: "International Data Transfers" },
  { id: "retention", label: "Data Retention" },
  { id: "security", label: "Security & Breach Notification" },
  { id: "your-rights", label: "Your Privacy Rights (GDPR & DPDP)" },
  { id: "children", label: "Children's Data" },
  { id: "third-party-links", label: "Third-Party Links & Client Projects" },
  { id: "grievance-officer", label: "Grievance Officer & Complaints" },
  { id: "updates", label: "Changes to This Policy" },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      eyebrow="Legal & Data Protection"
      title="Privacy Policy"
      summary="Plain-language transparency on how Edyll Services collects, uses, protects, and deletes personal data in accordance with the EU/UK General Data Protection Regulation (GDPR) and India's Digital Personal Data Protection (DPDP) Act, 2023."
      effectiveDate={EFFECTIVE_DATE}
      lastUpdated={LAST_UPDATED}
      jurisdictionBadge="GDPR & DPDP Act 2023"
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Privacy Policy", href: "/privacy-policy" },
      ]}
      toc={toc}
      relatedLink={{
        label: "Terms & Conditions",
        href: "/terms-and-conditions",
        description:
          "Read the rules governing use of our website, inquiry submissions, intellectual property, and client service engagements.",
      }}
    >
      <div className="border-l-4 border-[#00A8A0] bg-[#F4F6F8] p-4 sm:p-5 text-sm text-slate-700">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#006D68]">
          Quick Summary
        </p>
        <ul className="mt-2 list-disc pl-5 space-y-1.5">
          <li>
            We only collect personal data you voluntarily submit in our project
            inquiry forms or direct emails, plus essential technical logs
            needed to deliver and secure the site.
          </li>
          <li>
            We do <strong>not</strong> sell your personal data, run third-party
            advertising pixels, or use invasive tracking cookies.
          </li>
          <li>
            You can withdraw consent, request a copy of your data, correct
            inaccuracies, or ask us to delete your data at any time by emailing{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-[#006D68] underline underline-offset-2"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </li>
        </ul>
      </div>

      <LegalSection id="who-we-are" number="01" title="Who We Are (Controller / Data Fiduciary)">
        <p>
          This Privacy Policy explains how <strong>{SITE_NAME}</strong>{" "}
          (&ldquo;Edyll,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
          &ldquo;our&rdquo;), an independent software engineering and MVP
          development practice (sole proprietorship / brand operating from{" "}
          <strong>Indore, Madhya Pradesh, India</strong>), handles personal data
          collected through{" "}
          <Link href="/" className="text-[#006D68] underline underline-offset-2">
            {SITE_URL}
          </Link>{" "}
          and direct communications.
        </p>
        <p>
          For the purposes of the EU/UK General Data Protection Regulation
          (&ldquo;GDPR&rdquo; / &ldquo;UK GDPR&rdquo;), Edyll Services acts as
          the <strong>Data Controller</strong>. For the purposes of India&apos;s
          Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;),
          Edyll Services acts as the <strong>Data Fiduciary</strong>.
        </p>
        <div className="border border-slate-200 bg-[#F4F6F8] p-4 font-mono text-xs text-[#081B2C] space-y-1">
          <p>
            <strong>Entity / Brand:</strong> {SITE_NAME} (Operating from India)
          </p>
          <p>
            <strong>Location:</strong> Indore, Madhya Pradesh, India
          </p>
          <p>
            <strong>Privacy &amp; Grievance Contact:</strong>{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-[#006D68] underline underline-offset-2"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </LegalSection>

      <LegalSection id="scope" number="02" title="Scope & Applicability">
        <p>This Privacy Policy applies to personal data we process when you:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Visit or browse any page on {SITE_URL};</li>
          <li>
            Submit a project or discovery-call inquiry via our Contact page or
            Scope Your MVP modal;
          </li>
          <li>
            Communicate with us directly via email, messaging, or scheduled
            discovery calls; or
          </li>
          <li>
            Engage with us as a prospective or active client (unless a separate
            Data Processing Agreement or Master Services Agreement states
            otherwise).
          </li>
        </ul>
        <p>
          Where Edyll Services builds software for clients and processes end-user
          data strictly on a client&apos;s instructions, the client is the Data
          Controller / Data Fiduciary for that product&apos;s end users, and our
          processing is governed by the applicable client agreement or Data
          Processing Addendum (DPA).
        </p>
      </LegalSection>

      <LegalSection id="data-we-collect" number="03" title="Personal Data We Collect">
        <p>
          We follow the principle of <strong>data minimization</strong>—we only
          collect data that is necessary for the specific purpose stated at the
          time of collection:
        </p>
        <div className="overflow-x-auto border border-slate-200">
          <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F4F6F8] font-mono text-[11px] uppercase tracking-wider text-[#081B2C]">
                <th className="p-3 font-semibold">Category</th>
                <th className="p-3 font-semibold">Examples</th>
                <th className="p-3 font-semibold">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="p-3 font-semibold text-[#081B2C] align-top">
                  Inquiry &amp; Contact Data
                </td>
                <td className="p-3 align-top">
                  Full name, work/personal email address, company or project
                  name, selected service/area of interest, and optional project
                  scope notes.
                </td>
                <td className="p-3 align-top">
                  Provided directly by you via our Contact form, Demo/Scope
                  modal, or email.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#081B2C] align-top">
                  Client Communication Data
                </td>
                <td className="p-3 align-top">
                  Email correspondence, discovery call notes, proposals, and
                  project scoping details you choose to share.
                </td>
                <td className="p-3 align-top">
                  Direct interaction between you and our team.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#081B2C] align-top">
                  Technical &amp; Security Logs
                </td>
                <td className="p-3 align-top">
                  IP address, browser type/version, device type, operating system,
                  request timestamp, and error diagnostics processed at the edge
                  to serve the site and prevent abuse or DDoS attacks.
                </td>
                <td className="p-3 align-top">
                  Automatically generated by our hosting infrastructure
                  (Cloudflare).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <strong>Sensitive Personal Data:</strong> Please do not submit
          government ID numbers, payment card details, passwords, health
          records, or other special-category / sensitive personal data through
          our public inquiry forms.
        </p>
        <p>
          <strong>Local Interactive Tools:</strong> Interactive tools on this
          website, such as the{" "}
          <Link
            href="/mvp-planner"
            className="text-[#006D68] underline underline-offset-2"
          >
            MVP Planner
          </Link>
          , operate in your browser and do not transmit your selections to our
          servers unless you explicitly choose to include them in an inquiry
          form or email.
        </p>
      </LegalSection>

      <LegalSection id="purposes-and-lawful-basis" number="04" title="Purposes & Lawful Basis">
        <p>
          We process personal data only where a valid lawful basis exists under
          the GDPR (Article 6) and a legitimate/consented purpose under the DPDP
          Act (Sections 4, 6 &amp; 7):
        </p>
        <div className="overflow-x-auto border border-slate-200">
          <table className="w-full min-w-[560px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F4F6F8] font-mono text-[11px] uppercase tracking-wider text-[#081B2C]">
                <th className="p-3 font-semibold">Purpose of Processing</th>
                <th className="p-3 font-semibold">GDPR Lawful Basis</th>
                <th className="p-3 font-semibold">DPDP Act Basis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="p-3 align-top">
                  Responding to project inquiries, scoping calls, and providing
                  requested quotes or proposals.
                </td>
                <td className="p-3 align-top">
                  Consent (Art. 6(1)(a)) and/or steps prior to entering a
                  contract (Art. 6(1)(b)).
                </td>
                <td className="p-3 align-top">
                  Explicit affirmative consent (Sec. 6) and voluntary provision
                  for requested service.
                </td>
              </tr>
              <tr>
                <td className="p-3 align-top">
                  Performing software engineering or consulting engagements and
                  issuing invoices.
                </td>
                <td className="p-3 align-top">
                  Contractual necessity (Art. 6(1)(b)) and legal obligation
                  (Art. 6(1)(c)).
                </td>
                <td className="p-3 align-top">
                  Consent / legitimate uses permitted under law (Sec. 7).
                </td>
              </tr>
              <tr>
                <td className="p-3 align-top">
                  Website delivery, performance, spam/abuse prevention, and
                  cybersecurity defense.
                </td>
                <td className="p-3 align-top">
                  Legitimate interests in keeping our website secure and
                  available (Art. 6(1)(f)).
                </td>
                <td className="p-3 align-top">
                  Compliance with legal security safeguards and legitimate use.
                </td>
              </tr>
              <tr>
                <td className="p-3 align-top">
                  Complying with tax, accounting, regulatory, or court orders.
                </td>
                <td className="p-3 align-top">
                  Legal obligation (Art. 6(1)(c)).
                </td>
                <td className="p-3 align-top">
                  Compliance with applicable Indian law (Sec. 7).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          We do <strong>not</strong> use your personal data for automated
          decision-making or profiling that produces legal or similarly
          significant effects.
        </p>
      </LegalSection>

      <LegalSection id="consent" number="05" title="Consent & Right to Withdraw">
        <p>
          When you submit an inquiry through our website forms, we ask for your{" "}
          <strong>free, specific, informed, unconditional, and unambiguous</strong>{" "}
          affirmative consent via an unchecked checkbox before processing your
          inquiry data.
        </p>
        <p>
          You may withdraw your consent at any time with the same ease with
          which you gave it by emailing{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Consent%20Withdrawal%20Request`}
            className="text-[#006D68] underline underline-offset-2"
          >
            {CONTACT_EMAIL}
          </a>
          . Withdrawing consent does not affect the lawfulness of processing
          performed prior to withdrawal. Note that withdrawing consent may mean
          we can no longer respond to your inquiry or continue pre-contractual
          scoping discussions.
        </p>
      </LegalSection>

      <LegalSection id="cookies-and-tracking" number="06" title="Cookies & Analytics">
        <p>
          At present, {SITE_URL} does <strong>not</strong> set third-party
          advertising cookies, cross-site tracking pixels, or behavioral
          analytics cookies (such as Meta Pixel or Google Ads remarketing tags).
        </p>
        <p>
          Our edge hosting provider (Cloudflare) may place strictly necessary,
          short-lived security or bot-protection tokens solely to ensure site
          availability, prevent automated abuse, and protect network integrity.
          Because these are strictly necessary for the technical operation and
          security of the website, they do not require a marketing cookie banner
          under the GDPR/ePrivacy Directive or DPDP Act.
        </p>
        <p>
          If we introduce non-essential analytics or marketing cookies in the
          future, we will update this Privacy Policy and obtain your prior
          opt-in consent before loading them.
        </p>
      </LegalSection>

      <LegalSection id="sharing-and-processors" number="07" title="Data Sharing & Sub-Processors">
        <p>
          We never sell, rent, or trade your personal information. We share
          personal data only with trusted infrastructure providers
          (&ldquo;Data Processors&rdquo;) strictly necessary to operate our
          website and communicate with you, under appropriate confidentiality
          and security obligations:
        </p>
        <div className="overflow-x-auto border border-slate-200">
          <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F4F6F8] font-mono text-[11px] uppercase tracking-wider text-[#081B2C]">
                <th className="p-3 font-semibold">Provider</th>
                <th className="p-3 font-semibold">Purpose</th>
                <th className="p-3 font-semibold">Data Involved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="p-3 font-semibold text-[#081B2C] align-top">
                  Cloudflare, Inc.
                </td>
                <td className="p-3 align-top">
                  Global edge hosting (Workers), DNS, SSL/TLS encryption, and
                  DDoS/security protection.
                </td>
                <td className="p-3 align-top">
                  Technical request metadata (IP address, headers, timestamps).
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#081B2C] align-top">
                  Resend, Inc.
                </td>
                <td className="p-3 align-top">
                  Transactional email delivery for project inquiry form
                  submissions sent via <code className="text-xs">/api/demo</code>.
                </td>
                <td className="p-3 align-top">
                  Name, email, company/project, area of interest, and notes you
                  submit.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#081B2C] align-top">
                  Google LLC (Gmail)
                </td>
                <td className="p-3 align-top">
                  Receiving and replying to inquiry emails addressed to{" "}
                  {CONTACT_EMAIL}.
                </td>
                <td className="p-3 align-top">
                  Inquiry details and subsequent email correspondence.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          We may also disclose personal data where strictly required by law,
          court order, or lawful government request, or to establish, exercise,
          or defend legal claims.
        </p>
      </LegalSection>

      <LegalSection id="international-transfers" number="08" title="International Data Transfers">
        <p>
          Edyll Services operates from India and serves founders and businesses
          globally. Because our team is based in India and our infrastructure
          providers (Cloudflare, Resend, Google) operate globally including in
          the United States and the European Union, your personal data may be
          transferred to and processed outside your country of residence.
        </p>
        <p>
          For individuals in the <strong>EEA, UK, or Switzerland</strong>,
          where data is transferred to countries without an adequacy decision,
          we rely on appropriate safeguards recognized under the GDPR, including
          Standard Contractual Clauses (SCCs) incorporated into our service
          providers&apos; data processing terms, alongside encryption in transit
          (HTTPS/TLS).
        </p>
        <p>
          For individuals in <strong>India</strong>, cross-border transfers are
          conducted in compliance with Section 16 of the DPDP Act, 2023, and
          applicable rules or restrictions notified by the Central Government of
          India.
        </p>
      </LegalSection>

      <LegalSection id="retention" number="09" title="Data Retention">
        <p>
          We retain personal data only for as long as necessary to fulfill the
          purpose for which it was collected, unless a longer period is required
          by law:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Project Inquiries (non-clients):</strong> Up to{" "}
            <strong>24 months</strong> after our last communication, after which
            inquiry records are deleted unless you request earlier erasure.
          </li>
          <li>
            <strong>Client &amp; Contract Records:</strong> For the duration of
            the engagement and up to <strong>7–8 years</strong> thereafter as
            required for Indian tax, accounting, and legal limitation periods.
          </li>
          <li>
            <strong>Security &amp; Edge Logs:</strong> Automatically rotated and
            purged on short rolling windows controlled by Cloudflare (typically
            days to weeks).
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="security" number="10" title="Security & Breach Notification">
        <p>
          We implement reasonable technical and organizational safeguards
          designed to protect personal data against unauthorized access, loss,
          alteration, or disclosure, including:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>HTTPS/TLS encryption across all pages and API submissions;</li>
          <li>HTML escaping and input validation on inquiry form payloads;</li>
          <li>
            Access controls limiting inquiry emails to authorized Edyll Services
            personnel using multi-factor authentication; and
          </li>
          <li>
            No storage of public inquiry form submissions in a public database.
          </li>
        </ul>
        <p>
          While no internet transmission is 100% immune to risk, if we become
          aware of a personal data breach that is required to be notified under
          applicable law, we will promptly notify affected individuals and
          relevant authorities (such as the Data Protection Board of India under
          the DPDP Act, and EU/UK supervisory authorities within 72 hours where
          applicable under the GDPR).
        </p>
      </LegalSection>

      <LegalSection id="your-rights" number="11" title="Your Privacy Rights (GDPR & DPDP)">
        <p>
          Depending on where you live, you have strong statutory rights over
          your personal data:
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="border border-slate-200 bg-[#F4F6F8] p-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#081B2C]">
              India — DPDP Act, 2023 Rights
            </h3>
            <ul className="mt-3 list-disc pl-4 space-y-1.5 text-xs sm:text-sm">
              <li>
                <strong>Right to Access Information:</strong> Obtain a summary
                of personal data we process and identities of processors it is
                shared with.
              </li>
              <li>
                <strong>Right to Correction &amp; Erasure:</strong> Request
                correction, completion, updating, or deletion of inaccurate or
                no-longer-necessary data.
              </li>
              <li>
                <strong>Right to Withdraw Consent:</strong> Withdraw previously
                given consent at any time.
              </li>
              <li>
                <strong>Right to Grievance Redressal:</strong> Raise complaints
                directly with our Grievance Officer.
              </li>
              <li>
                <strong>Right to Nominate:</strong> Nominate another individual
                to exercise your rights in the event of death or incapacity.
              </li>
            </ul>
          </div>

          <div className="border border-slate-200 bg-[#F4F6F8] p-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#081B2C]">
              EU / UK — GDPR Rights
            </h3>
            <ul className="mt-3 list-disc pl-4 space-y-1.5 text-xs sm:text-sm">
              <li>
                <strong>Access (Art. 15):</strong> Receive a copy of the
                personal data we hold about you.
              </li>
              <li>
                <strong>Rectification (Art. 16):</strong> Correct inaccurate or
                incomplete personal data.
              </li>
              <li>
                <strong>Erasure (Art. 17):</strong> Request deletion (&ldquo;right
                to be forgotten&rdquo;) where legally applicable.
              </li>
              <li>
                <strong>Restriction &amp; Objection (Art. 18 &amp; 21):</strong>{" "}
                Restrict or object to processing based on legitimate interests.
              </li>
              <li>
                <strong>Data Portability (Art. 20):</strong> Receive your data
                in a structured, commonly used, machine-readable format.
              </li>
            </ul>
          </div>
        </div>
        <p>
          <strong>How to Exercise Your Rights:</strong> Email{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Privacy%20Rights%20Request`}
            className="font-semibold text-[#006D68] underline underline-offset-2"
          >
            {CONTACT_EMAIL}
          </a>{" "}
          with the subject line &ldquo;Privacy Rights Request&rdquo; and specify
          the right you wish to exercise. We may request reasonable verification
          to protect your data from unauthorized disclosure. We respond without
          undue delay and within <strong>30 calendar days</strong> (or any
          shorter timeline required by applicable law).
        </p>
      </LegalSection>

      <LegalSection id="children" number="12" title="Children's Data">
        <p>
          Our website and software engineering services are intended strictly
          for businesses, founders, and adults (<strong>18 years or older</strong>
          ). We do not knowingly collect, process, track, or target personal data
          from children under 18 (as defined under India&apos;s DPDP Act) or
          under 16 (or the applicable age of digital consent under the GDPR).
        </p>
        <p>
          If you believe a child has submitted personal data to us, please email{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-[#006D68] underline underline-offset-2"
          >
            {CONTACT_EMAIL}
          </a>{" "}
          and we will promptly delete it.
        </p>
      </LegalSection>

      <LegalSection id="third-party-links" number="13" title="Third-Party Links & Client Projects">
        <p>
          Our website may link to external websites, live client products, app
          stores, or case studies. We do not control and are not responsible for
          the privacy practices or content of third-party sites. Please review
          the privacy policies of any external site you visit.
        </p>
      </LegalSection>

      <LegalSection id="grievance-officer" number="14" title="Grievance Officer & Complaints">
        <p>
          In accordance with India&apos;s DPDP Act, 2023 and the Information
          Technology Act rules, you may contact our designated Grievance Officer
          regarding any privacy concern, consent withdrawal, or rights request:
        </p>
        <div className="border border-slate-200 bg-[#F4F6F8] p-4 font-mono text-xs text-[#081B2C] space-y-1">
          <p>
            <strong>Designation:</strong> Grievance Officer, {SITE_NAME}
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-[#006D68] underline underline-offset-2"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
          <p>
            <strong>Location:</strong> Indore, Madhya Pradesh, India
          </p>
          <p>
            <strong>Response Target:</strong> Acknowledged promptly; resolved
            within 30 days.
          </p>
        </div>
        <p>
          If you remain unsatisfied after contacting us, you also have the right
          to lodge a complaint with the appropriate supervisory authority:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>India:</strong> The Data Protection Board of India (DPBI),
            once operationalized for grievance escalation under the DPDP Act,
            2023.
          </li>
          <li>
            <strong>European Union / EEA:</strong> Your local Data Protection
            Authority (DPA) in your Member State.
          </li>
          <li>
            <strong>United Kingdom:</strong> The Information Commissioner&apos;s
            Office (ICO).
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="updates" number="15" title="Changes to This Policy">
        <p>
          We may update this Privacy Policy periodically to reflect changes in
          our services, technology stack, or legal requirements. Any updates
          will be posted on this page with an updated &ldquo;Last Updated&rdquo;
          date. Material changes affecting how we process existing personal data
          will be communicated clearly where required by law.
        </p>
      </LegalSection>
    </LegalDocumentLayout>
  );
}
