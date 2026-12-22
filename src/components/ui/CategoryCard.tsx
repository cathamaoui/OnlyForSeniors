import Link from "next/link";
import { iconForSlugServer } from "@/components/ui/categoryIcons";
import type { Category } from "@/lib/businesses";

export function CategoryCard({ category }: { category: Category }) {
  const Icon = iconForSlugServer(category.slug);
  const serviceCount = category.subcategories?.length ?? 0;
  return (
    <Link href={`/categories/${category.slug}/`} className="service-category-card">
      <div className="service-category-card-heading">
        <span className="service-category-icon"><Icon size={25} strokeWidth={1.7} aria-hidden="true" /></span>
        <div>
          <h3>{category.name}</h3>
          {serviceCount > 0 && <p className="service-category-count">{serviceCount} service{serviceCount === 1 ? "" : "s"}</p>}
        </div>
      </div>
      {category.description && <p className="service-category-description">{category.description}</p>}
      <span className="service-category-browse">Browse <span aria-hidden="true">→</span></span>
    </Link>
  );
}
