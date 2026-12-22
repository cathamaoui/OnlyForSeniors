export type ServiceSelection = { categorySlug: string; subcategorySlug: string };

export function uniqueServices(services: ServiceSelection[]): ServiceSelection[] {
  const unique = new Map<string, ServiceSelection>();
  for (const service of services) unique.set(`${service.categorySlug}/${service.subcategorySlug}`, service);
  return [...unique.values()];
}

export type ListingPrice = {
  listings: number;
  serviceTypes: number;
  mainCategories: number;
  extraServices: number;
  extraCategories: number;
  monthlyCents: number;
};

export const BASE_MONTHLY_CENTS = 1000;
export const EXTRA_SERVICE_CENTS = 100;
export const EXTRA_CATEGORY_CENTS = 200;

export function listingPrice(services: ServiceSelection[], fallbackCategory = ""): ListingPrice {
  const distinct = uniqueServices(services);
  const mainCategories = new Set(distinct.map(service => service.categorySlug));
  if (mainCategories.size === 0 && fallbackCategory) mainCategories.add(fallbackCategory);
  const extraServices = Math.max(0, distinct.length - 2);
  const extraCategories = Math.max(0, mainCategories.size - 1);
  return {
    listings: 1, serviceTypes: distinct.length, mainCategories: mainCategories.size,
    extraServices, extraCategories,
    monthlyCents: BASE_MONTHLY_CENTS + extraServices * EXTRA_SERVICE_CENTS + extraCategories * EXTRA_CATEGORY_CENTS,
  };
}

export function combinePrices(prices: ListingPrice[]): ListingPrice {
  return prices.reduce((total, item) => ({
    listings: total.listings + item.listings,
    serviceTypes: total.serviceTypes + item.serviceTypes,
    mainCategories: total.mainCategories + item.mainCategories,
    extraServices: total.extraServices + item.extraServices,
    extraCategories: total.extraCategories + item.extraCategories,
    monthlyCents: total.monthlyCents + item.monthlyCents,
  }), { listings: 0, serviceTypes: 0, mainCategories: 0, extraServices: 0, extraCategories: 0, monthlyCents: 0 });
}

export function formatMonthlyPrice(cents: number) {
  return (cents / 100).toLocaleString("en-CA", { style: "currency", currency: "CAD" });
}

export type PlacementSource = { categorySlug: string; subcategorySlug: string; servicePlacements?: ServiceSelection[] };

export function placementsFor(source: PlacementSource): ServiceSelection[] {
  return source.servicePlacements?.length
    ? source.servicePlacements
    : source.subcategorySlug ? [{ categorySlug: source.categorySlug, subcategorySlug: source.subcategorySlug }] : [];
}

export function matchesCategory(source: PlacementSource, categorySlug: string): boolean {
  return source.categorySlug === categorySlug || placementsFor(source).some(item => item.categorySlug === categorySlug);
}

export function matchesService(source: PlacementSource, categorySlug: string, subcategorySlug: string): boolean {
  return placementsFor(source).some(item => item.categorySlug === categorySlug && item.subcategorySlug === subcategorySlug);
}
