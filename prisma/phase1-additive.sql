-- Phase 1 additive upgrade for the existing public schema.
BEGIN;
ALTER TABLE "Business" ADD COLUMN IF NOT EXISTS "reviewNote" TEXT,
  ADD COLUMN IF NOT EXISTS "reviewStatus" TEXT NOT NULL DEFAULT 'PENDING',
  ADD COLUMN IF NOT EXISTS "reviewedAt" TIMESTAMP(3),
  ALTER COLUMN "isPublished" SET DEFAULT false;
ALTER TABLE "Subscription" ALTER COLUMN "status" SET DEFAULT 'INCOMPLETE';
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "authId" TEXT,
  ADD COLUMN IF NOT EXISTS "businessName" TEXT,
  ADD COLUMN IF NOT EXISTS "onboardingProfile" JSONB,
  ALTER COLUMN "passwordHash" DROP NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS "User_authId_key" ON "User"("authId");
COMMIT;
