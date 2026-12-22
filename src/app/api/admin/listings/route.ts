import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { authenticatedAccount } from "@/lib/server/auth";
import { apiError, jsonBody, sameOrigin, unavailable } from "@/lib/server/http";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const user = await authenticatedAccount();
    if (!user || user.role !== "ADMIN") return apiError("Administrator access required.", 403);
    const listings = await prisma.business.findMany({
      where: { reviewStatus: "PENDING" }, orderBy: { createdAt: "asc" }, take: 100,
      select: { id: true, name: true, description: true, email: true, phone: true, city: true, province: true, website: true, category: { select: { name: true } }, services: { select: { subcategory: { select: { name: true, category: { select: { name: true } } } } } }, owner: { select: { email: true, subscription: { select: { status: true } } } } },
    });
    return NextResponse.json({ listings });
  } catch (error) { return unavailable(error); }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return apiError("Invalid request origin.", 403);
  try {
    const user = await authenticatedAccount();
    if (!user || user.role !== "ADMIN") return apiError("Administrator access required.", 403);
    const parsed = z.object({ id: z.string().min(1).max(100), decision: z.enum(["APPROVED", "REJECTED"]), note: z.string().max(1000).optional() }).safeParse(await jsonBody(request));
    if (!parsed.success) return apiError("Invalid review.");
    const approved = parsed.data.decision === "APPROVED";
    const listing = await prisma.business.updateMany({
      where: { id: parsed.data.id, reviewStatus: "PENDING" },
      data: { reviewStatus: parsed.data.decision, reviewNote: parsed.data.note, reviewedAt: new Date(), isVerified: approved, isPublished: approved },
    });
    if (!listing.count) return apiError("Listing is missing or has already been reviewed.", 409);
    return NextResponse.json({ ok: true });
  } catch (error) { return unavailable(error); }
}
