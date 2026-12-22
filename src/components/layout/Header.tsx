import Link from "next/link";
import { FontResizer } from "@/components/ui/FontResizer";
import { ReadAloud } from "@/components/ui/ReadAloud";
import { BusinessesMenu } from "@/components/layout/BusinessesMenu";
import { MobileMenu } from "@/components/layout/MobileMenu";

export function Header() {
  return (
    // Header — white nav with brand-green info strip above.
    <header className="sticky top-0 z-20 shadow-soft">
      {/* Brand strip — full-width brand green, navy text for high contrast */}
      <div className="bg-brand">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 text-sm">
          <p className="text-white font-display font-semibold flex items-center gap-2">
            <span aria-hidden="true">🇨🇦</span>
            Canada's free senior directory — no ads, ever.
          </p>
          <Link
            href="/for-businesses/"
            className="hidden sm:inline-flex items-center gap-1.5 text-white font-display font-bold hover:underline"
          >
            For business owners <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      {/* Main nav row */}
      <div className="bg-white border-b border-slate-200">
        <div className="header-main-row max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-6">
          {/* Brand block: wordmark only, no tagline */}
          <Link
            href="/"
            aria-label="Only For Seniors — home"
            className="block min-h-touch flex items-center flex-shrink-0"
          >
            <span className="block font-display font-bold text-xl sm:text-2xl text-slate-900 leading-tight">
              Only For Seniors
            </span>
          </Link>

          {/* Desktop nav (>= lg) — bare text links with separators */}
          <nav className="hidden lg:inline-flex items-center gap-4 xl:gap-7">
            <Link
              href="/about/"
              className="text-base font-semibold text-slate-900-600 hover:text-slate-900 hover:underline underline-offset-4 decoration-2"
            >
              About
            </Link>
            <span aria-hidden="true" className="text-slate-900-300">·</span>
            <Link
              href="/categories/news/"
              className="text-base font-semibold text-slate-900-600 hover:text-slate-900 hover:underline underline-offset-4 decoration-2"
            >
              Events
            </Link>
            <span aria-hidden="true" className="text-slate-900-300">·</span>
            <Link
              href="/categories/"
              className="text-base font-semibold text-slate-900-600 hover:text-slate-900 hover:underline underline-offset-4 decoration-2"
            >
              Browse
            </Link>
            <span aria-hidden="true" className="text-slate-900-300">·</span>
            <BusinessesMenu />
            <span aria-hidden="true" className="text-slate-900-300">·</span>
            <Link
              href="/contact/"
              className="text-base font-semibold text-slate-900-600 hover:text-slate-900 hover:underline underline-offset-4 decoration-2"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile (< lg) — hamburger reveals full-screen overlay */}
          <div className="header-access-controls">
            <ReadAloud />
            <FontResizer />
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
