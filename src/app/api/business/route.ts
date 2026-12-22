import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { authenticatedAccount, authConfigured } from "@/lib/server/auth";
import { apiError, jsonBody, sameOrigin, unavailable } from "@/lib/server/http";
import { listingSchema, profileSchema } from "@/lib/server/validation";
import { monthlyQuote, placementSelect, savedPlacements } from "@/lib/server/listingBilling";
import { listingPrice } from "@/lib/listingPricing";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    if (!authConfigured()) return apiError("Account services are being configured.", 503);
    const user = await authenticatedAccount();
    if (!user) return apiError("Please sign in.", 401);
    const [listings, subscription, inquiries] = await Promise.all([
      prisma.business.findMany({
        where: { ownerId: user.id }, orderBy: { createdAt: "desc" },
        select: { id: true, name: true, slug: true, description: true, tagline: true, email: true, phone: true, website: true, addressLine1: true, city: true, province: true, postalCode: true, serviceArea: true, logoUrl: true, reviewStatus: true, reviewNote: true, isPublished: true, ...placementSelect },
      }),
      prisma.subscription.findUnique({ where: { userId: user.id }, select: { status: true, stripeLivemode: true, currentPeriodEnd: true, cancelAtPeriodEnd: true, paidListings: true, paidServiceExtras: true, paidCategoryExtras: true } }),
      prisma.inquiry.findMany({
        where: { business: { ownerId: user.id } }, orderBy: { createdAt: "desc" }, take: 100,
        select: { id: true, name: true, email: true, message: true, status: true, createdAt: true, business: { select: { name: true } } },
      }),
    ]);
    return NextResponse.json({
      account: { name: user.name, email: user.email, businessName: user.businessName, phone: user.phone, role: user.role },
      profile: user.onboardingProfile,
      listings: listings.map(listing => ({
        ...listing,
        servicePlacements: savedPlacements(listing),
        price: listingPrice(savedPlacements(listing), listing.category.slug),
      })),
      subscription: process.env.NODE_ENV === "production" && subscription?.stripeLivemode === false ? null : subscription,
      inquiries, quote: await monthlyQuote(user.id),
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) { return unavailable(error); }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return apiError("Invalid request origin.", 403);
  try {
    const user = await authenticatedAccount();
    if (!user) return apiError("Please sign in.", 401);
    const body = await jsonBody(request);
    if (body.action === "profile") {
      const parsed = profileSchema.safeParse(body.profile);
      if (!parsed.success) return apiError(parsed.error.issues[0].message);
      await prisma.user.update({ where: { id: user.id }, data: { onboardingProfile: parsed.data } });
      return NextResponse.json({ ok: true });
    }
    if (body.action === "listing") {
      const parsed = listingSchema.safeParse(body.listing);
      if (!parsed.success) return apiError(parsed.error.issues[0].message);
      const { profile, name, tagline, email, phone } = parsed.data;
      const subcategories = await prisma.subcategory.findMany({
        where: { OR: profile.services.map(service => ({ slug: service.subcategorySlug, category: { slug: service.categorySlug } })) },
        select: { id: true, slug: true, categoryId: true, category: { select: { slug: true } } },
      });
      const selected = profile.services.map(service => subcategories.find(sub => sub.slug === service.subcategorySlug && sub.category.slug === service.categorySlug));
      if (selected.some(sub => !sub)) return apiError("One or more selected service types are not available.", 409);
      const primary = selected[0]!;
      const connections = selected.map(sub => ({ subcategoryId: sub!.id }));
      const fields = {
        name, tagline, email, phone, description: profile.description, addressLine1: profile.street,
        city: profile.city, province: profile.province, postalCode: profile.postalCode.toUpperCase(),
        website: profile.website || null, logoUrl: profile.logoUrl || null,
        serviceArea: profile.serviceArea, categoryId: primary.categoryId, subcategoryId: primary.id,
        reviewStatus: "PENDING", reviewNote: null, reviewedAt: null, isPublished: false, isVerified: false,
      };
      if (body.id) {
        const id = z.string().max(100).parse(body.id);
        const updated = await prisma.$transaction(async tx => {
          const result = await tx.business.updateMany({ where: { id, ownerId: user.id }, data: fields });
          if (!result.count) return false;
          await tx.businessService.deleteMany({ where: { businessId: id } });
          await tx.businessService.createMany({ data: connections.map(connection => ({ ...connection, businessId: id })) });
          return true;
        });
        if (!updated) return apiError("Listing not found.", 404);
        return NextResponse.json({ ok: true });
      }
      const slug = "listing-" + crypto.randomUUID();
      const listing = await prisma.business.create({ data: { ...fields, slug, ownerId: user.id, services: { create: connections } } });
      return NextResponse.json({ id: listing.id }, { status: 201 });
    }
    if (body.action === "withdraw") {
      const parsed = z.string().min(1).max(100).safeParse(body.id);
      if (!parsed.success) return apiError("Invalid listing.");
      const result = await prisma.business.updateMany({ where: { id: parsed.data, ownerId: user.id }, data: { isPublished: false, reviewStatus: "DRAFT" } });
      if (!result.count) return apiError("Listing not found.", 404);
      return NextResponse.json({ ok: true });
    }
    if (body.action === "read-inquiry") {
      const parsed = z.string().min(1).max(100).safeParse(body.id);
      if (!parsed.success) return apiError("Invalid inquiry.");
      const changed = await prisma.inquiry.updateMany({ where: { id: parsed.data, business: { ownerId: user.id }, status: "NEW" }, data: { status: "READ" } });
      return changed.count ? NextResponse.json({ ok: true }) : apiError("Inquiry not found or already read.", 404);
    }
    return apiError("Unknown request.");
  } catch (error) { return unavailable(error); }
}
