import { iconForSlugServer } from "@/components/ui/categoryIcons";

/** A consistent line icon for the selected service category. */
export function CategoryGlyph({ slug }: { slug: string }) {
  const Icon = iconForSlugServer(slug);
  return (
    <span className="inline-flex h-8 w-8 align-middle items-center justify-center rounded-lg bg-blue-50 text-blue-800" aria-hidden="true">
      <Icon size={19} strokeWidth={1.8} />
    </span>
  );
}
