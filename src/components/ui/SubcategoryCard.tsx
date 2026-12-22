import Link from "next/link";
import { iconForSubcategory } from "@/components/ui/categoryIcons";
import type { Subcategory } from "@/lib/businesses";

type Props = {
  categorySlug: string;
  subcategory: Subcategory;
  description?: string;
  count?: number;
};

export function SubcategoryCard({ categorySlug, subcategory, description, count }: Props) {
  const Icon = iconForSubcategory(categorySlug, subcategory.slug);
  const blurb = description ?? subcategory.description ?? `Browse ${subcategory.name.toLowerCase()} services.`;
  return (
    <Link href={`/categories/${categorySlug}/${subcategory.slug}/`} className="service-category-card">
      <div className="service-category-card-heading">
        <span className="service-category-icon"><Icon size={25} strokeWidth={1.7} aria-hidden="true" /></span>
        <div>
          <h3>{subcategory.name}</h3>
          {typeof count === "number" && <p className="service-category-count">{count} listing{count === 1 ? "" : "s"}</p>}
        </div>
      </div>
      <p className="service-category-description">{blurb}</p>
      <span className="service-category-browse">Browse <span aria-hidden="true">→</span></span>
    </Link>
  );
}
