import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, Check, Mail, MapPin, MessageSquare, Phone, Search, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "For businesses",
  description: "Introduce your services to Canadian seniors and families through Only For Seniors.",
};

const benefits = [
  { icon: Building2, title: "A dedicated profile", text: "Show your business name, services, service area, hours and contact details." },
  { icon: Search, title: "Findable by service", text: "Help people discover your business in the categories relevant to what you offer." },
  { icon: MessageSquare, title: "Direct contact", text: "Give seniors and caregivers straightforward ways to reach your business." },
  { icon: ShieldCheck, title: "A focused directory", text: "A clearly organized, accessible experience designed around the needs of older adults." },
];

const steps = [
  { title: "Tell us about your business", text: "Share your services, location and contact information." },
  { title: "Prepare your listing", text: "Create a profile with your description, photos and relevant categories." },
  { title: "Review before publishing", text: "Confirm your information so people can understand and contact your business." },
];

export default function ForBusinessesPage() {
  return (
    <div className="interior-page">
      <section className="business-marketing-hero">
        <div className="page-shell business-marketing-grid">
          <div>
            <p className="interior-eyebrow">For business owners</p>
            <h1>Connect with the seniors who need your services.</h1>
            <p className="page-hero-description">Introduce your business to older adults and families searching for local support across Canada.</p>
            <div className="profile-contact-row">
              <Link href="/list-business/" className="primary-action">Explore business registration <ArrowRight size={20} aria-hidden="true" /></Link>
              <a href="mailto:hello@onlyforseniors.ca?subject=Business%20listing" className="secondary-action"><Mail size={20} aria-hidden="true" /> Contact our team</a>
            </div>
          </div>
          <div className="business-profile-example">
            <p className="text-sm font-semibold text-brand mb-4">Example business profile</p>
            <div className="business-example-art"><Building2 size={68} strokeWidth={1.2} aria-hidden="true" /></div>
            <div className="flex items-start gap-3 mt-4">
              <span className="service-category-icon"><BadgeCheck size={25} aria-hidden="true" /></span>
              <div><h2 className="text-xl font-bold">Your business name</h2><p className="text-base text-slate-600">Describe your services</p></div>
            </div>
            <p className="flex items-center gap-2 mt-4 text-base text-slate-600"><MapPin size={18} aria-hidden="true" /> Your service area</p>
            <div className="business-example-actions" aria-hidden="true"><span><Phone size={17} /> Call</span><span><Mail size={17} /> Email</span></div>
          </div>
        </div>
      </section>

      <div className="page-shell interior-body">
        <h2 className="interior-section-title">Designed for local service providers</h2>
        <div className="interior-card-grid">
          {benefits.map(({ icon: Icon, title, text }) => (
            <section key={title} className="design-panel">
              <span className="service-category-icon"><Icon size={25} aria-hidden="true" /></span>
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="text-slate-600 mt-2">{text}</p>
            </section>
          ))}
        </div>
      </div>

      <section className="business-pricing-section">
        <div className="page-shell business-marketing-grid">
          <div>
            <h2 className="interior-section-title">Simple monthly pricing</h2>
            <p className="page-hero-description">Seniors can browse for free. Each business listing starts at $10 per month with two service types in one main category included. Add placements to reach more relevant directory pages.</p>
            <Link href="/pricing/" className="page-text-link inline-flex items-center gap-2 mt-5">View pricing details <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <div className="design-panel">
            <p className="text-base font-semibold text-brand">Business listing</p>
            <p className="mt-3"><strong className="business-price">$10</strong> <span className="text-base text-slate-600">CAD / month base price + applicable taxes</span></p>
            <ul className="space-y-3 my-5">
              {["Two service types and one main category included", "$1/month for each additional service type", "$2/month for each additional main category", "Direct phone and email contact"].map((item) => (
                <li key={item} className="flex items-start gap-2"><Check size={20} className="text-brand shrink-0 mt-1" aria-hidden="true" /> {item}</li>
              ))}
            </ul>
            <Link href="/list-business/" className="primary-action w-full">Preview registration <ArrowRight size={19} aria-hidden="true" /></Link>
            <p className="text-sm mt-3 text-slate-600">Online registration and payment are in preview.</p>
          </div>
        </div>
      </section>

      <section className="page-shell interior-body">
        <h2 className="interior-section-title">How it works</h2>
        <div className="listing-grid">
          {steps.map((step, index) => (
            <div className="design-panel" key={step.title}>
              <span className="step-number">{index + 1}</span>
              <h3 className="mt-4 font-bold">{step.title}</h3>
              <p className="text-slate-600 mt-2">{step.text}</p>
            </div>
          ))}
        </div>
        <section className="design-panel mt-6">
          <h2 className="interior-section-title">Business questions</h2>
          <div className="business-faq">
            <details><summary>Which businesses are welcome?</summary><p>Home care, health and wellness, transportation, home maintenance, housing, recreation and many other providers serving seniors. <Link href="/categories/" className="page-text-link">Explore all categories.</Link></p></details>
            <details><summary>Who can see my listing?</summary><p>Anyone using the directory, including seniors, family members and caregivers.</p></details>
            <details><summary>How can someone contact me?</summary><p>A business profile can include your public phone number, email address and website, so visitors can contact you directly.</p></details>
            <details><summary>Can I register or pay now?</summary><p>The business tools are available as a preview. Contact our team to discuss a listing while secure account and payment services are being connected.</p></details>
          </div>
        </section>
        <div className="design-panel contact-lead mt-6">
          <div><h2 className="interior-section-title">Want to learn more?</h2><p className="text-slate-600">We welcome enquiries from businesses serving older adults.</p></div>
          <a href="mailto:hello@onlyforseniors.ca?subject=Business%20listing" className="primary-action"><Mail size={20} aria-hidden="true" /> Get in touch</a>
        </div>
      </section>
    </div>
  );
}
