import type { Category } from "@/lib/businesses";

const descriptions: Record<string, string> = {
  "active-aging-recreation": "Fitness and programs to stay active and connected.",
  housing: "Retirement living, assisted living, long-term care and respite.",
  community: "Senior centres, recreation, day programs and caregiver relief.",
  "home-care": "Personal care, meals, housekeeping and companionship at home.",
  dating: "Dating, friendship and social connections in later life.",
  events: "Workshops, social gatherings, fairs and support groups.",
  "falls-wandering": "Fall detection, safety equipment and mobility aids.",
  "health-wellness": "Nursing, physiotherapy, dental care, hearing and more.",
  "home-adaptations": "Practical home improvements, technology and everyday help.",
  "home-maintenance": "Repairs, cleaning, yard care and winter maintenance.",
  "intimate-wellness": "Resources for emotional closeness, relationships and intimacy.",
  "legal-financial": "Legal advice, financial planning, taxes and benefits support.",
  transportation: "Rides, medical transport and mobility equipment.",
  pastoral: "Home visits, worship services and spiritual support.",
  "pet-therapy": "Therapy animals, pet care, veterinary visits and grooming.",
  shopping: "Pharmacy and grocery delivery, medical supplies and clothing.",
  "senior-concierge-errands": "Errands, companion drivers and day programs.",
  "senior-travel": "Travel agents, group tours, cruises and accessible trips.",
  "sexual-health": "Sexual health education, counselling and clinical care.",
  "tech-help-for-seniors": "Patient help with devices, video calls and online services.",
  "training-careers": "Career support, job training and opportunities to volunteer.",
  "transition-downsizing": "Moving, downsizing, estate services and preserving memories.",
  volunteer: "Find volunteer opportunities and ways to help your community.",
  "wellness-comfort": "Personal wellness, day clubs and emotional support.",
};

export function getCategoryDescription(category: Category): string {
  return descriptions[category.slug] ?? category.description ?? `Explore ${category.name.toLowerCase()} services.`;
}
