-- Add multiple service placements without removing existing listing fields.
BEGIN;
CREATE TABLE IF NOT EXISTS "BusinessService" (
  "businessId" TEXT NOT NULL,
  "subcategoryId" TEXT NOT NULL,
  CONSTRAINT "BusinessService_pkey" PRIMARY KEY ("businessId", "subcategoryId"),
  CONSTRAINT "BusinessService_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "Business"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "BusinessService_subcategoryId_fkey" FOREIGN KEY ("subcategoryId") REFERENCES "Subcategory"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX IF NOT EXISTS "BusinessService_subcategoryId_idx" ON "BusinessService"("subcategoryId");
INSERT INTO "BusinessService" ("businessId", "subcategoryId")
SELECT "id", "subcategoryId" FROM "Business" WHERE "subcategoryId" IS NOT NULL
ON CONFLICT DO NOTHING;
ALTER TABLE "BusinessService" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE "BusinessService" FROM anon, authenticated;
ALTER TABLE "Subscription"
  ADD COLUMN IF NOT EXISTS "paidListings" INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS "paidServiceExtras" INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS "paidCategoryExtras" INTEGER NOT NULL DEFAULT 0;
COMMIT;
