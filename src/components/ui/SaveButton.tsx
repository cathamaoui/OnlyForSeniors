"use client";

import { Heart } from "lucide-react";
import { useState } from "react";

export function SaveButton() {
  const [saved, setSaved] = useState(false);
  return (
    <button type="button" aria-label={saved ? "Remove from saved" : "Save business"}
      aria-pressed={saved} onClick={(event) => { event.preventDefault(); event.stopPropagation(); setSaved((previous) => !previous); }}
      className="listing-save">
      <Heart size={20} aria-hidden="true" className={saved ? "fill-rose-600 stroke-rose-600" : ""} />
    </button>
  );
}
