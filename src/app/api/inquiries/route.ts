import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { apiError, jsonBody, sameOrigin, unavailable } from "@/lib/server/http";
import { inquirySchema } from "@/lib/server/validation";
import { coversQuote, monthlyQuote } from "@/lib/server/listingBilling";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return apiError("Invalid request origin.", 403);
  try {
    const parsed = inquirySchema.safeParse(await jsonBody(request));
    if (!parsed.success) return apiError("Please complete all required fields.");
    const input = parsed.data;
    if (input.website) return NextResponse.json({ ok: true });
    const business = await prisma.business.findFirst({
      where: { id: input.businessId, isPublished: true, isVerified: true, reviewStatus: "APPROVED", owner: { subscription: { is: { status: { in: ["ACTIVE", "TRIALING"] }, currentPeriodEnd: { gt: new Date() } } } } },
      select: { id: true, ownerId: true, owner: { select: { subscription: true } } },
    });
    if (!business || !business.owner.subscription || !coversQuote(business.owner.subscription, await monthlyQuote(business.ownerId))) return apiError("This listing is no longer available.", 404);
    // Limit repeat messages to the same listing from the same email.
    const count = await prisma.inquiry.count({ where: { businessId: business.id, email: input.email.toLowerCase(), createdAt: { gt: new Date(Date.now() - 3600000) } } });
    if (count >= 3) return apiError("Please wait before sending another message.", 429);
    await prisma.inquiry.create({ data: { businessId: business.id, name: input.name, email: input.email.toLowerCase(), message: input.message } });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) { return unavailable(error); }
}
