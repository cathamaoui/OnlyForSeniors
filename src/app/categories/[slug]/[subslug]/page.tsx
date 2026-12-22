import { matchesService } from "@/lib/listingPricing";
import { getPublishedBusinesses } from "@/lib/server/directory";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  getSubcategory,
  getAllCategories,
} from "@/lib/businesses";
import { BusinessCard } from "@/components/ui/BusinessCard";
import { PageHero } from "@/components/layout/PageHero";
import { iconForSubcategory } from "@/components/ui/categoryIcons";
import { getSubcategoryBlurb } from "@/lib/subcategoryBlurbs";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  const out: Array<{ slug: string; subslug: string }> = [];
  for (const cat of getAllCategories()) {
    for (const sub of cat.subcategories) {
      out.push({ slug: cat.slug, subslug: sub.slug });
    }
  }
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; subslug: string }>;
}) {
  const { subslug } = await params;
  const found = getSubcategory(subslug);
  return {
    title: found ? `${found.subcategory.name} — Only For Seniors` : "Subcategory — Only For Seniors",
  };
}

type Search = { [key: string]: string | string[] | undefined };

export default async function SubcategoryPage({
  params,
}: {
  params: Promise<{ slug: string; subslug: string }>;
}) {
  const { slug, subslug } = await params;
  const found = getSubcategory(subslug);
  if (!found || found.category.slug !== slug) notFound();
  const { category, subcategory } = found;

  // Static export: always sort newest first.
  const sorted = (await getPublishedBusinesses()).filter(b => matchesService(b, slug, subslug)).sort((a, b) => {
    const ad = a.dateAdded ? Date.parse(a.dateAdded) : 0;
    const bd = b.dateAdded ? Date.parse(b.dateAdded) : 0;
    return bd - ad;
  });

  return (
    <div className="min-h-screen bg-white">
      <PageHero title={subcategory.name} icon={iconForSubcategory(category.slug, subcategory.slug)}
        back={{ href: `/categories/${category.slug}/`, label: category.name }}
        description={getSubcategoryBlurb(category.slug, subcategory.slug)}
        meta={<span>{sorted.length} business listing{sorted.length === 1 ? "" : "s"}</span>} />
      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <h2 className="interior-section-title">Business listings</h2>

        {sorted.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <p className="text-lg text-slate-900 font-bold">No listings in this service yet.</p>
            <p className="mt-2 text-slate-600">Explore related services in {category.name}.</p>
            <Link href={`/categories/${category.slug}/`} className="interior-event-link">Browse related services →</Link>
          </div>
        ) : (
          <div className="listing-grid">
            {sorted.map((b) => (
              <BusinessCard key={b.id} business={b} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
