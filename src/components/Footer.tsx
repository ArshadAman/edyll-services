import { Globe, Mail } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { servicePillars } from "@/data/services";

export function Footer() {
  return (
    <footer className="bg-[#051320] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl safe-px py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <BrandMark variant="light" size="md" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Custom software engineering and MVP development partner helping
              founders and businesses turn ideas into live, scalable products.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm text-slate-300">
              <Mail className="h-4 w-4 text-[#00C4B8]" aria-hidden="true" />
              <a
                href="mailto:edyll.services@gmail.com"
                className="hover:text-white transition-colors"
              >
                edyll.services@gmail.com
              </a>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
              <Globe className="h-4 w-4 text-[#00C4B8] shrink-0" aria-hidden="true" />
              Remote-first • Serving founders worldwide
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-white">
              What We Build
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {servicePillars.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.id}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-white">
              Explore Hubs
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/industries" className="hover:text-white transition-colors">
                  Industries (8)
                </Link>
              </li>
              <li>
                <Link href="/technologies" className="hover:text-white transition-colors">
                  Technologies (8)
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-white transition-colors">
                  Solutions (6)
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-white transition-colors">
                  Comparisons (4)
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-white transition-colors">
                  Shipped Work (7)
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/why-edyll" className="hover:text-white transition-colors">
                  Why Edyll
                </Link>
              </li>
              <li>
                <Link href="/mvp-planner" className="hover:text-white transition-colors">
                  MVP Planner
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-white transition-colors">
                  Founder Guides
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Start Your MVP
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" className="hover:text-white transition-colors">
                  Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Edyll Services. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="/privacy-policy"
              className="text-slate-400 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="text-slate-400 hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <span className="hidden sm:inline text-slate-700" aria-hidden="true">
              •
            </span>
            <p className="text-slate-500">
              Products built &amp; shipped by our engineering team.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
