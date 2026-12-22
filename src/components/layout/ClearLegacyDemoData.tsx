"use client";
import { useEffect } from "react";

export function ClearLegacyDemoData() {
  useEffect(() => {
    // Prior versions stored demonstration passwords and card numbers here.
    try { window.localStorage.removeItem("ofs-signup"); } catch { /* Storage may be unavailable. */ }
  }, []);
  return null;
}
