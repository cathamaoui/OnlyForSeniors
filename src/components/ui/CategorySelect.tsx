"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { CategoryGlyph } from "./CategoryGlyph";

type Props = {
  id: string;
  value: string;
  categories: { slug: string; name: string }[];
  invalid?: boolean;
  onChange: (slug: string) => void;
  onBlur: () => void;
};

export function CategorySelect({ id, value, categories, invalid, onChange, onBlur }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const selected = categories.find((category) => category.slug === value);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
          onBlur();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        id={id}
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-choices`}
        aria-invalid={invalid || undefined}
        onClick={() => setOpen(!open)}
        className="flex w-full min-h-touch items-center gap-3 rounded-lg border-2 border-slate-300 bg-white px-4 py-3 text-left text-lg text-slate-900 focus:border-blue-700 focus:ring-4 focus:ring-blue-100"
      >
        {selected && <CategoryGlyph slug={selected.slug} />}
        <span className="flex-1">{selected?.name ?? "Choose a category…"}</span>
        <ChevronDown size={20} aria-hidden="true" />
      </button>
      {open && (
        <div id={`${id}-choices`} className="absolute z-30 mt-2 max-h-80 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white p-1 shadow-lg">
          {categories.map((category) => (
            <button
              key={category.slug}
              type="button"
              aria-pressed={value === category.slug}
              onClick={() => {
                onChange(category.slug);
                setOpen(false);
                trigger.current?.focus();
              }}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-base hover:bg-blue-50 focus-visible:bg-blue-50 ${value === category.slug ? "bg-blue-50 text-blue-900" : "text-slate-900"}`}
            >
              <CategoryGlyph slug={category.slug} />
              <span className="flex-1">{category.name}</span>
              {value === category.slug && <Check size={19} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
