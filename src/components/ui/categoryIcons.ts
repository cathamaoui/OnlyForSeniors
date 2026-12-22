/**
 * Server-safe icon map for categories. Lives in a non-"use client"
 * module so server components (like the homepage tile grid) can render
 * category icons without violating the client/server boundary.
 */
import {
  Newspaper,
  Package,
  Wrench,
  Theater,
  Heart,
  Brain,
  Briefcase,
  AlertTriangle,
  Dog,
  Church,
  HandHeart,
  Home,
  Hammer,
  Stethoscope,
  Bus,
  Scale,
  Users,
  Building2,
  ShoppingCart,
  Laptop,
  Plane,
  Dumbbell,
  HeartHandshake,
  ShieldCheck,
  Search,
  CalendarDays, FileText, Gift, Truck, Smartphone, Video, Wallet, FolderOpen,
  Scissors, ShieldAlert, BellRing, MapPin, BedDouble, Footprints, PawPrint,
  BookOpen, Cross, UserRound, MessageCircle, Utensils, Snowflake, Leaf,
  Activity, Ear, HeartPulse, Accessibility, Car, Landmark, Calculator,
  ShoppingBasket, Shirt, Pill, GraduationCap, Ship, Mountain, ClipboardList,
  type LucideIcon,
} from "lucide-react";

const SLUG_TO_ICON: Record<string, LucideIcon> = {
  news: Newspaper,
  "transition-downsizing": Package,
  "home-adaptations": Wrench,
  "active-aging-recreation": Dumbbell,
  "training-careers": Briefcase,
  "senior-travel": Plane,
  "active-aging": Theater, // legacy
  "wellness-comfort": Brain,
  "tech-help-for-seniors": Laptop,
  "senior-concierge-errands": Briefcase,
  "concierge-tech": Briefcase, // legacy slug — kept for any old references
  "falls-wandering": AlertTriangle,
  "pet-therapy": Dog,
  pastoral: Church,
  volunteer: HandHeart,
  "home-care": Home,
  "home-maintenance": Hammer,
  "health-wellness": Stethoscope,
  transportation: Bus,
  "legal-financial": Scale,
  community: Users,
  housing: Building2,
  shopping: ShoppingCart,
  dating: Heart,
  "sexual-health": HeartHandshake,
  "intimate-wellness": HeartHandshake,
  events: CalendarDays,
  safety: ShieldCheck,
  default: Search,
};

export function iconForSlugServer(slug: string): LucideIcon {
  return SLUG_TO_ICON[slug] ?? SLUG_TO_ICON.default;
}

const SUBCATEGORY_ICONS: Record<string, LucideIcon> = {
  "senior-move-managers": Truck, "estate-liquidation": FileText, "legacy-memoir": BookOpen, "grandparent-gift-logistics": Gift,
  "senior-handyman": Wrench, "mobile-grooming-vets": PawPrint, "smart-home-techs": Home, "errand-concierges": ShoppingBasket,
  intergenerational: Users, "adaptive-fitness": Dumbbell,
  "travel-agents": Plane, "group-tours": Users, "accessible-travel": Accessibility, cruises: Ship, "day-trips": Mountain,
  "encore-career": Briefcase, "job-training": GraduationCap, "volunteer-work": HandHeart,
  "mobile-beauty": Scissors, "adult-day-clubs": Users, "loneliness-grief": HeartHandshake,
  "tech-training": Laptop, "smartphone-help": Smartphone, "video-calls": Video, "online-banking": Wallet, "digital-organization": FolderOpen,
  "senior-concierge": HandHeart, "errand-services": ShoppingBasket, "companion-drivers": Car, "adult-day-centres": Building2, "fraud-prevention": ShieldAlert,
  "fall-detection": AlertTriangle, "medical-alerts": BellRing, "gps-trackers": MapPin, "grab-bars": Wrench, "non-slip": Footprints,
  "bed-exit-alarms": BedDouble, "hip-protectors": ShieldCheck, "walkers-rollators": Accessibility, "home-assessments": Home,
  "therapy-animal-visits": HandHeart, "service-dogs": Dog, "pet-sitting": Home, "dog-walking": Footprints, "pet-grooming": Scissors,
  "veterinary-house-calls": Stethoscope, "pet-fostering": PawPrint,
  "in-home-visits": Home, "worship-services": Church, "sacramental-care": Cross, "bible-study": BookOpen, interfaith: Users, chaplaincy: HandHeart,
  "for-individuals": UserRound, "for-companies": Building2, "seeking-volunteers": Users, "board-members": ClipboardList,
  "peer-support": HeartHandshake, "skills-based": GraduationCap, "one-time-events": CalendarDays,
  "personal-care": HandHeart, "meal-services": Utensils, housekeeping: Home, companionship: Users,
  handyman: Hammer, "snow-removal": Snowflake, "lawn-care": Leaf, "home-modifications": Wrench, "house-cleaning": Home,
  "nursing-care": HeartPulse, physiotherapy: Activity, "foot-care": Footprints, dental: Stethoscope, "dental-care": HeartPulse,
  "hearing-vision": Ear, massage: HandHeart, "patient-advocates": ClipboardList,
  "medical-transport": HeartPulse, rides: Car, "wheelchair-van": Bus, "mobility-equipment": Accessibility,
  "estate-law": Scale, "financial-planning": Landmark, "tax-services": Calculator, "benefits-help": Wallet,
  "senior-centres": Building2, "day-programs": CalendarDays, recreation: Dumbbell, "caregiver-relief": HandHeart,
  "retirement-living": Home, "long-term-care": Building2, "assisted-living": HeartHandshake, "respite-care": BedDouble,
  "senior-dating-sites": Laptop, matchmaking: Heart, "social-clubs": Users, "companionship-dates": HeartHandshake,
  "romantic-travel": Plane, "friendship-pen-pals": MessageCircle, "second-marriage": Heart,
  "pelvic-floor": Activity, menopause: HeartPulse, "ed-clinics": Stethoscope, "sexual-health-edu": BookOpen, "couples-counseling": MessageCircle, "sti-testing": ClipboardList,
  "love-connection": Heart, "friendship-clubs": Users, "intimacy-aids": HandHeart, "bedroom-safety": BedDouble, "relationship-coaching": MessageCircle, "mature-wellness": HeartPulse,
  "pharmacy-delivery": Pill, "grocery-delivery": ShoppingBasket, "medical-supplies": Package, "adaptive-clothing": Shirt,
  "senior-fairs": CalendarDays, "workshops-classes": GraduationCap, "social-events": Users, "outdoor-trips": Mountain, fundraisers: Gift, "support-groups": HeartHandshake,
};

export function iconForSubcategory(categorySlug: string, subcategorySlug: string): LucideIcon {
  return SUBCATEGORY_ICONS[subcategorySlug] ?? iconForSlugServer(categorySlug);
}
