import Link from "next/link";
import { ArrowRight, MapPin, HeartHandshake } from "lucide-react";
import { getAllCategories } from "@/lib/businesses";
import { CategorySearch } from "@/components/ui/CategorySearch";
import { iconForSlugServer } from "@/components/ui/categoryIcons";

export const metadata = {
  title: "Only For Seniors — Find local services in Canada",
  description: "Explore local services, care and community resources for older adults across Canada.",
};

const popular = [
  { slug: "home-care", label: "Help at home", detail: "Care, meals and companionship" },
  { slug: "health-wellness", label: "Health & wellness", detail: "Clinics and wellness services" },
  { slug: "transportation", label: "Getting around", detail: "Rides and mobility support" },
  { slug: "housing", label: "Senior housing", detail: "Living and care options" },
  { slug: "community", label: "Community life", detail: "Activities and social programs" },
  { slug: "home-maintenance", label: "Home maintenance", detail: "Repairs and seasonal help" },
];

// Illustrative copy for the design preview. Replace with approved, genuine
// testimonials before publishing this section as customer feedback.
const sampleStories = [
  {
    quote: "We found local physiotherapy options for my mom and could easily see how to get in touch.",
    role: "Family caregiver",
    city: "Toronto, ON",
  },
  {
    quote: "I could find hearing clinics in my area and call the ones that suited me.",
    role: "Retired teacher",
    city: "Ottawa, ON",
  },
  {
    quote: "Finding someone nearby to help with home safety made the search much easier.",
    role: "Retired nurse",
    city: "Vancouver, BC",
  },
];

export default function HomePage() {
  const categories = getAllCategories().filter((category) => !category.isNews);
  const featured = popular.filter((item) => categories.some((category) => category.slug === item.slug));
  return (
    <div className="directory-home">
      <section className="directory-hero">
        <div className="directory-hero-inner">
          <div className="directory-intro">
            <p className="directory-eyebrow"><MapPin size={17} aria-hidden="true" /> Canadian senior directory</p>
            <h1>Local support for <em>every stage of aging.</em></h1>
            <p className="directory-lead">Find care, services and community resources near you. Explore options for yourself or someone you support.</p>
            <div className="directory-search">
              <p>What are you looking for?</p>
              <CategorySearch categories={categories} placeholder="Try home care or rides" />
            </div>
          </div>
          <div className="directory-hero-art" role="img" aria-label="Blue silhouettes of older neighbours enjoying a park and visiting a service counter" />
        </div>
      </section>
      <section className="directory-browse">
        <div className="directory-section-heading">
          <div><p className="directory-eyebrow">Explore by need</p><h2>Find services that fit your life</h2></div>
          <Link className="directory-text-link" href="/categories/">View all categories <ArrowRight size={19} /></Link>
        </div>
        <div className="directory-category-grid">
          {featured.map((item) => {
            const Icon = iconForSlugServer(item.slug);
            return <Link key={item.slug} href={`/categories/${item.slug}/`} className="directory-category">
              <span className="directory-icon"><Icon size={26} aria-hidden="true" /></span>
              <strong>{item.label}</strong><span>{item.detail}</span>
              <ArrowRight size={19} className="directory-category-arrow" aria-hidden="true" />
            </Link>;
          })}
        </div>
      </section>
      <section className="directory-stories" aria-labelledby="stories-heading">
        <div className="directory-stories-heading">
          <h2 id="stories-heading">Trusted by families. <em>Chosen by seniors.</em></h2>
          <p>Stories from seniors and the people who support them.</p>
          <p className="directory-stories-note">Illustrative examples for this preview</p>
        </div>
        <div className="directory-stories-grid">
          {sampleStories.map((story) => (
            <figure key={story.city} className="directory-story">
              <blockquote>“{story.quote}”</blockquote>
              <figcaption>
                <strong>{story.role}</strong>
                <span>{story.city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="directory-business">
        <div><p className="directory-eyebrow"><HeartHandshake size={18} /> For service providers</p>
          <h2>Help seniors find your business.</h2>
          <p>Introduce your services to older adults and families searching for local support.</p>
        </div>
        <Link href="/for-businesses/" className="directory-business-link">Explore business listings <ArrowRight size={20} /></Link>
      </section>
    </div>
  );
}
