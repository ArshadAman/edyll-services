"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { DemoModal } from "@/components/DemoModal";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export interface BreadcrumbItem {
  name: string;
  href: string;
}

interface SubpageShellProps {
  breadcrumbs?: BreadcrumbItem[];
  children: ReactNode;
}

export function SubpageShell({ breadcrumbs, children }: SubpageShellProps) {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F8]">
      <Navbar onOpenDemo={() => setDemoOpen(true)} />
      {breadcrumbs && breadcrumbs.length > 0 && (
        <div className="border-b border-white/10 bg-[#051320] text-slate-400">
          <nav
            aria-label="Breadcrumb"
            className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 safe-px py-3 font-mono text-xs sm:px-6 lg:px-8"
          >
            {breadcrumbs.map((item, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <span key={item.href} className="inline-flex items-center gap-1.5">
                  {idx > 0 && (
                    <ChevronRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                  )}
                  {isLast ? (
                    <span className="text-[#00C4B8]">{item.name}</span>
                  ) : (
                    <Link href={item.href} className="hover:text-white transition-colors">
                      {item.name}
                    </Link>
                  )}
                </span>
              );
            })}
          </nav>
        </div>
      )}
      <main className="flex-1">{children}</main>
      <Footer />
      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
