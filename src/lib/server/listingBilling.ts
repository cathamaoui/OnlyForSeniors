import "server-only";
import { prisma } from "@/lib/db";
import { combinePrices, listingPrice, type ListingPrice, type ServiceSelection } from "@/lib/listingPricing";

type ListingWithServices = {
  category: { slug: string };
  subcategory: { slug: string } | null;
  services: { subcategory: { slug: string; category: { slug: string } } }[];
};

export function savedPlacements(listing: ListingWithServices): ServiceSelection[] {
  if (listing.services.length) {
    return listing.services.map(({ subcategory }) => ({
      categorySlug: subcategory.category.slug,
      subcategorySlug: subcategory.slug,
    }));
  }
  return listing.subcategory ? [{ categorySlug: listing.category.slug, subcategorySlug: listing.subcategory.slug }] : [];
}

export const placementSelect = {
  category: { select: { slug: true, name: true } },
  subcategory: { select: { slug: true } },
  services: { select: { subcategory: { select: { slug: true, category: { select: { slug: true } } } } } },
} as const;

export async function monthlyQuote(userId: string): Promise<ListingPrice> {
  const listings = await prisma.business.findMany({
    where: { ownerId: userId, reviewStatus: { in: ["PENDING", "APPROVED"] } },
    select: placementSelect,
  });
  return combinePrices(listings.map(listing => listingPrice(savedPlacements(listing), listing.category.slug)));
}

export type PaidCoverage = { paidListings: number; paidServiceExtras: number; paidCategoryExtras: number; stripeLivemode?: boolean };

export function coversQuote(coverage: PaidCoverage, quote: ListingPrice): boolean {
  if (process.env.NODE_ENV === "production" && coverage.stripeLivemode !== true) return false;
  return coverage.paidListings >= quote.listings && coverage.paidServiceExtras >= quote.extraServices && coverage.paidCategoryExtras >= quote.extraCategories;
}
