import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { prisma } from "@/lib/db";
import { apiError } from "@/lib/server/http";
import { stripeClient, stripeLiveMode } from "@/lib/server/stripe";
import { BASE_MONTHLY_CENTS, EXTRA_SERVICE_CENTS, EXTRA_CATEGORY_CENTS } from "@/lib/listingPricing";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function syncSubscription(subscription: Stripe.Subscription) {
  const userId = subscription.metadata.ofsUserId;
  if (!userId) return;
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true } });
  if (!user) return;
  if (subscription.livemode !== stripeLiveMode()) return;
  const current = await prisma.subscription.findUnique({ where: { userId } });
  if (current?.stripeLivemode && !subscription.livemode) return;
  if (current?.stripeSubscriptionId && current.stripeSubscriptionId !== subscription.id && current.stripeLivemode === subscription.livemode && !["CANCELED", "INCOMPLETE_EXPIRED"].includes(current.status)) {
    throw new Error("Another subscription is already associated with this account.");
  }
  const units = (priceId: string | undefined, amount: number) => priceId ? subscription.items.data.reduce((quantity, item) => {
    if (item.price.id !== priceId || item.price.currency !== "cad" || item.price.unit_amount !== amount || item.price.recurring?.interval !== "month" || item.price.recurring.interval_count !== 1) return quantity;
    return quantity + (item.quantity ?? 0);
  }, 0) : 0;
  const data = {
    stripeCustomerId: typeof subscription.customer === "string" ? subscription.customer : subscription.customer.id,
    stripeSubscriptionId: subscription.id,
    stripeLivemode: subscription.livemode,
    status: subscription.status.toUpperCase(),
    currentPeriodStart: new Date(subscription.current_period_start * 1000),
    currentPeriodEnd: new Date(subscription.current_period_end * 1000),
    cancelAtPeriodEnd: subscription.cancel_at_period_end,
    paidListings: units(process.env.STRIPE_PRICE_ID, BASE_MONTHLY_CENTS),
    paidServiceExtras: units(process.env.STRIPE_EXTRA_SERVICE_PRICE_ID, EXTRA_SERVICE_CENTS),
    paidCategoryExtras: units(process.env.STRIPE_EXTRA_CATEGORY_PRICE_ID, EXTRA_CATEGORY_CENTS),
  };
  await prisma.subscription.upsert({ where: { userId }, create: { userId, ...data }, update: data });
}

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!signature || !secret) return apiError("Webhook configuration unavailable.", 400);
  let stripe: Stripe;
  let event: Stripe.Event;
  try {
    stripe = stripeClient();
    event = stripe.webhooks.constructEvent(await request.text(), signature, secret);
    if (event.livemode !== stripeLiveMode()) return apiError("Invalid webhook environment.", 400);
  } catch { return apiError("Invalid webhook signature.", 400); }
  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      if (session.mode === "subscription" && typeof session.subscription === "string") {
        await syncSubscription(await stripe.subscriptions.retrieve(session.subscription));
      }
    }
    if (event.type === "customer.subscription.created" || event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") {
      const subscription = event.data.object;
      // Retrieve current billing status so retried events cannot restore an older state.
      await syncSubscription(await stripe.subscriptions.retrieve(subscription.id));
    }
    return NextResponse.json({ received: true });
  } catch {
    return apiError("Webhook could not be processed.", 500);
  }
}
