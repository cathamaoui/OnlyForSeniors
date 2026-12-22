import Link from "next/link";
import { ArrowLeft, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  title: string;
  description?: string;
  eyebrow?: string;
  icon?: LucideIcon;
  back?: { href: string; label: string };
  meta?: ReactNode;
};

export function PageHero({ title, description, eyebrow, icon: Icon, back, meta }: Props) {
  return (
    <section className="page-hero">
      <div className="page-shell">
        {back && <Link href={back.href} className="page-back"><ArrowLeft size={19} aria-hidden="true" /> {back.label}</Link>}
        <div className="page-hero-main">
          {Icon && <span className="page-hero-icon"><Icon size={32} strokeWidth={1.7} aria-hidden="true" /></span>}
          <div className="page-hero-copy">
            {eyebrow && <p className="interior-eyebrow">{eyebrow}</p>}
            <h1>{title}</h1>
            {description && <p className="page-hero-description">{description}</p>}
            {meta && <div className="page-hero-meta">{meta}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
