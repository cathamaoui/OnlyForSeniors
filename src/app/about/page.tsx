import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { ArrowLeft, ArrowRight, BadgeCheck, Heart, MapPin, Shield, Mail, Sparkles } from "lucide-react";

export const metadata = {
  title: "About — Only For Seniors",
  description: "About Only For Seniors, Canada's no-ads senior marketplace.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <PageHero title="Help that seniors can trust." icon={Heart}
        back={{ href: "/", label: "Home" }} eyebrow="About Only For Seniors"
        description="A Canadian directory of home care, transportation, health and daily living services for older adults and their families." />
      <div className="page-shell interior-body space-y-6">
        <section className="design-panel">
          <h2 className="interior-section-title">Our mission</h2>
          <p className="text-slate-600 max-w-3xl">We want to make it easier for seniors and families to find the local services they need. The directory is free to browse and supports direct contact with businesses.</p>
        </section>
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <span aria-hidden="true" className="inline-flex items-center justify-center w-10 h-10 bg-stone-900 text-white rounded-lg mb-2">
              <BadgeCheck className="w-5 h-5" strokeWidth={2.25} />
            </span>
            <h3 className="font-display font-medium text-lg text-slate-900">Verified businesses</h3>
            <p className="text-base text-slate-600">
              Every listing is reviewed by a real person. We check basic business details
              before publishing.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <span aria-hidden="true" className="inline-flex items-center justify-center w-10 h-10 bg-stone-900 text-white rounded-lg mb-2">
              <Heart className="w-5 h-5" strokeWidth={2.25} />
            </span>
            <h3 className="font-display font-medium text-lg text-slate-900">No ads, ever</h3>
            <p className="text-base text-slate-600">
              We never show ads. The only way a business appears in search results is by
              being a verified listing.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <span aria-hidden="true" className="inline-flex items-center justify-center w-10 h-10 bg-stone-900 text-white rounded-lg mb-2">
              <MapPin className="w-5 h-5" strokeWidth={2.25} />
            </span>
            <h3 className="font-display font-medium text-lg text-slate-900">Local to you</h3>
            <p className="text-base text-slate-600">
              Filter by city, province, or sub-category to find help close to home.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <span aria-hidden="true" className="inline-flex items-center justify-center w-10 h-10 bg-stone-900 text-white rounded-lg mb-2">
              <Shield className="w-5 h-5" strokeWidth={2.25} />
            </span>
            <h3 className="font-display font-medium text-lg text-slate-900">Your data stays yours</h3>
            <p className="text-base text-slate-600">
              We do not sell your contact information to third parties. Period.
            </p>
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-sm p-6 sm:p-8">
          <h3 className="font-display font-medium text-xl text-slate-900">For business owners</h3>
          <p className="text-slate-600 mt-2">
            Listing on Only For Seniors costs <strong>CAD $10/month</strong>. That pays for
            the review process, hosting, and keeping the site ad-free for users. There is no
            upsell, no "premium" tier, no algorithm tricks. One flat rate, one fair listing.
          </p>
          <Link
            href="/for-businesses/"
            className="primary-action mt-4"
          >
            Learn about business listings
            <ArrowRight className="w-5 h-5" />
          </Link>
        </section>

        <section>
          <h3 className="font-display font-medium text-xl">Get in touch</h3>
          <p className="text-slate-600 mt-2">
            Have a question, a suggestion, or a business to add? We'd love to hear from you.
          </p>
          <Link
            href="/contact/"
            className="secondary-action mt-3"
          >
            <Mail className="w-4 h-4" /> Contact us
          </Link>
        </section>
      </div>
    </div>
  );
}
