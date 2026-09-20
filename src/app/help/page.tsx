import Link from "next/link";
import { Phone, Mail, MessageCircle } from "lucide-react";

export const metadata = {
  title: "Help & Support",
  description: "Get help using OnlyForSeniors.ca",
};

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-page">
      <div className="max-w-3xl mx-auto px-4 py-12 sm:py-16">
        <h1 className="font-display font-medium text-4xl sm:text-5xl text-navy mb-3 text-center">
          Help &amp; Support
        </h1>
        <p className="text-lg sm:text-xl text-muted text-center mb-10">
          We&apos;re here for you. Pick the way that works best.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <a
            href="tel:1-800-555-0199"
            className="bg-white rounded-2xl shadow-sm p-6 text-center hover:border-stone-900 transition-colors"
          >
            <span aria-hidden="true" className="inline-flex items-center justify-center w-12 h-12 bg-stone-900 text-white rounded-xl mb-3">
              <Phone className="w-6 h-6" strokeWidth={2.25} />
            </span>
            <h2 className="font-display font-medium text-xl text-navy">Call us</h2>
            <p className="text-navy font-bold">1-800-555-0199</p>
            <p className="text-base text-muted mt-1">Mon–Fri, 9am–5pm ET</p>
          </a>

          <a
            href="mailto:hello@onlyforseniors.ca"
            className="bg-white rounded-2xl shadow-sm p-6 text-center hover:border-stone-900 transition-colors"
          >
            <span aria-hidden="true" className="inline-flex items-center justify-center w-12 h-12 bg-stone-900 text-white rounded-xl mb-3">
              <Mail className="w-6 h-6" strokeWidth={2.25} />
            </span>
            <h2 className="font-display font-medium text-xl text-navy">Email us</h2>
            <p className="text-navy font-bold">hello@onlyforseniors.ca</p>
            <p className="text-base text-muted mt-1">We reply within 1 business day</p>
          </a>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mt-8">
          <h2 className="font-display font-medium text-2xl text-navy mb-4 flex items-center gap-3">
            <span aria-hidden="true" className="inline-flex items-center justify-center w-9 h-9 bg-stone-900 text-white rounded-lg">
              <MessageCircle className="w-5 h-5" strokeWidth={2.25} />
            </span>
            Common Questions
          </h2>

          <div className="space-y-2">
            <details className="border-b border-border pb-3 group">
              <summary className="font-bold text-lg cursor-pointer text-navy list-none flex items-center justify-between">
                Is OnlyForSeniors.ca free to use?
                <span aria-hidden="true" className="text-stone-500 group-open:rotate-180 transition-transform">›</span>
              </summary>
              <p className="mt-2 text-muted">
                Yes! Searching and contacting businesses is completely free for seniors.
                Business owners pay $10/month to be listed.
              </p>
            </details>
            <details className="border-b border-border pb-3 group">
              <summary className="font-bold text-lg cursor-pointer text-navy list-none flex items-center justify-between">
                How do I know a business is trustworthy?
                <span aria-hidden="true" className="text-stone-500 group-open:rotate-180 transition-transform">›</span>
              </summary>
              <p className="mt-2 text-muted">
                Look for the verified badge. Read reviews from other seniors.
                Every business must agree to our senior-friendly service standards.
              </p>
            </details>
            <details className="border-b border-border pb-3 group">
              <summary className="font-bold text-lg cursor-pointer text-navy list-none flex items-center justify-between">
                I&apos;m not comfortable using a computer. Can I still use the site?
                <span aria-hidden="true" className="text-stone-500 group-open:rotate-180 transition-transform">›</span>
              </summary>
              <p className="mt-2 text-muted">
                Absolutely! Tap the call button on any business to dial them
                directly — no typing needed. Or call us at 1-800-555-0199 and we&apos;ll help.
              </p>
            </details>
            <details className="border-b border-border pb-3 group">
              <summary className="font-bold text-lg cursor-pointer text-navy list-none flex items-center justify-between">
                Can I use the site on my phone or tablet?
                <span aria-hidden="true" className="text-stone-500 group-open:rotate-180 transition-transform">›</span>
              </summary>
              <p className="mt-2 text-muted">
                Yes. The site works on any device — phone, tablet, or computer. Buttons
                are large and easy to tap.
              </p>
            </details>
            <details className="group">
              <summary className="font-bold text-lg cursor-pointer text-navy list-none flex items-center justify-between">
                Do you sell my information?
                <span aria-hidden="true" className="text-stone-500 group-open:rotate-180 transition-transform">›</span>
              </summary>
              <p className="mt-2 text-muted">
                Never. We respect your privacy. Read our{" "}
                <Link href="/privacy" className="underline text-navy font-bold hover:text-navy">Privacy Policy</Link>.
              </p>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}
