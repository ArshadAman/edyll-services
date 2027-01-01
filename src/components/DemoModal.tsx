"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Loader2, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { motionTokens } from "@/lib/motion";

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
}

export function DemoModal({ open, onClose }: DemoModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [interest, setInterest] = useState("MVP Build (4–6 Weeks)");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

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
      setError(
        "Network error while submitting. Please check your connection or email edyll.services@gmail.com."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError(null);
    setName("");
    setEmail("");
    setCompany("");
    setNotes("");
    setConsent(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: motionTokens.duration.fast }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: motionTokens.scale.subtle, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: motionTokens.scale.subtle, y: 12 }}
            transition={motionTokens.spring.soft}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-modal-title"
            className="max-h-[90dvh] w-full max-w-lg overflow-y-auto border border-slate-300 bg-white p-6 sm:p-8 text-[#081B2C] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#006D68]">
                  Free 20-Min Discovery Call
                </p>
                <h3
                  id="demo-modal-title"
                  className="mt-1 font-display text-xl font-bold text-[#081B2C]"
                >
                  Scope Your Software or MVP
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project inquiry modal"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center bg-[#00A8A0]/15 text-[#008A83]">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <h4 className="mt-4 font-display text-xl font-bold text-[#081B2C]">
                  Project Inquiry Received
                </h4>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Thanks, <span className="font-semibold text-[#081B2C]">{name}</span>.
                  We&apos;ve received your inquiry for{" "}
                  <span className="font-semibold text-[#081B2C]">{interest}</span>.
                  An engineer from our team will reply to{" "}
                  <span className="font-mono">{email}</span> with a suggested
                  time and initial thoughts within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center bg-[#051320] px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#0d273d] cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                {error && (
                  <div
                    role="alert"
                    className="border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                  >
                    {error}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="demo-name"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#081B2C]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="mt-1.5 w-full min-h-[44px] border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#081B2C] focus:border-[#00A8A0]"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="demo-email"
                      className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#081B2C]"
                    >
                      Email *
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full min-h-[44px] border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#081B2C] focus:border-[#00A8A0]"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="demo-company"
                      className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#081B2C]"
                    >
                      Company / Project *
                    </label>
                    <input
                      id="demo-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your startup or team"
                      className="mt-1.5 w-full min-h-[44px] border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#081B2C] focus:border-[#00A8A0]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="demo-interest"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#081B2C]"
                  >
                    What Are You Looking to Build?
                  </label>
                  <select
                    id="demo-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="mt-1.5 w-full min-h-[44px] border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#081B2C] focus:border-[#00A8A0]"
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
                    htmlFor="demo-notes"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#081B2C]"
                  >
                    Tell Us About Your Idea (Optional)
                  </label>
                  <textarea
                    id="demo-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Building a B2B SaaS MVP for clinic scheduling with Stripe billing and WhatsApp reminders..."
                    className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#081B2C] focus:border-[#00A8A0]"
                  />
                </div>

                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    id="demo-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="mt-1 h-4 w-4 shrink-0 accent-[#00A8A0] cursor-pointer"
                  />
                  <label
                    htmlFor="demo-consent"
                    className="text-xs leading-relaxed text-slate-600 cursor-pointer"
                  >
                    I consent to Edyll Services processing my details solely to
                    respond to this inquiry under the{" "}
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
                    . *
                  </label>
                </div>

                <div className="pt-2 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={submitting}
                    className="min-h-[44px] border border-slate-300 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#00A8A0] px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#04101A] hover:bg-[#00C4B8] transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      "Send Project Inquiry"
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
