import Link from "next/link";
import { MapPin, BadgeCheck, Heart, Phone, ArrowRight } from "lucide-react";
import { getAllCategories } from "@/lib/businesses";
import { CategorySearch } from "@/components/ui/CategorySearch";
import { CategoryCard } from "@/components/ui/CategoryCard";

export const metadata = {
  title: "Only For Seniors — Canada's Senior Marketplace",
  description:
    "Find trusted businesses, services, and products for Canadian seniors. No ads. Just the people who can help.",
};

/**
 * Short, plain-language descriptions for each category card on the
 * homepage. Keys are category slugs. Falls back to the category's own
 * description (if any) or to a generic placeholder.
 */
const CATEGORY_BLURBS: Record<string, string> = {
  "active-aging-recreation":
    "Fitness and intergenerational programs to keep you active and connected.",
  "training-careers":
    "Career coaching, skills training, and volunteer-to-paid pathways for encore careers.",
  "senior-travel":
    "Travel agents, group tours, cruises, and accessible trips designed for older travelers.",
  community:
    "Senior centres, day programs, recreation, and caregiver relief.",
  dating: "Senior dating sites, matchmaking, and companionship clubs.",
  "falls-wandering":
    "Grab bars, medical alerts, fall detection, and home safety equipment.",
  "health-wellness":
    "Doctors, nurses, physiotherapy, dental, hearing, and mental health.",
  "home-adaptations":
    "Senior-friendly handyman, smart-home tech, mobile grooming, and errand help.",
  "home-care":
    "Personal care, meal services, housekeeping, and companionship at home.",
  "home-maintenance":
    "Handyman, snow removal, lawn care, and house cleaning services.",
  housing:
    "Retirement living, assisted living, long-term care, and respite options.",
  "intimate-wellness":
    "Friendship clubs, intimacy aids, bedroom safety, and relationship coaching.",
  "legal-financial":
    "Estate law, financial planning, tax help, and benefits navigation.",
  pastoral:
    "In-home pastoral visits, worship services, and end-of-life spiritual care.",
  "pet-therapy":
    "Therapy animals, pet sitting, dog walking, mobile vets, and grooming.",
  "sexual-health":
    "Pelvic floor therapy, menopause care, ED clinics, and STI testing.",
  shopping:
    "Pharmacy and grocery delivery, medical supplies, and adaptive clothing.",
  events:
    "Senior fairs, workshops, social events, outdoor trips, and support groups.",
  transportation:
    "Rides, medical transport, wheelchair vans, and mobility equipment.",
  "transition-downsizing":
    "Senior move managers, estate sales, memoir writers, and legacy services.",
  "volunteer":
    "Volunteer opportunities, board positions, and skills-based giving.",
  "tech-help-for-seniors":
    "Patient, one-on-one tech help for smartphones, video calls, online banking, and digital organization.",
  "senior-concierge-errands":
    "Errands, companion drivers, adult day programs, fraud protection, and personal concierge services.",
  "wellness-comfort":
    "Mobile hair and beauty, adult day clubs, and loneliness and grief support.",
};

function describe(c: { slug: string; description?: string }): string {
  return CATEGORY_BLURBS[c.slug] ?? c.description ?? "Browse trusted local services.";
}

export default function HomePage() {
  const allCats = getAllCategories()
    .filter((c) => !c.isNews)
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="min-h-screen bg-white">
      {/* HERO */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 pt-10 pb-12 md:pt-14 md:pb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-[1.1] tracking-tight max-w-4xl text-slate-900 text-balance">
            Your Trusted Hub for{" "}
            <span className="italic font-display font-bold text-brand">
              Senior Living
            </span>{" "}
            &amp; Local Care.
          </h1>

          <h2 className="mt-4 text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed">
            Connecting adults with high-trust local services, independent
            living resources, and vibrant social events right in your
            neighborhood.
          </h2>

          {/* Search bar — plain input, no All Categories button. Category
              discovery happens through the tiles below. */}
          <div className="mt-7 max-w-4xl">
            <CategorySearch categories={allCats} />
          </div>

          {/* Hero CTAs — green primary + navy outline */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/categories/"
              className="inline-flex items-center justify-center gap-2 min-h-touch px-7 py-3.5 bg-brand text-white font-display font-semibold text-lg rounded-md shadow-soft hover:bg-brand-700 hover:shadow-card transition-all duration-150"
            >
              Browse categories
              <ArrowRight className="w-5 h-5" strokeWidth={2} />
            </Link>
            <Link
              href="/how-it-works/"
              className="inline-flex items-center justify-center gap-2 min-h-touch px-7 py-3.5 bg-white text-slate-900 font-display font-semibold text-lg rounded-md border-2 border-slate-900 hover:bg-navy hover:text-white transition-all duration-150"
            >
              How it works
            </Link>
            <a
              href="tel:1-855-555-0123"
              className="inline-flex items-center justify-center gap-2 min-h-touch px-5 py-3.5 bg-white text-slate-900 font-display font-semibold text-base rounded-md border-2 border-slate-200 hover:border-brand hover:text-brand transition-all duration-150"
            >
              <Phone className="w-4 h-4" strokeWidth={1.75} />
              Call the help line
            </a>
          </div>

          {/* Trust strip */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl">
            <div className="flex items-start gap-3 text-base">
              <BadgeCheck className="w-6 h-6 text-brand flex-shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="font-bold text-slate-900">Verified businesses</p>
                <p className="text-slate-600">Every listing is reviewed.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-base">
              <Heart className="w-6 h-6 text-brand flex-shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="font-bold text-slate-900">No ads, ever</p>
                <p className="text-slate-600">We never sell your data.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-base">
              <MapPin className="w-6 h-6 text-brand flex-shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="font-bold text-slate-900">Local to you</p>
                <p className="text-slate-600">Filter by city and province.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HELP-LINE band — DomainMarket-style persistent CTA */}
      <section className="bg-brand-50 border-b border-brand-100">
        <div className="max-w-6xl mx-auto px-4 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-base text-slate-900-600 font-semibold">
              Not sure where to start?
            </p>
            <p className="text-sm text-slate-600">
              Talk to a real human at our free Canadian senior help line.
            </p>
          </div>
          <a
            href="tel:1-855-555-0123"
            className="inline-flex items-center gap-2 self-start sm:self-auto bg-brand text-white px-6 py-3 rounded-md font-display font-bold text-lg shadow-soft hover:bg-brand-700 hover:shadow-card transition-all"
          >
            <Phone className="w-5 h-5" strokeWidth={2} />
            1-855-555-0123
          </a>
        </div>
      </section>

      {/* CATEGORIES — 4 columns on desktop, 2 on tablet, 1 on mobile. */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-14 sm:py-20">
          <div className="mb-8 sm:mb-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 leading-[1.1] tracking-tight">
              Browse{" "}
              <span className="italic font-display font-bold text-brand">
                categories.
              </span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Pick the right service for what you need — every card below leads
              to a verified category page.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {allCats.map((cat) => (
              <CategoryCard
                key={cat.slug}
                category={cat}
                description={describe(cat)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS — DomainMarket "Trusted by industry leaders" pattern */}
      <section className="bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-14 sm:py-20">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 leading-[1.1] tracking-tight">
              Trusted by families.{" "}
              <span className="italic font-display font-bold text-brand">
                Chosen by seniors.
              </span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Real stories from across Canada.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote:
                  "After my mom moved into assisted living in Toronto, OnlyForSeniors helped us find trustworthy in-home physiotherapy within a kilometre of her residence. The reviews were useful.",
                name: "Catherine B.",
                role: "Daughter & caregiver",
                city: "Toronto, ON",
              },
              {
                quote:
                  "I needed a hearing-aid check-up in Ottawa. The site has a clear list of audiology clinics with phone numbers — I called two and got an appointment the same week.",
                name: "Marcel T.",
                role: "Retired teacher",
                city: "Ottawa, ON",
              },
              {
                quote:
                  "Three calls to local handyman services and one showed up the next day to install grab bars. The platform makes the old yellow pages feel antique.",
                name: "Margaret W.",
                role: "Retired nurse",
                city: "Vancouver, BC",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-soft"
              >
                <p className="text-base text-slate-900 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 pt-5 border-t border-slate-200">
                  <p className="font-display font-bold text-slate-900">{t.name}</p>
                  <p className="text-sm text-slate-600">{t.role}</p>
                  <p className="text-xs text-brand mt-1">{t.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Big Help line CTA — closing band before footer */}
      <section className="bg-navy text-white">
        <div className="max-w-6xl mx-auto px-4 py-14 sm:py-20 text-center">
          <p className="text-sm uppercase tracking-widest text-brand-300 font-display font-semibold">
            Free. No obligation. Real humans.
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-display font-bold leading-tight text-white max-w-3xl mx-auto">
            Need help finding the right service?
          </h2>
          <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Call our Canadian senior help line — we&apos;ll point you to a
            local resource, free of charge.
          </p>
          <a
            href="tel:1-855-555-0123"
            className="mt-7 inline-flex items-center gap-2 bg-brand text-white px-8 py-4 rounded-md font-display font-black text-2xl sm:text-3xl shadow-lift hover:bg-brand-700 hover:shadow-card transition-all"
          >
            <Phone className="w-7 h-7" strokeWidth={2} />
            1-855-555-0123
          </a>
          <p className="mt-3 text-sm text-white/60">Mon&ndash;Fri 8am&ndash;8pm ET</p>
        </div>
      </section>
    </div>
  );
}
