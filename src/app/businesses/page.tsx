import { getPublishedBusinesses } from "@/lib/server/directory";
import Link from "next/link";
import { Store } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { getAllCategories } from "@/lib/businesses";
import { BusinessesView } from "@/components/ui/BusinessesView";

export const metadata = {
  title: "All Listings — Only For Seniors",
  description: "Browse every listing on Only For Seniors.",
};

export const dynamic = "force-dynamic";

export default async function AllBusinessesPage() {
  const businesses = await getPublishedBusinesses();
  const categories = getAllCategories();
  return (
    <div className="min-h-screen bg-white">
      <PageHero title="Browse business listings" description="Explore businesses and services across Canada." icon={Store} back={{ href: "/", label: "Home" }} />
      <div className="max-w-6xl mx-auto px-4 py-6">
        <BusinessesView businesses={businesses} categories={categories} />
      </div>
    </div>
  );
}
