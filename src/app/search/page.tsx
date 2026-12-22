import { getPublishedBusinesses } from "@/lib/server/directory";
import Link from "next/link";
import { Search } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { getAllCategories } from "@/lib/businesses";
import { SearchClient } from "@/components/ui/SearchClient";

export const metadata = {
  title: "Search — Only For Seniors",
  description: "Search listings and categories on Only For Seniors.",
};

export const dynamic = "force-dynamic";

export default async function SearchPage() {
  const businesses = await getPublishedBusinesses();
  const categories = getAllCategories();
  return (
    <div className="min-h-screen bg-white">
      <PageHero title="Find a service" description="Search by service, business or keyword." icon={Search} back={{ href: "/", label: "Home" }} />
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        <SearchClient businesses={businesses} categories={categories} />
      </div>
    </div>
  );
}
