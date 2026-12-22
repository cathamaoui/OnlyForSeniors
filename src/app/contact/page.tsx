import Link from "next/link";
import { ArrowRight, Mail, MessageSquare, Flag, BriefcaseBusiness } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Only For Seniors.",
};

const topics = [
  { title: "General questions", description: "Ask about the directory or get help finding your way around.", icon: MessageSquare, subject: "General question" },
  { title: "Report a listing", description: "Tell us about inaccurate information or an issue with a business listing.", icon: Flag, subject: "Listing feedback" },
  { title: "Business enquiries", description: "Ask about joining the directory, pricing or partnerships.", icon: BriefcaseBusiness, subject: "Business enquiry" },
];

export default function ContactPage() {
  return (
    <div className="interior-page">
      <PageHero title="We're here to help." description="Get in touch with the Only For Seniors team." icon={Mail}
        back={{ href: "/", label: "Home" }} />
      <div className="page-shell interior-body">
        <div className="design-panel contact-lead">
          <div>
            <h2 className="interior-section-title">Email our team</h2>
            <p className="text-slate-600">Tell us how we can help. Include the name of the business or page if your question is about a listing.</p>
          </div>
          <a href="mailto:hello@onlyforseniors.ca" className="primary-action break-all"><Mail size={20} aria-hidden="true" /> hello@onlyforseniors.ca</a>
        </div>
        <div className="listing-grid mt-6">
          {topics.map(({ title, description, icon: Icon, subject }) => (
            <a key={title} href={`mailto:hello@onlyforseniors.ca?subject=${encodeURIComponent(subject)}`} className="service-category-card">
              <span className="service-category-icon"><Icon size={24} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p className="service-category-description">{description}</p>
              <span className="service-category-browse">Email us <ArrowRight size={18} aria-hidden="true" /></span>
            </a>
          ))}
        </div>
        <div className="mt-6"><Link href="/help/" className="secondary-action">Visit Help & Support <ArrowRight size={18} aria-hidden="true" /></Link></div>
      </div>
    </div>
  );
}
