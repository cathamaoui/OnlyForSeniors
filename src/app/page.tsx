import Link from "next/link";
import { ArrowRight, CalendarDays, CircleHelp, LayoutGrid, MapPin, HeartHandshake } from "lucide-react";
import { getAllCategories } from "@/lib/businesses";
import { CategorySearch } from "@/components/ui/CategorySearch";
import { CategoryCard } from "@/components/ui/CategoryCard";

export const metadata = {
  title: "Only For Seniors — Find local services in Canada",
  description: "Explore local services, care and community resources for older adults across Canada.",
};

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
  const orderedCategories = [...categories].sort((a, b) => a.name.localeCompare(b.name, "en-CA"));
  return (
    <div className="directory-home">
      <section className="directory-hero">
        <div className="directory-hero-inner">
          <div className="directory-intro">
            <p className="directory-eyebrow"><MapPin size={17} aria-hidden="true" /> Canadian senior directory</p>
            <h1>Find local help. <em>Live life your way.</em></h1>
            <p className="directory-lead">Discover care, everyday services and community resources for seniors and families across Canada.</p>
            <div className="directory-search">
              <p>What are you looking for?</p>
              <CategorySearch categories={categories} placeholder="Try home care or rides" />
            </div>
            <Link href="#service-categories" className="home-browse-link">Browse all {categories.length} categories <ArrowRight size={19} aria-hidden="true" /></Link>
          </div>
          <div className="directory-hero-art" role="img" aria-label="Blue silhouettes of older neighbours enjoying a park and visiting a service counter" />
        </div>
      </section>
      <nav className="home-quick-links" aria-label="Quick links">
        <Link href="#service-categories"><LayoutGrid size={26} aria-hidden="true" /><span><strong>Find a service</strong><small>Explore all service categories</small></span><ArrowRight size={18} aria-hidden="true" /></Link>
        <Link href="/categories/news/"><CalendarDays size={26} aria-hidden="true" /><span><strong>Explore events</strong><small>Discover community activities</small></span><ArrowRight size={18} aria-hidden="true" /></Link>
        <Link href="/help/"><CircleHelp size={26} aria-hidden="true" /><span><strong>Get help using the site</strong><small>Find answers and support</small></span><ArrowRight size={18} aria-hidden="true" /></Link>
      </nav>
      <section className="directory-browse" id="service-categories">
        <div className="directory-section-heading">
          <div><p className="directory-eyebrow">Explore by need</p><h2>Find services that fit your life</h2></div>
          <p className="home-category-count">{categories.length} service categories</p>
        </div>
        <div className="directory-category-grid">
          {orderedCategories.map((category) => <CategoryCard key={category.slug} category={category} />)}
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
        <Link href="/for-businesses/" className="directory-business-link">Learn about business listings <ArrowRight size={20} /></Link>
      </section>
    </div>
  );
}
