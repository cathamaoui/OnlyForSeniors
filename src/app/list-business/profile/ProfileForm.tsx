"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { requestBusiness } from "@/lib/businessClient";
import { getAllCategories, CANADIAN_PROVINCES } from "@/lib/businesses";
import { listingPrice, formatMonthlyPrice, type ServiceSelection } from "@/lib/listingPricing";

type Profile = { street: string; city: string; province: string; postalCode: string; website: string; categorySlug: string; subcategorySlug: string; services: ServiceSelection[]; serviceArea: string; description: string; logoUrl: string; };
const blank: Profile = { street:"", city:"",province:"",postalCode:"",website:"",categorySlug:"",subcategorySlug:"",services:[],serviceArea:"",description:"",logoUrl:"" };

export function normalizeProfile(profile: Partial<Profile> | null | undefined): Profile {
  const next = { ...blank, ...profile };
  return {
    ...next,
    services: profile?.services ?? (next.categorySlug && next.subcategorySlug
      ? [{ categorySlug: next.categorySlug, subcategorySlug: next.subcategorySlug }] : []),
  };
}

function PlacementPicker({ profile, setProfile }: { profile: Profile; setProfile: (v: Profile) => void }) {
  const categories = getAllCategories().filter(c => !c.isNews).sort((a,b) => a.name.localeCompare(b.name));
  const [selectedCategory, setSelectedCategory] = useState(profile.services[0]?.categorySlug || profile.categorySlug || "");
  const category = categories.find(c => c.slug === selectedCategory);
  const price = listingPrice(profile.services);

  function toggle(service: ServiceSelection) {
    const exists = profile.services.some(item => item.categorySlug === service.categorySlug && item.subcategorySlug === service.subcategorySlug);
    const services = exists
      ? profile.services.filter(item => !(item.categorySlug === service.categorySlug && item.subcategorySlug === service.subcategorySlug))
      : [...profile.services, service];
    setProfile({ ...profile, services, categorySlug: services[0]?.categorySlug ?? "", subcategorySlug: services[0]?.subcategorySlug ?? "" });
  }

  return (
    <fieldset className="service-placement-picker space-y-4">
      <legend className="text-xl font-bold text-navy">Service categories and types</legend>
      <p className="text-slate-600">Choose all the services this listing offers. Select another main category to add services from it.</p>
      <div>
        <label htmlFor="placement-category">Choose a main category</label>
        <select id="placement-category" value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}>
          <option value="">Choose category</option>
          {categories.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
      </div>
      {category && (
        <fieldset className="placement-checkbox-group">
          <legend className="font-bold">{category.name} — choose service types</legend>
          {category.subcategories.map(service => {
            const selection = { categorySlug: category.slug, subcategorySlug: service.slug };
            const checked = profile.services.some(item => item.categorySlug === category.slug && item.subcategorySlug === service.slug);
            return <label key={service.slug} className="placement-checkbox"><input type="checkbox" checked={checked} onChange={() => toggle(selection)} /><span>{service.name}</span></label>;
          })}
        </fieldset>
      )}
      {profile.services.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-lg font-bold">Selected services ({profile.services.length})</h3>
          <ul className="space-y-2">
            {profile.services.map(service => {
              const main = categories.find(c => c.slug === service.categorySlug);
              const sub = main?.subcategories.find(s => s.slug === service.subcategorySlug);
              return <li key={service.categorySlug + "/" + service.subcategorySlug} className="placement-selected">
                <span><strong>{sub?.name ?? service.subcategorySlug}</strong><small>{main?.name ?? service.categorySlug}</small></span>
                <button type="button" className="page-text-link" onClick={() => toggle(service)} aria-label={`Remove ${sub?.name ?? service.subcategorySlug}`}>Remove</button>
              </li>;
            })}
          </ul>
        </div>
      )}
      <div className="placement-price" aria-live="polite">
        <h3 className="text-lg font-bold">Estimated monthly price</h3>
        <dl className="space-y-2 my-3">
          <div><dt>Listing — 2 service types and 1 main category included</dt><dd>$10.00</dd></div>
          <div><dt>Additional service types ({price.extraServices} × $1)</dt><dd>{formatMonthlyPrice(price.extraServices * 100)}</dd></div>
          <div><dt>Additional main categories ({price.extraCategories} × $2)</dt><dd>{formatMonthlyPrice(price.extraCategories * 200)}</dd></div>
          <div className="placement-total"><dt>Monthly total before applicable taxes</dt><dd>{formatMonthlyPrice(price.monthlyCents)}</dd></div>
        </dl>
        <p className="text-sm">You can submit this listing for review without making a payment.</p>
      </div>
    </fieldset>
  );
}

export function ProfileFields({ profile, setProfile }: {profile: Profile; setProfile: (v: Profile)=>void}) {
  const fields: Array<{key: Exclude<keyof Profile, "services">; label: string; type?: string; required?: boolean; maxLength?: number}> = [
    {key:"street",label:"Street address",maxLength:180},{key:"city",label:"City",required:true,maxLength:100},
    {key:"postalCode",label:"Postal code",required:true,maxLength:10},{key:"website",label:"Business website",type:"url",maxLength:1500},
    {key:"serviceArea",label:"Service area",maxLength:200},{key:"logoUrl",label:"Logo or image URL",type:"url",maxLength:1500},
  ];
  return <div className="space-y-4">
    <div className="grid sm:grid-cols-2 gap-4">
      {fields.map(field=><div key={field.key}><label htmlFor={field.key}>{field.label}</label><input id={field.key} type={field.type??"text"} required={field.required} maxLength={field.maxLength} value={profile[field.key]} onChange={e=>setProfile({...profile,[field.key]:e.target.value})}/></div>)}
      <div><label htmlFor="province">Province</label><select id="province" required value={profile.province} onChange={e=>setProfile({...profile,province:e.target.value})}><option value="">Choose a province</option>{CANADIAN_PROVINCES.map(p=><option key={p.code} value={p.code}>{p.name}</option>)}</select></div>
    </div>
    <PlacementPicker profile={profile} setProfile={setProfile} />
    <div><label htmlFor="description">About your services</label><textarea id="description" rows={5} minLength={20} maxLength={4000} required value={profile.description} onChange={e=>setProfile({...profile,description:e.target.value})}/></div>
  </div>;
}

export function ProfileForm() {
  const router=useRouter(); const [profile,setProfile]=useState<Profile>(blank);
  const [busy,setBusy]=useState(false); const [loading,setLoading]=useState(true); const [error,setError]=useState("");
  useEffect(()=>{requestBusiness<{profile:Profile|null}>("/api/business/").then(data=>{if(data.profile)setProfile(normalizeProfile(data.profile));}).catch(err=>setError(err.message)).finally(()=>setLoading(false));},[]);
  async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();if(!profile.services.length){setError("Choose at least one service type.");return;}setBusy(true);setError("");try{await requestBusiness("/api/business/",{action:"profile",profile});router.push("/list-business/dashboard/new-listing/");}catch(err){setError(err instanceof Error?err.message:"Unable to save profile.");}finally{setBusy(false);}}
  if(loading)return <p role="status">Loading your profile…</p>;
  return <form className="design-panel space-y-5" onSubmit={submit}>{error&&<div role="alert" className="form-note">{error} <Link href="/list-business/login/" className="page-text-link">Sign in</Link></div>}<ProfileFields profile={profile} setProfile={setProfile}/><button className="primary-action w-full" disabled={busy}>{busy?"Saving…":"Save profile and continue"}</button></form>;
}

export type { Profile };
export { blank as blankProfile };
