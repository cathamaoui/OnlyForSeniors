"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { requestBusiness } from "@/lib/businessClient";

export default function ResetPasswordPage(){
  const [newPassword,setNewPassword]=useState(false);const [status,setStatus]=useState("");const [error,setError]=useState("");const [busy,setBusy]=useState(false);
  useEffect(()=>setNewPassword(new URLSearchParams(window.location.search).get("mode")==="new"),[]);
  async function submit(event:React.FormEvent<HTMLFormElement>){event.preventDefault();setBusy(true);setError("");const form=event.currentTarget;const values=Object.fromEntries(new FormData(form));try{const result=await requestBusiness<{message?:string}>("/api/auth/",{action:newPassword?"reset-password":"reset-request",...values});form.reset();setStatus(newPassword?"Your password has been updated. Sign in again.":result.message||"Check your email.");}catch(err){setError(err instanceof Error?err.message:"Could not complete the request.");}finally{setBusy(false);}}
  return <div className="page-shell interior-body"><div className="max-w-lg mx-auto space-y-5"><h1>{newPassword?"Choose a new password":"Reset your password"}</h1><form onSubmit={submit} className="design-panel space-y-5">{status&&<p role="status" className="form-note">{status}</p>}{error&&<p role="alert" className="form-note">{error}</p>}{newPassword?<div><label htmlFor="password">New password</label><input id="password" name="password" type="password" minLength={12} maxLength={128} autoComplete="new-password" required/></div>:<div><label htmlFor="email">Account email</label><input id="email" name="email" type="email" autoComplete="email" required/></div>}<button disabled={busy} className="primary-action w-full">{busy?"Please wait…":newPassword?"Update password":"Send reset link"}</button></form><Link href="/list-business/login/" className="page-text-link">Back to sign in</Link></div></div>;
}
