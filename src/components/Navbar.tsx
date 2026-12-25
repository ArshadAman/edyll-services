"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/BrandMark";
import { motionTokens } from "@/lib/motion";

const navLinks = [
  { index: "01", label: "Services", href: "/services" },
  { index: "02", label: "Work", href: "/work" },
  { index: "03", label: "MVP Planner", href: "/mvp-planner" },
  { index: "04", label: "Guides", href: "/guides" },
  { index: "05", label: "Why Edyll", href: "/why-edyll" },
];

interface NavbarProps {
  onOpenDemo: () => void;
}

export function Navbar({ onOpenDemo }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/12 bg-[#051320]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between safe-px py-3 sm:px-6 lg:px-8">
        <a
          href="#"
          aria-label="Edyll Services Home"
          className="focus-visible:outline-2 focus-visible:outline-[#00C4B8]"
        >
          <BrandMark variant="light" size="sm" />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group inline-flex items-baseline gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-white py-2"
            >
              <span className="font-mono text-[10px] text-[#00C4B8]/80 group-hover:text-[#00C4B8]">
                {link.index}
              </span>
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <motion.button
            type="button"
            onClick={onOpenDemo}
            whileTap={{ scale: motionTokens.scale.pressed }}
            transition={{ duration: motionTokens.duration.instant }}
            className="hidden sm:inline-flex min-h-[44px] items-center gap-2 border border-[#00C4B8] bg-[#00A8A0] px-4 py-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#04101A] transition-colors hover:bg-[#00C4B8] cursor-pointer"
          >
            Start Your MVP
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center border border-white/15 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: motionTokens.duration.fast }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={motionTokens.spring.soft}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              className="ml-auto flex h-[100dvh] w-full max-w-xs flex-col justify-between border-l border-white/15 bg-[#051320] p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/12 pb-5">
                  <BrandMark variant="light" size="sm" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col divide-y divide-white/10">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[52px] items-center gap-3 text-base font-medium text-slate-200 hover:text-white transition-colors"
                    >
                      <span className="font-mono text-xs text-[#00C4B8]">
                        {link.index}
                      </span>
                      <span>{link.label}</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="border-t border-white/12 pt-5 safe-pb">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenDemo();
                  }}
                  className="flex w-full min-h-[48px] items-center justify-center gap-2 bg-[#00A8A0] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#04101A] hover:bg-[#00C4B8] transition-colors cursor-pointer"
                >
                  Start Your MVP
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
