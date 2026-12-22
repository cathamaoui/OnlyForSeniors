import Link from "next/link";
import { ArrowRight, Check, Wallet } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";

export const metadata = { title: "Pricing" };

export default function PricingPage() {
  const seniorFeatures = ["Search the directory", "Explore all service categories", "View business profiles", "Contact providers directly"];
  const businessFeatures = ["One business listing with two service types", "One main category included", "Each additional service type: $1/month", "Each additional main category: $2/month", "Public contact details"];
  return (
    <div className="interior-page">
      <PageHero title="Clear, simple pricing" description="The directory is free for seniors and families. Businesses have a planned monthly listing subscription." icon={Wallet} back={{ href: "/", label: "Home" }} />
      <div className="page-shell interior-body grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="design-panel flex flex-col">
          <p className="interior-eyebrow">For seniors and families</p>
          <h2 className="text-2xl font-bold">Free directory access</h2>
          <p className="business-price mt-4">Free</p>
          <ul className="my-6 space-y-3">
            {seniorFeatures.map((feature) => <li key={feature} className="flex gap-2 items-start"><Check size={20} className="text-brand shrink-0 mt-1" aria-hidden="true" /> {feature}</li>)}
          </ul>
          <Link href="/categories/" className="secondary-action mt-auto">Browse services <ArrowRight size={19} aria-hidden="true" /></Link>
        </section>
        <section className="design-panel flex flex-col">
          <p className="interior-eyebrow">For service providers</p>
          <h2 className="text-2xl font-bold">Business listing</h2>
          <p className="mt-4"><strong className="business-price">$10</strong> <span className="text-slate-600">CAD / month base price + applicable taxes</span></p>
          <ul className="my-6 space-y-3">
            {businessFeatures.map((feature) => <li key={feature} className="flex gap-2 items-start"><Check size={20} className="text-brand shrink-0 mt-1" aria-hidden="true" /> {feature}</li>)}
          </ul>
          <Link href="/for-businesses/" className="primary-action mt-auto">Learn about business listings <ArrowRight size={19} aria-hidden="true" /></Link>
          <p className="mt-3 text-sm text-slate-600">Online registration and payment are in preview.</p>
        </section>
      </div>
    </div>
  );
}
