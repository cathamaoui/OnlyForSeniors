import { existsSync, readFileSync, writeFileSync } from "node:fs";
import Stripe from "stripe";
import { BASE_MONTHLY_CENTS, EXTRA_CATEGORY_CENTS, EXTRA_SERVICE_CENTS } from "../src/lib/listingPricing";

const envPath = ".env.local";
if (existsSync(envPath)) process.loadEnvFile(envPath);
const secret = process.env.STRIPE_SECRET_KEY;
if (!secret || !/^(sk|rk)_test_/.test(secret)) {
  throw new Error("Set a test-mode STRIPE_SECRET_KEY in .env.local before running setup.");
}

const stripe = new Stripe(secret, { apiVersion: "2025-02-24.acacia", maxNetworkRetries: 2 });
const products = [
  { key: "STRIPE_PRICE_ID", lookup: "ofs_monthly_listing_v1", name: "Only For Seniors — business listing", amount: BASE_MONTHLY_CENTS },
  { key: "STRIPE_EXTRA_SERVICE_PRICE_ID", lookup: "ofs_extra_service_v1", name: "Only For Seniors — additional service type", amount: EXTRA_SERVICE_CENTS },
  { key: "STRIPE_EXTRA_CATEGORY_PRICE_ID", lookup: "ofs_extra_category_v1", name: "Only For Seniors — additional main category", amount: EXTRA_CATEGORY_CENTS },
];

async function main() {
  const account = await stripe.accounts.retrieve();
  if (account.country !== "CA") throw new Error("Select your Canadian Only For Seniors Stripe account.");
  const values: Record<string, string> = { ENABLE_LIVE_PAYMENTS: "false" };
  for (const product of products) {
    const existing = await stripe.prices.list({ lookup_keys: [product.lookup], active: true });
    const price = existing.data[0] ?? await stripe.prices.create({
      currency: "cad", unit_amount: product.amount, recurring: { interval: "month" }, lookup_key: product.lookup,
      product_data: { name: product.name, metadata: { application: "onlyforseniors" } },
    }, { idempotencyKey: product.lookup });
    if (price.livemode || price.currency !== "cad" || price.unit_amount !== product.amount || price.recurring?.interval !== "month" || price.recurring.interval_count !== 1) {
      throw new Error(`Incorrect Stripe price for ${product.name}.`);
    }
    values[product.key] = price.id;
    console.log(`${product.name}: CA$${(product.amount / 100).toFixed(2)}/month configured in test mode.`);
  }
  const existing = await stripe.billingPortal.configurations.list({ active: true, limit: 100 });
  const portal = existing.data.find(item => item.metadata?.application === "onlyforseniors") ?? await stripe.billingPortal.configurations.create({
    metadata: { application: "onlyforseniors" },
    default_return_url: "https://onlyforseniors.ca/list-business/dashboard/",
    business_profile: { headline: "Manage your Only For Seniors subscription", privacy_policy_url: "https://onlyforseniors.ca/privacy/", terms_of_service_url: "https://onlyforseniors.ca/terms/" },
    features: {
      invoice_history: { enabled: true },
      payment_method_update: { enabled: true },
      subscription_cancel: { enabled: true, mode: "at_period_end", proration_behavior: "none" },
    },
  }, { idempotencyKey: "ofs-test-billing-portal-v1" });
  values.STRIPE_PORTAL_CONFIGURATION_ID = portal.id;
  let env = existsSync(envPath) ? readFileSync(envPath, "utf8") : "";
  for (const [key, value] of Object.entries(values)) {
    const pattern = new RegExp(`^${key}=.*$`, "m");
    env = pattern.test(env) ? env.replace(pattern, `${key}=${value}`) : `${env.trimEnd()}\n${key}=${value}\n`;
  }
  writeFileSync(envPath, env, { mode: 0o600 });
  console.log("Test pricing and billing portal saved to .env.local. No real payments were enabled.");
}

main().catch(error => {
  console.error(error instanceof Stripe.errors.StripeError ? `Stripe setup failed (${error.type}). Check the account and test key permissions.` : error instanceof Error ? error.message : "Stripe setup failed.");
  process.exitCode = 1;
});
