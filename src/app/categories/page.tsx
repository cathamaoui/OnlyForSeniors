import Link from "next/link";
import { CalendarDays, LayoutGrid } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { getAllCategories } from "@/lib/businesses";
import { CategoryCard } from "@/components/ui/CategoryCard";

export const metadata = {
  title: "All Categories — Only For Seniors",
  description: "Browse every senior service category on Only For Seniors.",
};

export default function CategoriesPage() {
  const categories = getAllCategories().filter((c) => !c.isNews)
    .sort((a, b) => a.name.localeCompare(b.name, "en-CA"));
  return (
    <div className="interior-page">
      <PageHero title="Browse all categories" icon={LayoutGrid}
        back={{ href: "/", label: "Home" }}
        description="Find care, services and community resources across Canada."
        meta={<span>{categories.length} service categories</span>} />
      <div className="interior-container interior-body">
        <div className="interior-card-grid">
          {categories.map((category) => <CategoryCard key={category.slug} category={category} />)}
        </div>
        <Link className="interior-event-link" href="/categories/news/">
          <CalendarDays size={22} aria-hidden="true" /> Browse the events calendar <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
