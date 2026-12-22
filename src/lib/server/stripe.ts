import "server-only";
import Stripe from "stripe";

export function stripeClient() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !/^(sk|rk)_(test|live)_/.test(key)) throw new Error("STRIPE_NOT_CONFIGURED");
  if (!stripeLiveMode() && process.env.VERCEL_ENV === "production") throw new Error("STRIPE_NOT_CONFIGURED");
  if (stripeLiveMode() && process.env.ENABLE_LIVE_PAYMENTS !== "true") throw new Error("LIVE_PAYMENTS_DISABLED");
  return new Stripe(key, { apiVersion: "2025-02-24.acacia", maxNetworkRetries: 2 });
}

export function stripeLiveMode() {
  return /^(sk|rk)_live_/.test(process.env.STRIPE_SECRET_KEY ?? "");
}
