import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Star, BadgeCheck } from "lucide-react";
import { Business, getSubcategory } from "@/lib/businesses";
import { SaveButton } from "./SaveButton";

export function BusinessCard({ business }: { business: Business }) {
  const sub = getSubcategory(business.subcategorySlug);
  return (
    <article className="business-listing-card group flex flex-col overflow-hidden">
      <Link href={`/businesses/${business.id}/`} className="flex flex-1 flex-col" aria-label={`View ${business.name}`}>
        <div className="relative aspect-[16/10] bg-brand-50">
          <Image src={business.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
          {business.isFeatured && <span className="profile-photo-badge">Featured</span>}
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5">
          {sub && <p className="text-sm font-semibold text-brand">{sub.subcategory.name}</p>}
          <h3 className="listing-card-title">{business.name}</h3>
          {business.tagline && <p className="text-base text-slate-600">{business.tagline}</p>}
          <p className="flex items-center gap-2 text-slate-600"><MapPin size={18} aria-hidden="true" /> {business.city}, {business.province}</p>
          <div className="flex flex-wrap gap-3 text-base text-brand-800">
            {business.isVerified && <span className="inline-flex gap-1 items-center"><BadgeCheck size={18} aria-hidden="true" /> Verified</span>}
            {business.rating !== undefined && (
              <span className="inline-flex gap-1 items-center"><Star size={17} aria-hidden="true" /> {business.rating.toFixed(1)}{business.reviewCount !== undefined && ` (${business.reviewCount})`}</span>
            )}
          </div>
          <span className="listing-card-link inline-flex items-center gap-2 pt-2">View business <ArrowRight size={18} aria-hidden="true" /></span>
        </div>
      </Link>
      <SaveButton />
    </article>
  );
}
