import { NextResponse } from "next/server";
import { authenticatedAccount } from "@/lib/server/auth";
import { prisma } from "@/lib/db";
import { apiError, appOrigin, jsonBody, sameOrigin, unavailable } from "@/lib/server/http";
import { stripeClient, stripeLiveMode } from "@/lib/server/stripe";
import { monthlyQuote } from "@/lib/server/listingBilling";
import { BASE_MONTHLY_CENTS, EXTRA_CATEGORY_CENTS, EXTRA_SERVICE_CENTS } from "@/lib/listingPricing";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return apiError("Invalid request origin.", 403);
  try {
    const user = await authenticatedAccount();
    if (!user) return apiError("Please sign in.", 401);
    const body = await jsonBody(request);
    const saved = await prisma.subscription.findUnique({ where: { userId: user.id } });
    const stripe = stripeClient();
    const live = stripeLiveMode();
    if (saved?.stripeLivemode && !live) return apiError("This account has a live subscription. Test checkout is unavailable.", 409);
    const current = saved?.stripeLivemode === live ? saved : null;
    const origin = appOrigin(request);
    if (body.action === "portal") {
      if (!current?.stripeCustomerId) return apiError("No billing account is available.", 404);
      const portal = await stripe.billingPortal.sessions.create({ customer: current.stripeCustomerId, return_url: origin + "/list-business/dashboard/", configuration: process.env.STRIPE_PORTAL_CONFIGURATION_ID });
      return NextResponse.json({ url: portal.url });
    }
    if (body.agreedToTerms !== true) return apiError("Please confirm the subscription terms.");
    const quote = await monthlyQuote(user.id);
    if (!quote.listings) return apiError("Submit a business listing before choosing a subscription.");
    if (body.expectedMonthlyCents !== quote.monthlyCents) return apiError("The listing price has changed. Refresh the checkout and review the new total.", 409);
    if (!process.env.STRIPE_PRICE_ID || !process.env.STRIPE_WEBHOOK_SECRET) return apiError("Online payments are being configured.", 503);
    const requiredPrices = [
      { id: process.env.STRIPE_PRICE_ID, cents: BASE_MONTHLY_CENTS, quantity: quote.listings },
      { id: process.env.STRIPE_EXTRA_SERVICE_PRICE_ID, cents: EXTRA_SERVICE_CENTS, quantity: quote.extraServices },
      { id: process.env.STRIPE_EXTRA_CATEGORY_PRICE_ID, cents: EXTRA_CATEGORY_CENTS, quantity: quote.extraCategories },
    ].filter(item => item.quantity > 0);
    const lineItems: Array<{ price: string; quantity: number }> = [];
    for (const item of requiredPrices) {
      if (!item.id) return apiError("Additional listing pricing is being configured.", 503);
      const price = await stripe.prices.retrieve(item.id);
      if (!price.active || price.livemode !== live || price.currency !== "cad" || price.unit_amount !== item.cents || price.recurring?.interval !== "month" || price.recurring.interval_count !== 1 || price.recurring.usage_type !== "licensed") {
        return apiError("Subscription pricing is currently unavailable.", 503);
      }
      lineItems.push({ price: price.id, quantity: item.quantity });
    }
    if (current && !["CANCELED", "INCOMPLETE_EXPIRED"].includes(current.status)) {
      if (!current.stripeSubscriptionId || !["ACTIVE", "TRIALING"].includes(current.status)) return apiError("Resolve the outstanding payment in the billing portal before updating your plan.", 409);
      const subscription = await stripe.subscriptions.retrieve(current.stripeSubscriptionId, { expand: ["latest_invoice"] });
      if (subscription.cancel_at_period_end) return apiError("Your subscription is scheduled to end. Manage your subscription in the billing portal.", 409);
      if (subscription.pending_update) {
        const invoice = subscription.latest_invoice;
        if (invoice && typeof invoice !== "string" && invoice.hosted_invoice_url) return NextResponse.json({ url: invoice.hosted_invoice_url });
        return apiError("Your last subscription update is still being processed.", 409);
      }
      const items = subscription.items.data.map(item => {
        const desired = lineItems.find(line => line.price === item.price.id);
        return desired ? { id: item.id, quantity: desired.quantity } : { id: item.id, deleted: true as const };
      });
      const additions = lineItems.filter(line => !subscription.items.data.some(item => item.price.id === line.price));
      if (!additions.length && items.every((item, index) => item.quantity === subscription.items.data[index].quantity)) return NextResponse.json({ url: origin + "/list-business/dashboard/" });
      const updated = await stripe.subscriptions.update(subscription.id, {
        items: [...items, ...additions], payment_behavior: "pending_if_incomplete", proration_behavior: "always_invoice", expand: ["latest_invoice"],
      });
      if (updated.pending_update) {
        const invoice = updated.latest_invoice;
        if (invoice && typeof invoice !== "string" && invoice.hosted_invoice_url) return NextResponse.json({ url: invoice.hosted_invoice_url });
      }
      return NextResponse.json({ url: origin + "/list-business/confirmation/" });
    }
    const subscriptionMetadata = { ofsUserId: user.id };
    const quoteKey = [quote.listings, quote.extraServices, quote.extraCategories].join("-");
    const customer = current?.stripeCustomerId ?? (await stripe.customers.create({ email: user.email, metadata: subscriptionMetadata }, { idempotencyKey: `ofs-customer-${user.id}` })).id;
    const existingSubscriptions = await stripe.subscriptions.list({ customer, status: "all", limit: 100 });
    if (existingSubscriptions.data.some(subscription => !["canceled", "incomplete_expired"].includes(subscription.status))) {
      return apiError("A subscription is already associated with this billing account. Please wait for confirmation or use billing support.", 409);
    }
    const openSessions = await stripe.checkout.sessions.list({ customer, status: "open", limit: 100 });
    for (const session of openSessions.data) {
      if (session.metadata?.ofsUserId !== user.id || session.mode !== "subscription") continue;
      if (session.metadata?.ofsQuote === quoteKey && session.url) return NextResponse.json({ url: session.url });
      await stripe.checkout.sessions.expire(session.id);
    }
    const checkout = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: lineItems,
      customer,
      billing_address_collection: "required",
      automatic_tax: { enabled: process.env.STRIPE_AUTOMATIC_TAX === "true" },
      client_reference_id: user.id,
      metadata: { ...subscriptionMetadata, ofsQuote: quoteKey },
      subscription_data: { metadata: subscriptionMetadata },
      success_url: origin + "/list-business/confirmation/",
      cancel_url: origin + "/list-business/checkout/",
    }, { idempotencyKey: ["ofs-checkout", customer, quoteKey, Math.floor(Date.now() / 600000)].join("-") });
    if (!checkout.url) return apiError("Could not open secure checkout.", 503);
    return NextResponse.json({ url: checkout.url });
  } catch (error) {
    if (error instanceof Error && ["STRIPE_NOT_CONFIGURED", "LIVE_PAYMENTS_DISABLED"].includes(error.message)) {
      return apiError("Online payments are being configured.", 503);
    }
    return unavailable(error);
  }
}
