"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { requestBusiness } from "@/lib/businessClient";
import type { ListingPrice } from "@/lib/listingPricing";

export function Confirmation() {
  const [state,setState]=useState("Loading payment status…");
  const [active,setActive]=useState(false);
  useEffect(() => {
    let running = true;
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    async function poll() {
      try {
        const data = await requestBusiness<{ quote: ListingPrice; subscription: { status: string; stripeLivemode: boolean; currentPeriodEnd: string; paidListings: number; paidServiceExtras: number; paidCategoryExtras: number } | null }>("/api/business/");
        if (!running) return;
        const subscription = data.subscription;
        const paid = Boolean(subscription && ["ACTIVE", "TRIALING"].includes(subscription.status) && new Date(subscription.currentPeriodEnd) > new Date() && subscription.paidListings >= data.quote.listings && subscription.paidServiceExtras >= data.quote.extraServices && subscription.paidCategoryExtras >= data.quote.extraCategories);
        setActive(paid);
        setState(paid ? (subscription?.stripeLivemode ? "Your subscription is active." : "Your test subscription is active. No real payment was collected.") : "Your payment status is being verified.");
        if (!paid && ++tries < 12) timer = setTimeout(poll, 2500);
        else if (!paid) setState("Confirmation is taking a little longer. Check your business dashboard for the latest status.");
      } catch (err) {
        if (running) setState(err instanceof Error ? err.message : "Unable to verify subscription.");
      }
    }
    void poll();
    return () => { running = false; clearTimeout(timer); };
  }, []);
  return <div className="design-panel space-y-4 text-center"><h1>{active?"Subscription confirmed":"Subscription status"}</h1><p role="status">{state}</p><Link href="/list-business/dashboard/" className="primary-action">Go to business dashboard</Link></div>;
}
