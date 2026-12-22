"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { requestBusiness } from "@/lib/businessClient";
import { formatMonthlyPrice, type ListingPrice } from "@/lib/listingPricing";

export function CheckoutForm() {
  const [agreed,setAgreed]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [quote,setQuote]=useState<ListingPrice|null>(null);
  const [hasSubscription,setHasSubscription]=useState(false);
  useEffect(()=>{
    requestBusiness<{quote:ListingPrice;subscription:{status:string}|null}>("/api/business/")
      .then(data=>{setQuote(data.quote);setHasSubscription(Boolean(data.subscription && !["CANCELED","INCOMPLETE_EXPIRED"].includes(data.subscription.status)));})
      .catch(err=>setError(err.message));
  },[]);
  async function checkout(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(!quote?.listings)return;
    setBusy(true);setError("");
    try{
      const data=await requestBusiness<{url:string}>("/api/billing/checkout/",{agreedToTerms:agreed,expectedMonthlyCents:quote.monthlyCents});
      window.location.assign(data.url);
    }catch(err){setError(err instanceof Error?err.message:"Checkout is unavailable.");setBusy(false);}
  }
  return <form className="design-panel space-y-5 max-w-xl mx-auto" onSubmit={checkout}>
    <p className="interior-eyebrow">Monthly business listing subscription</p>
    {quote ? <>
      {quote.listings ? <>
        <div className="placement-price">
          <h2 className="text-xl font-bold">Monthly total</h2>
          <dl className="space-y-2 mt-4">
            <div><dt>Base listings ({quote.listings} × $10)</dt><dd>{formatMonthlyPrice(quote.listings*1000)}</dd></div>
            <div><dt>Additional service types ({quote.extraServices} × $1)</dt><dd>{formatMonthlyPrice(quote.extraServices*100)}</dd></div>
            <div><dt>Additional main categories ({quote.extraCategories} × $2)</dt><dd>{formatMonthlyPrice(quote.extraCategories*200)}</dd></div>
            <div className="placement-total"><dt>Total before taxes</dt><dd>{formatMonthlyPrice(quote.monthlyCents)}/mo</dd></div>
          </dl>
        </div>
        <p>Applicable taxes and the final total will appear on Stripe's secure payment page.</p>
        {hasSubscription && <p className="form-note">Updating your subscription may create a prorated charge or credit for the rest of this billing month.</p>}
        <label className="flex gap-3 items-start"><input type="checkbox" required checked={agreed} onChange={e=>setAgreed(e.target.checked)}/> <span>I agree to the <Link href="/terms/" className="page-text-link">Terms of Service</Link> and the {formatMonthlyPrice(quote.monthlyCents)} monthly subscription plus applicable taxes{hasSubscription?", including any prorated adjustment to my current bill":""}.</span></label>
        <button disabled={busy||!agreed} className="primary-action w-full disabled:opacity-50">{busy?"Opening secure billing…":hasSubscription?"Confirm subscription update":"Continue to secure checkout"}</button>
      </> : <div className="form-note">Submit a listing for review before choosing a subscription. <Link href="/list-business/dashboard/new-listing/" className="page-text-link">Create a listing</Link></div>}
    </> : <p role="status">Loading your listing price…</p>}
    {error&&<p role="alert" className="form-note">{error}</p>}
    <Link href="/list-business/dashboard/" className="page-text-link">Return to dashboard</Link>
  </form>;
}
