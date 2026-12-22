"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { requestBusiness } from "@/lib/businessClient";
import { formatMonthlyPrice, type ListingPrice } from "@/lib/listingPricing";

type DashboardData = {
  account: { name: string; email: string; businessName: string | null; role: string };
  profile: object | null;
  subscription: { status: string; currentPeriodEnd: string; cancelAtPeriodEnd: boolean; paidListings: number; paidServiceExtras: number; paidCategoryExtras: number } | null;
  listings: { id: string; name: string; reviewStatus: string; reviewNote?: string; isPublished: boolean; category: {name:string}; price: ListingPrice; servicePlacements: {categorySlug:string;subcategorySlug:string}[] }[];
  quote: ListingPrice;
  inquiries: { id: string; name: string; email: string; message: string; status: string; createdAt: string; business: {name:string} }[];
};

export function Dashboard() {
  const router=useRouter();
  const [data,setData]=useState<DashboardData|null>(null);
  const [error,setError]=useState("");
  const [busy,setBusy]=useState(false);
  async function refresh(){try{setData(await requestBusiness<DashboardData>("/api/business/"));setError("");}catch(err){setError(err instanceof Error?err.message:"Unable to load your account.");}}
  useEffect(()=>{void refresh();},[]);
  async function update(action:string,id?:string){setBusy(true);try{await requestBusiness("/api/business/",{action,id});await refresh();}catch(err){setError(err instanceof Error?err.message:"Unable to update account.");}finally{setBusy(false);}}
  async function signOut(){setBusy(true);try{await requestBusiness("/api/auth/",{action:"logout"});router.replace("/list-business/login/");router.refresh();}catch(err){setError(err instanceof Error?err.message:"Unable to sign out.");setBusy(false);}}
  async function billing(){setBusy(true);try{const result=await requestBusiness<{url:string}>("/api/billing/checkout/",{action:"portal"});window.location.assign(result.url);}catch(err){setError(err instanceof Error?err.message:"Billing unavailable.");setBusy(false);}}
  if(!data)return <div className="design-panel"><p role={error?"alert":"status"}>{error||"Loading your business account…"}</p>{error&&<Link href="/list-business/login/" className="secondary-action mt-4">Sign in</Link>}</div>;
  const active=["ACTIVE","TRIALING"].includes(data.subscription?.status??"") && new Date(data.subscription!.currentPeriodEnd)>new Date();
  const covered=active && data.subscription!.paidListings>=data.quote.listings && data.subscription!.paidServiceExtras>=data.quote.extraServices && data.subscription!.paidCategoryExtras>=data.quote.extraCategories;
  return <div className="space-y-6">
    <section className="design-panel flex flex-wrap items-center justify-between gap-4"><div><p className="interior-eyebrow">Business dashboard</p><h1>{data.account.businessName||data.account.name}</h1><p>Signed in as {data.account.email}</p></div><div className="flex flex-wrap gap-2"><Link href="/list-business/dashboard/new-listing/" className="primary-action">New listing</Link><button disabled={busy} onClick={signOut} className="secondary-action">Sign out</button></div></section>
    {error&&<p role="alert" className="form-note">{error}</p>}
    <div className="grid md:grid-cols-2 gap-5">
      <section className="design-panel"><h2>Business profile</h2><p className="mt-3">{data.profile?"Your business profile is saved.":"Complete your profile to make a listing easier to create."}</p><Link href="/list-business/profile/" className="secondary-action mt-4">Edit profile</Link></section>
      <section className="design-panel"><h2>Subscription</h2><p className="mt-3">{active?"Active":data.subscription?`Status: ${data.subscription.status.toLowerCase().replaceAll("_"," ")}`:"No subscription yet."}</p><p className="mt-2 font-semibold">{formatMonthlyPrice(data.quote.monthlyCents)}/month before taxes for {data.quote.listings} submitted or approved listing{data.quote.listings===1?"":"s"}.</p>{data.subscription&&!covered&&<p className="mt-2 text-sm text-slate-600">Update coverage to publish the selected placements.</p>}<Link href="/list-business/checkout/" className="primary-action mt-4">{data.subscription?"Review subscription":"Review pricing"}</Link>{data.subscription&&<button onClick={billing} disabled={busy} className="secondary-action mt-3">Manage billing</button>}</section>
    </div>
    <section className="design-panel"><h2>My listings</h2><p className="text-slate-600 mt-2">Listings are reviewed before they appear publicly. An active subscription is required for publication.</p>{data.listings.length===0?<p className="mt-4">No listings yet. Create your first listing.</p>:<ul className="divide-y divide-slate-200 mt-3">{data.listings.map(item=><li key={item.id} className="py-4 flex flex-wrap justify-between gap-4"><div><h3 className="font-bold">{item.name}</h3><p>{item.category.name} · {item.price.serviceTypes} service type{item.price.serviceTypes===1?"":"s"} · {item.price.mainCategories} main categor{item.price.mainCategories===1?"y":"ies"} · {formatMonthlyPrice(item.price.monthlyCents)}/mo · {item.reviewStatus.toLowerCase()} {item.isPublished&&covered?"· Published":""}</p>{item.reviewNote&&<p>{item.reviewNote}</p>}</div><div className="flex flex-wrap gap-2"><Link className="secondary-action" href={`/list-business/dashboard/new-listing/?id=${encodeURIComponent(item.id)}`}>Edit</Link>{item.reviewStatus!=="DRAFT"&&<button disabled={busy} className="secondary-action" onClick={()=>update("withdraw",item.id)}>Withdraw</button>}</div></li>)}</ul>}<Link className="primary-action mt-4" href="/list-business/dashboard/new-listing/">Create a listing</Link></section>
    <section className="design-panel"><h2>Customer inquiries</h2>{data.inquiries.length===0?<p className="mt-4">No inquiries yet.</p>:<ul className="divide-y divide-slate-200 mt-3">{data.inquiries.map(inquiry=><li key={inquiry.id} className="py-4"><p className="font-semibold">{inquiry.name} · {inquiry.business.name}</p><p className="text-sm text-slate-600">{new Date(inquiry.createdAt).toLocaleDateString()} · {inquiry.status}</p><p className="my-3 whitespace-pre-wrap break-words">{inquiry.message}</p><div className="flex flex-wrap gap-2"><a className="secondary-action" href={`mailto:${inquiry.email}`}>Reply by email</a>{inquiry.status==="NEW"&&<button className="secondary-action" disabled={busy} onClick={()=>update("read-inquiry",inquiry.id)}>Mark read</button>}</div></li>)}</ul>}</section>
    {data.account.role==="ADMIN"&&<Link className="secondary-action" href="/admin/">Administrator review</Link>}
  </div>;
}
