import { placementsFor } from "@/lib/listingPricing";
import { getPublishedBusinesses } from "@/lib/server/directory";
import { InquiryForm } from "@/components/ui/InquiryForm";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  Globe,
  Star,
  BadgeCheck,
  Clock,
  Tag,
} from "lucide-react";
import { getCategoryBySlug, getSubcategory } from "@/lib/businesses";
import { DetailActions } from "@/components/ui/DetailActions";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const b = (await getPublishedBusinesses()).find(item => item.id === slug);
  return {
    title: b ? `${b.name} — Only For Seniors` : "Listing — Only For Seniors",
    description: b?.tagline,
  };
}

export default async function BusinessDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const b = (await getPublishedBusinesses()).find(item => item.id === slug);
  if (!b) notFound();

  const cat = getCategoryBySlug(b.categorySlug);
  const sub = getSubcategory(b.subcategorySlug);

  return (
    <div className="interior-page">
      <section className="page-hero">
        <div className="page-shell">
          <div className="flex items-center justify-between gap-3">
            <Link href={cat ? `/categories/${cat.slug}/` : "/businesses/"} className="page-back">
              <ArrowLeft size={19} aria-hidden="true" /> {cat?.name ?? "Business listings"}
            </Link>
            <DetailActions />
          </div>
          <div className="profile-hero">
            <div className="profile-heading">
              <p className="interior-eyebrow">{sub?.subcategory.name ?? "Business listing"}</p>
              <h1>{b.name}</h1>
              {b.tagline && <p className="page-hero-description">{b.tagline}</p>}
              <div className="profile-meta">
                <span><MapPin size={19} aria-hidden="true" /> {b.city}, {b.province}</span>
                {b.isVerified && <span><BadgeCheck size={19} aria-hidden="true" /> Verified</span>}
                {b.priceRange && <span>{b.priceRange}</span>}
                {b.rating !== undefined && <span><Star size={18} aria-hidden="true" /> {b.rating.toFixed(1)}{b.reviewCount !== undefined && ` (${b.reviewCount} reviews)`}</span>}
              </div>
              <div className="profile-contact-row">
                {b.phone && <a href={`tel:${b.phone.replace(/[^+\d]/g, "")}`} className="primary-action"><Phone size={20} aria-hidden="true" /> Call {b.phone}</a>}
                {b.email && <a href={`mailto:${b.email}`} className="secondary-action"><Mail size={20} aria-hidden="true" /> Email business</a>}
                {b.website && <a href={b.website} target="_blank" rel="noopener noreferrer" className="secondary-action"><Globe size={20} aria-hidden="true" /> Website</a>}
              </div>
            </div>
            <div className="profile-image">
              <Image src={b.image} alt={b.name} fill sizes="(min-width: 900px) 40vw, 100vw" className="object-cover" priority />
              {b.isFeatured && <span className="profile-photo-badge">Featured</span>}
            </div>
          </div>
        </div>
      </section>

      <div className="page-shell interior-body grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.55fr)] gap-6">
        <div className="space-y-5">
          <section className="design-panel">
            <h2 className="interior-section-title">About this business</h2>
            <p className="text-slate-600 leading-relaxed whitespace-pre-line">{b.description}</p>
            {b.tags && b.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-5">
                {b.tags.map((tag) => <span key={tag} className="inline-flex items-center gap-1.5 rounded-lg border border-brand-200 px-3 py-1.5 text-base text-brand-800"><Tag size={15} aria-hidden="true" /> {tag}</span>)}
              </div>
            )}
            {cat && (
              <div className="border-t border-border pt-4 mt-6 text-base">
                <p className="font-semibold mb-2">Services</p>
                <Link href={`/categories/${cat.slug}/`} className="page-text-link">{cat.name}</Link>
                {placementsFor(b).map(placement => (
                  <Link key={placement.categorySlug + "/" + placement.subcategorySlug} href={`/categories/${placement.categorySlug}/${placement.subcategorySlug}/`} className="page-text-link block mt-1">
                    {getSubcategory(placement.subcategorySlug)?.subcategory.name ?? placement.subcategorySlug}
                  </Link>
                ))}
              </div>
            )}
          </section>
          <section className="design-panel">
            <h2 className="interior-section-title">Get in touch</h2>
            <p className="text-slate-600">Contact this business directly to discuss your needs, availability and pricing.</p>
            <InquiryForm businessId={b.id} />
            <div className="profile-contact-row">
              {b.phone && <a href={`tel:${b.phone.replace(/[^+\d]/g, "")}`} className="primary-action"><Phone size={20} aria-hidden="true" /> Call business</a>}
              {b.email && <a href={`mailto:${b.email}`} className="secondary-action"><Mail size={20} aria-hidden="true" /> Send an email</a>}
            </div>
          </section>
        </div>
        <aside className="space-y-5">
          <section className="design-panel space-y-4">
            <h2 className="text-xl font-bold">Contact information</h2>
            {b.phone && <a href={`tel:${b.phone.replace(/[^+\d]/g, "")}`} className="flex gap-3 items-center page-text-link"><Phone size={19} aria-hidden="true" /> {b.phone}</a>}
            {b.email && <a href={`mailto:${b.email}`} className="flex gap-3 items-start page-text-link break-all"><Mail size={19} className="shrink-0 mt-1" aria-hidden="true" /> {b.email}</a>}
            {b.website && <a href={b.website} target="_blank" rel="noopener noreferrer" className="flex gap-3 items-center page-text-link"><Globe size={19} aria-hidden="true" /> Visit website</a>}
            <div className="flex items-start gap-3 text-slate-600"><MapPin size={19} className="shrink-0 mt-1 text-brand" aria-hidden="true" /><div>{b.address && <p>{b.address}</p>}<p>{b.city}, {b.province} {b.postalCode}</p></div></div>
            {b.hours && <div className="flex gap-3 items-start text-slate-600"><Clock size={19} className="shrink-0 mt-1 text-brand" aria-hidden="true" /> {b.hours}</div>}
          </section>
          <section className="form-note">
            <h2 className="text-lg font-bold mb-2">Safety tip</h2>
            <p>Always verify a business before sending money or personal information. If something feels off, ask a friend or family member for advice.</p>
          </section>
        </aside>
      </div>
    </div>
  );
}
