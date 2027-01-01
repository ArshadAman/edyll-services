"use client";

import { CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [interest, setInterest] = useState("MVP Build (4–6 Weeks)");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    if (!name.trim() || !email.includes("@") || !company.trim()) {
      setError("Please enter your name, a valid email, and company or project name.");
      return;
    }

    if (!consent) {
      setError(
        "Please confirm your consent to our Privacy Policy and Terms & Conditions before submitting."
      );
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          interest,
          notes: notes.trim(),
          consent: true,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(
          data.error ||
            "Failed to send request. Please email edyll.services@gmail.com directly."
        );
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Network error while submitting. Please email edyll.services@gmail.com.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="border border-[#00A8A0]/40 bg-white p-8 sm:p-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center bg-[#00A8A0]/15 text-[#008A83]">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-bold text-[#081B2C]">
          Inquiry Received
        </h2>
        <p className="mt-2 mx-auto max-w-md text-sm text-slate-600 leading-relaxed">
          Thanks, <span className="font-semibold text-[#081B2C]">{name}</span>.
          We received your request for{" "}
          <span className="font-semibold text-[#081B2C]">{interest}</span> and
          will reply to <span className="font-mono">{email}</span> within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setCompany("");
            setNotes("");
            setConsent(false);
          }}
          className="mt-6 min-h-[44px] border border-slate-300 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#081B2C] hover:bg-slate-50 cursor-pointer"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-slate-300 bg-white p-6 sm:p-8 space-y-5"
      noValidate
    >
      {error && (
        <div
          role="alert"
          className="border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
        >
          {error}
        </div>
      )}

      <div>
        <label
          htmlFor="contact-name"
          className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#081B2C]"
        >
          Full Name *
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Alex Morgan"
          className="mt-1.5 w-full min-h-[46px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#081B2C] focus:border-[#00A8A0]"
          required
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#081B2C]"
          >
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full min-h-[46px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#081B2C] focus:border-[#00A8A0]"
            required
          />
        </div>
        <div>
          <label
            htmlFor="contact-company"
            className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#081B2C]"
          >
            Company / Project *
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Your startup or team"
            className="mt-1.5 w-full min-h-[46px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#081B2C] focus:border-[#00A8A0]"
            required
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-interest"
          className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#081B2C]"
        >
          What Are You Looking to Build?
        </label>
        <select
          id="contact-interest"
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className="mt-1.5 w-full min-h-[46px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#081B2C] focus:border-[#00A8A0]"
        >
          <option>MVP Build (4–6 Weeks)</option>
          <option>Custom Web App / SaaS</option>
          <option>Mobile App (iOS &amp; Android)</option>
          <option>AI Feature / Automation</option>
          <option>UI/UX Design &amp; Prototype</option>
          <option>Ongoing Engineering Support</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-notes"
          className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#081B2C]"
        >
          Tell Us About Your Idea (Optional)
        </label>
        <textarea
          id="contact-notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g., Building a B2B SaaS MVP for clinic scheduling with Stripe billing and automated reminders..."
          className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#081B2C] focus:border-[#00A8A0]"
        />
      </div>

      <div className="flex items-start gap-3 pt-1">
        <input
          id="contact-consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
          className="mt-1 h-4 w-4 shrink-0 accent-[#00A8A0] cursor-pointer"
        />
        <label
          htmlFor="contact-consent"
          className="text-xs leading-relaxed text-slate-600 cursor-pointer"
        >
          I consent to Edyll Services processing my submitted details solely to
          respond to this project inquiry, in accordance with the{" "}
          <Link
            href="/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#006D68] underline underline-offset-2 hover:text-[#081B2C]"
          >
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link
            href="/terms-and-conditions"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#006D68] underline underline-offset-2 hover:text-[#081B2C]"
          >
            Terms &amp; Conditions
          </Link>
          . You may withdraw consent at any time. *
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#00A8A0] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#04101A] hover:bg-[#00C4B8] transition-colors disabled:opacity-60 cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending Inquiry...
          </>
        ) : (
          "Send Project Inquiry"
        )}
      </button>
    </form>
  );
}
