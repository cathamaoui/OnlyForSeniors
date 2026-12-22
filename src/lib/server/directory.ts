import "server-only";
import { prisma } from "@/lib/db";
import type { Business } from "@/lib/businesses";
import { coversQuote, monthlyQuote, placementSelect, savedPlacements } from "@/lib/server/listingBilling";

export async function getPublishedBusinesses(): Promise<Business[]> {
  try {
    const rows = await prisma.business.findMany({
      where: {
        isPublished: true, isVerified: true, reviewStatus: "APPROVED",
        owner: { subscription: { is: { status: { in: ["ACTIVE", "TRIALING"] }, currentPeriodEnd: { gt: new Date() } } } },
      },
      include: { ...placementSelect, owner: { select: { subscription: true } }, reviews: { where: { isVerified: true }, select: { rating: true } } },
      orderBy: { createdAt: "desc" },
    });
    const coverage = new Map<string, boolean>();
    for (const row of rows) {
      if (coverage.has(row.ownerId)) continue;
      const subscription = row.owner.subscription;
      coverage.set(row.ownerId, Boolean(subscription && coversQuote(subscription, await monthlyQuote(row.ownerId))));
    }
    return rows.filter(row => coverage.get(row.ownerId)).map(row => ({
      id: row.id, name: row.name, tagline: row.tagline ?? "", description: row.description,
      image: row.coverImageUrl || row.logoUrl || "/senior-community-silhouettes.png",
      phone: row.phone ?? undefined, email: row.email, website: row.website ?? undefined,
      address: row.addressLine1 ?? undefined, city: row.city, province: row.province,
      postalCode: row.postalCode ?? undefined, categorySlug: row.category.slug,
      subcategorySlug: row.subcategory?.slug ?? "", servicePlacements: savedPlacements(row), priceRange: row.priceRange ?? undefined,
      isVerified: row.isVerified, isFeatured: row.isFeatured, dateAdded: row.createdAt.toISOString(),
      ...(row.reviews.length ? { rating: row.reviews.reduce((sum, review) => sum + review.rating, 0) / row.reviews.length, reviewCount: row.reviews.length } : {}),
    }));
  } catch {
    // Never show seed/demo businesses as if they were real when the database is unavailable.
    return [];
  }
}
