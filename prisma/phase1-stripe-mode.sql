-- Prevent sandbox subscriptions from granting paid access on production.
ALTER TABLE "Subscription" ADD COLUMN IF NOT EXISTS "stripeLivemode" BOOLEAN NOT NULL DEFAULT false;
