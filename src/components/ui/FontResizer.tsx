"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

const STORAGE_KEY = "ofs-font-scale";
const SIZES = [
  { label: "Small", value: 0.9 },
  { label: "Default", value: 1 },
  { label: "Large", value: 1.2 },
  { label: "Extra Large", value: 1.4 },
];

function applyScale(scale: number) {
  document.documentElement.style.fontSize = `${100 * scale}%`;
}

export function FontResizer() {
  const [scale, setScale] = useState(1);
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem(STORAGE_KEY));
      if (SIZES.some((size) => size.value === saved)) {
        setScale(saved);
        applyScale(saved);
      }
    } catch {
      // The control still works if browser storage is unavailable.
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function choose(value: number) {
    setScale(value);
    applyScale(value);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      // Keep the selection for this page even without storage.
    }
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div
      ref={wrapper}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls="text-size-options"
        onClick={() => setOpen(!open)}
        className="whitespace-nowrap min-h-touch px-1 text-base font-semibold text-slate-900 underline underline-offset-4 decoration-2"
      >
        Text size
      </button>
      {open && (
        <div
          id="text-size-options"
          role="group"
          aria-label="Text size options"
          className="absolute right-0 top-full z-40 mt-1 w-72 max-w-[85vw] overflow-hidden rounded-xl border-2 border-slate-900 bg-white text-slate-900 shadow-lg"
        >
          <p className="border-b border-slate-200 px-4 py-3 text-lg font-bold">Pick a text size</p>
          <div className="py-1">
            {SIZES.map((size) => (
              <button
                key={size.value}
                type="button"
                aria-pressed={scale === size.value}
                onClick={() => choose(size.value)}
                className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-blue-50 focus-visible:bg-blue-50 ${scale === size.value ? "bg-blue-50" : ""}`}
              >
                <span className="flex items-baseline gap-3 font-semibold" style={{ fontSize: `${16 * size.value}px` }}>
                  <span aria-hidden="true" className="font-bold">Aa</span>
                  {size.label}
                </span>
                {scale === size.value && <Check size={20} aria-hidden="true" />}
              </button>
            ))}
          </div>
          <p className="border-t border-slate-200 px-4 py-3 text-sm text-slate-600">We&apos;ll remember your choice.</p>
        </div>
      )}
    </div>
  );
}
