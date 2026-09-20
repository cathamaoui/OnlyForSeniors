import Link from "next/link";
import { iconForSlugServer } from "@/components/ui/categoryIcons";
import type { Category } from "@/lib/businesses";

/**
 * Taste-skill-style category tile. Used on the homepage to surface every
 * category as a clickable card matching the brand's "skills" pattern:
 *
 *   ┌──────────────────────────────┐
 *   │           [icon]             │
 *   │                              │
 *   │   Home Care                  │
 *   │   DAILY LIVING               │
 *   │   Verified caregivers,       │
 *   │   meal services, and         │
 *   │   companionship help.        │
 *   └──────────────────────────────┘
 *
 * Black icon tile at top, display-serif title, small uppercase eyebrow,
 * short description.
 */
type Props = {
  category: Category;
  /** Short marketing line shown below the title. */
  description?: string;
};

export function CategoryCard({ category, description }: Props) {
  const Icon = iconForSlugServer(category.slug);
  const subCount = category.subcategories?.length ?? 0;
  return (
    <Link
      href={`/categories/${category.slug}/`}
      className="group flex flex-col bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-soft hover:shadow-card hover:-translate-y-0.5 hover:border-brand-300 transition-all duration-200"
    >
      {/* Icon row */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-lg bg-brand-50 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-100 transition-colors">
          <Icon className="w-6 h-6 text-brand" strokeWidth={1.5} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h3 className="font-display font-bold text-lg text-slate-900 leading-tight group-hover:text-brand transition-colors">
            {category.name}
          </h3>
          <p className="text-xs uppercase tracking-wider font-bold text-slate-600">
            {subCount > 0 ? `${subCount} service${subCount === 1 ? "" : "s"}` : "Category"}
          </p>
        </div>
      </div>

      {/* Description (optional) — clamped to 3 lines so cards stay
          scannable on mobile. Full text is in the category description. */}
      {description ? (
        <p className="text-base text-slate-600 leading-relaxed line-clamp-3">
          {description}
        </p>
      ) : category.description ? (
        <p className="text-base text-slate-600 leading-relaxed line-clamp-3">
          {category.description}
        </p>
      ) : null}

      {/* Footer hint */}
      <p className="mt-4 text-sm font-display font-semibold text-brand inline-flex items-center gap-1">
        Browse
        <span aria-hidden="true">→</span>
      </p>
    </Link>
  );
}
