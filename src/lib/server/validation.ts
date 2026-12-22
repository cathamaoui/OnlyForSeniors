import { z } from "zod";
import { CANADIAN_PROVINCES, getAllCategories } from "@/lib/businesses";
import { uniqueServices } from "@/lib/listingPricing";

const short = (max: number) => z.string().trim().max(max);
const provinceCodes = CANADIAN_PROVINCES.map((p) => p.code);
const optionalUrl = z.union([z.literal(""), z.string().url().max(1500).refine((v) => /^https?:\/\//i.test(v))]).optional().default("");

export const registerSchema = z.object({
  businessName: short(150).min(2),
  contactName: short(100).min(2),
  email: z.string().trim().email().max(254),
  phone: short(30).refine((v) => v.replace(/\D/g, "").length >= 10),
  password: z.string().min(12).max(128),
});

const serviceSelectionSchema = z.object({ categorySlug: short(100).min(1), subcategorySlug: short(100).min(1) });
export const profileSchema = z.object({
  street: short(180),
  city: short(100).min(1),
  province: z.string().refine((v) => provinceCodes.includes(v)),
  postalCode: short(10).regex(/^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/),
  website: optionalUrl,
  categorySlug: short(100).optional().default(""),
  subcategorySlug: short(100).optional().default(""),
  services: z.array(serviceSelectionSchema).max(122).optional(),
  serviceArea: short(200).optional().default(""),
  description: short(4000).min(20),
  logoUrl: optionalUrl,
}).transform(value => {
  const services = uniqueServices(value.services ?? (value.categorySlug && value.subcategorySlug
    ? [{ categorySlug: value.categorySlug, subcategorySlug: value.subcategorySlug }] : []));
  return { ...value, services, categorySlug: services[0]?.categorySlug ?? "", subcategorySlug: services[0]?.subcategorySlug ?? "" };
}).superRefine((value, ctx) => {
  const catalog = getAllCategories().filter(item => !item.isNews);
  if (!value.services.length || value.services.some(service => !catalog.some(category => category.slug === service.categorySlug && category.subcategories.some(sub => sub.slug === service.subcategorySlug)))) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Choose at least one valid service type." });
  }
});

export const listingSchema = z.object({
  name: short(150).min(2),
  tagline: short(150).optional().default(""),
  email: z.string().trim().email().max(254),
  phone: short(30).optional().default(""),
  profile: profileSchema,
});

export const inquirySchema = z.object({
  businessId: short(100).min(1),
  name: short(100).min(2),
  email: z.string().trim().email().max(254),
  message: short(3000).min(5),
  website: short(200).optional().default(""), // Honeypot
});
