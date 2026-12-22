"use client";
import { useState } from "react";
import { requestBusiness } from "@/lib/businessClient";

export function InquiryForm({ businessId }: { businessId: string }) {
  const [busy,setBusy]=useState(false);const [message,setMessage]=useState("");const [error,setError]=useState("");
  async function submit(event:React.FormEvent<HTMLFormElement>){event.preventDefault();setBusy(true);setError("");const form=event.currentTarget;try{await requestBusiness("/api/inquiries/",{businessId,...Object.fromEntries(new FormData(form))});form.reset();setMessage("Your inquiry was sent to the business's dashboard.");}catch(err){setError(err instanceof Error?err.message:"Unable to send inquiry.");}finally{setBusy(false);}}
  return <form className="space-y-4 mt-4" onSubmit={submit}>
    <div><label htmlFor="inquiry-name">Your name</label><input id="inquiry-name" name="name" required maxLength={100}/></div>
    <div><label htmlFor="inquiry-email">Your email</label><input id="inquiry-email" name="email" type="email" required maxLength={254}/></div>
    <div><label htmlFor="inquiry-message">Your message</label><textarea id="inquiry-message" name="message" rows={4} required minLength={5} maxLength={3000}/></div>
    <div hidden><input name="website" tabIndex={-1} autoComplete="off"/></div>
    <p className="text-sm text-slate-600">The listed business will receive your name, email and message. Avoid including sensitive personal or medical information.</p>
    {error&&<p role="alert" className="form-note">{error}</p>}{message&&<p role="status" className="form-note">{message}</p>}
    <button className="primary-action" type="submit" disabled={busy}>{busy?"Sending…":"Send inquiry"}</button>
  </form>;
}
