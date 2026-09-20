import Link from "next/link";
import { Phone, Facebook, Instagram, Twitter, Linkedin, Youtube } from "lucide-react";

/**
 * Footer — DomainMarket-inspired dark navy footer.
 *
 * 4-column layout mirroring the reference: brand block (logo + tagline +
 * phone + socials), "Find a domain" links, "Learn" links, "Company" links.
 * Bottom strip is copyright + tagline row.
 */
export function Footer() {
  const findLinks = [
    { href: "/categories/", label: "Browse categories" },
    { href: "/search/", label: "Search" },
    { href: "/categories/news/", label: "Events" },
    { href: "/how-it-works/", label: "How It Works" },
  ];
  const learnLinks = [
    { href: "/about/", label: "About us" },
    { href: "/for-businesses/", label: "For businesses" },
    { href: "/pricing/", label: "Pricing" },
    { href: "/help/", label: "Help" },
  ];
  const companyLinks = [
    { href: "/contact/", label: "Contact" },
    { href: "/accessibility/", label: "Accessibility" },
    { href: "/privacy/", label: "Privacy" },
    { href: "/terms/", label: "Terms" },
  ];

  return (
    <footer className="bg-navy text-white mt-16 sm:mt-24">
      {/* Top: 4-column grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1 — brand */}
        <div>
          <Link href="/" aria-label="Only For Seniors — home">
            <span className="font-display font-bold text-2xl text-white">
              Only For Seniors
            </span>
          </Link>
          <p className="mt-3 text-base text-white/70 leading-relaxed max-w-xs">
            Canada&apos;s senior directory. No ads. No spam. Just the people who can help.
          </p>
          {/* Help line */}
          <p className="mt-5 text-sm text-white/60 uppercase tracking-wider font-display font-semibold">
            Call our help line
          </p>
          <a
            href="tel:1-855-555-0123"
            className="inline-flex items-center gap-2 mt-1 font-display font-black text-2xl text-white hover:text-brand-300"
          >
            <Phone className="w-5 h-5 text-brand-400" strokeWidth={2} />
            1-855-555-0123
          </a>
          {/* Socials */}
          <div className="mt-6 flex items-center gap-3">
            {[
              { Icon: Facebook, label: "Facebook" },
              { Icon: Instagram, label: "Instagram" },
              { Icon: Twitter, label: "Twitter" },
              { Icon: Linkedin, label: "LinkedIn" },
              { Icon: Youtube, label: "YouTube" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-9 h-9 rounded-md bg-white/10 hover:bg-brand-600 transition-colors flex items-center justify-center"
              >
                <Icon className="w-4 h-4 text-white" strokeWidth={1.75} />
              </a>
            ))}
          </div>
        </div>

        {/* Column 2 — Find */}
        <div>
          <h3 className="text-sm font-display font-bold uppercase tracking-wider text-white/80 mb-4">
            Find a service
          </h3>
          <ul className="flex flex-col gap-2">
            {findLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex items-center min-h-touch py-1 text-base text-white/85 hover:text-brand-300 transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 — Learn */}
        <div>
          <h3 className="text-sm font-display font-bold uppercase tracking-wider text-white/80 mb-4">
            Learn
          </h3>
          <ul className="flex flex-col gap-2">
            {learnLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex items-center min-h-touch py-1 text-base text-white/85 hover:text-brand-300 transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4 — Company */}
        <div>
          <h3 className="text-sm font-display font-bold uppercase tracking-wider text-white/80 mb-4">
            Company
          </h3>
          <ul className="flex flex-col gap-2">
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex items-center min-h-touch py-1 text-base text-white/85 hover:text-brand-300 transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-white/10 bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()} Only For Seniors · Made with care in Canada
          </p>
          <p className="text-sm text-white/60">
            Built for Canadian seniors
          </p>
        </div>
      </div>
    </footer>
  );
}
