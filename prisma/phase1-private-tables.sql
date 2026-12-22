-- Run after explicitly approving the application's private-table access model.
BEGIN;
-- These application tables are accessed by the Next.js server via Prisma.
-- Prevent direct access from the public Supabase Data API.
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Business" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "BusinessHours" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "BusinessImage" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Category" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Subcategory" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Inquiry" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Review" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Subscription" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE "User", "Business", "BusinessHours", "BusinessImage", "Category", "Subcategory", "Inquiry", "Review", "Subscription" FROM anon, authenticated;
COMMIT;
