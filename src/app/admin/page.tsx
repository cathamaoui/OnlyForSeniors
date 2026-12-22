"use client";

import { useEffect, useState } from "react";
import { requestBusiness } from "@/lib/businessClient";

type Pending = {id:string;name:string;description:string;email:string;phone:string;city:string;province:string;website:string;category:{name:string};services:{subcategory:{name:string;category:{name:string}}}[];owner:{email:string;subscription:{status:string}|null}};
export default function AdminPage(){
 const [listings,setListings]=useState<Pending[]>([]);const [error,setError]=useState("");const [loading,setLoading]=useState(true);const [busy,setBusy]=useState(false);
 const [notes,setNotes]=useState<Record<string,string>>({});
 async function reload(){try{const data=await requestBusiness<{listings:Pending[]}>("/api/admin/listings/");setListings(data.listings);setError("");}catch(err){setError(err instanceof Error?err.message:"Unable to load reviews.");}finally{setLoading(false);}}
 useEffect(()=>{void reload()},[]);
 async function review(id:string,decision:"APPROVED"|"REJECTED"){setBusy(true);try{await requestBusiness("/api/admin/listings/",{id,decision,note:notes[id]||""});await reload();}catch(err){setError(err instanceof Error?err.message:"Unable to review listing.");}finally{setBusy(false);}}
 return <div className="page-shell interior-body"><h1>Listing review</h1>{loading&&<p role="status">Loading pending reviews…</p>}{error&&<p role="alert" className="form-note mt-4">{error}</p>}{!loading&&!error&&listings.length===0&&<p className="mt-4">No pending listings.</p>}<div className="space-y-4 mt-4">{listings.map(item=><article className="design-panel" key={item.id}><h2>{item.name}</h2><p>{item.category.name} · {item.city}, {item.province}</p><ul className="list-disc pl-5 my-3">{item.services.map((service,index)=><li key={index}>{service.subcategory.name} ({service.subcategory.category.name})</li>)}</ul><p className="my-3 whitespace-pre-wrap">{item.description}</p><p>{item.email} · {item.phone}</p><p>Owner: {item.owner.email} · Subscription: {item.owner.subscription?.status??"None"}</p><label htmlFor={`note-${item.id}`} className="mt-4">Review note</label><textarea id={`note-${item.id}`} maxLength={1000} value={notes[item.id]||""} onChange={e=>setNotes({...notes,[item.id]:e.target.value})}/><div className="flex flex-wrap gap-3 mt-3"><button disabled={busy} className="primary-action" onClick={()=>review(item.id,"APPROVED")}>Approve</button><button disabled={busy} className="secondary-action" onClick={()=>review(item.id,"REJECTED")}>Reject</button></div></article>)}</div></div>;
}
