import { matchesCategory, matchesService } from "@/lib/listingPricing";
import { getPublishedBusinesses } from "@/lib/server/directory";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Sparkles, ArrowUpRight } from "lucide-react";
import {
  getCategoryBySlug,
  getAllCategories,
} from "@/lib/businesses";
import { BusinessCard } from "@/components/ui/BusinessCard";
import { PageHero } from "@/components/layout/PageHero";
import { iconForSlugServer } from "@/components/ui/categoryIcons";
import { getCategoryDescription } from "@/lib/categoryDescriptions";
import { SubcategoryCard } from "@/components/ui/SubcategoryCard";
import { getSubcategoryBlurb } from "@/lib/subcategoryBlurbs";
import {
  getAllEvents,
  getBoostedEvents,
  getUpcomingEvents,
  formatEventDateLong,
  formatEventTimeRange,
} from "@/lib/events";
import { EventCard } from "@/components/ui/EventCard";
import { CalendarGrid } from "@/components/ui/CalendarGrid";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return getAllCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  return {
    title: cat ? `${cat.name} — Only For Seniors` : "Category — Only For Seniors",
    description: cat ? `Browse ${cat.name} on Only For Seniors.` : undefined,
  };
}

type Search = { [key: string]: string | string[] | undefined };

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) notFound();

  // /categories/news/ is the Calendar of Events.
  // The data category is still slug "news" for backwards compat, but
  // the page itself is a full calendar with month grid + featured strip
  // + upcoming list.
  if (slug === "news") {
    const allEvents = getAllEvents();
    const upcoming = getUpcomingEvents();
    const boosted = getBoostedEvents();
    return (
      <div className="min-h-screen bg-white">
        <PageHero title="Calendar of Events" icon={CalendarDays}
          back={{ href: "/categories/", label: "All categories" }}
          description="Explore upcoming workshops, support groups, clinics and community gatherings."
          meta={<Link href="/for-businesses/" className="page-text-link">Promote an event <ArrowUpRight size={17} aria-hidden="true" /></Link>} />

        <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
          {/* Boosted events — pinned, prominent. Screen-only marketing
              surface; hidden on print since the printed list already
              includes every event for the month. */}
          {boosted.length > 0 && (
            <section className="no-print">
              <div className="flex items-center gap-2 mb-5">
                <Sparkles className="w-5 h-5 text-amber-500" strokeWidth={2} />
                <h2 className="text-2xl font-display font-medium text-slate-900">
                  Featured this month
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {boosted.slice(0, 3).map((e) => (
                  <EventCard key={e.id} event={e} />
                ))}
              </div>
            </section>
          )}

          {/* Calendar grid */}
          <section className="no-print">
            <h2 className="text-2xl font-display font-medium text-slate-900 mb-4">
              Browse the calendar
            </h2>
            <CalendarGrid events={allEvents} />
          </section>

          {/* All upcoming events, chronological list. Screen-only;
              the printed list already shows every event for the month. */}
          <section className="no-print">
            <h2 className="text-2xl font-display font-medium text-slate-900 mb-5">
              All upcoming events
            </h2>
            {upcoming.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 text-center shadow-sm">
                <p className="text-lg text-slate-900 font-bold">No events scheduled.</p>
                <p className="text-base text-slate-600 mt-2">
                  Check back soon — new events are added every week.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {upcoming.map((e) => (
                  <EventCard key={e.id} event={e} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    );
  }

  // Normal category page. Static export: always sort newest first.
  const sorted = (await getPublishedBusinesses()).filter(b => matchesCategory(b, slug)).sort((a, b) => {
    const ad = a.dateAdded ? Date.parse(a.dateAdded) : 0;
    const bd = b.dateAdded ? Date.parse(b.dateAdded) : 0;
    return bd - ad;
  });

  // Build a subcategory → count lookup so we can show counts on the chips.
  const subCount = (subSlug: string) => sorted.filter(b => matchesService(b, slug, subSlug)).length;

  return (
    <div className="min-h-screen bg-white">
      <PageHero title={cat.name} icon={iconForSlugServer(cat.slug)}
        back={{ href: "/categories/", label: "All categories" }}
        description={getCategoryDescription(cat)}
        meta={<><span>{cat.subcategories.length} service types</span><span>{sorted.length} business listing{sorted.length === 1 ? "" : "s"}</span></>} />
      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Subcategory tile cards — mirror the homepage layout so seniors
            get a consistent pattern across the site. */}
        {cat.subcategories.length > 0 && (
          <section>
            <h2 className="interior-section-title">
              Explore services
            </h2>
            <div className="interior-card-grid">
              {cat.subcategories.map((sub) => {
                const count = subCount(sub.slug);
                return (
                  <SubcategoryCard
                    key={sub.slug}
                    categorySlug={cat.slug}
                    subcategory={sub}
                    count={count}
                    description={getSubcategoryBlurb(cat.slug, sub.slug)}
                  />
                );
              })}
            </div>
          </section>
        )}

        {/* Listings grid */}
        {sorted.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
            <p className="text-lg text-slate-900 font-bold">No listings in this category yet.</p>
            <p className="text-base text-slate-600 mt-2">Know a local provider? Businesses can submit a listing for review.</p>
            <Link href="/list-business/" className="interior-event-link">Add a business listing →</Link>
          </div>
        ) : (
          <section>
            <h2 className="interior-section-title">Business listings</h2>
            <div className="listing-grid">
              {sorted.map((b) => <BusinessCard key={b.id} business={b} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
