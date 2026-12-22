"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail, Eye, EyeOff } from "lucide-react";
import { requestBusiness } from "@/lib/businessClient";

export function SignupForm() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError("");
    const form = event.currentTarget;
    try {
      const values = Object.fromEntries(new FormData(form));
      const result = await requestBusiness<{ message: string }>("/api/auth/", { action: "register", ...values });
      form.reset();
      setMessage(result.message);
    } catch (err) { setError(err instanceof Error ? err.message : "Registration failed."); }
    finally { setBusy(false); }
  }

  if (message) return (
    <div className="design-panel text-center space-y-4">
      <Mail size={36} className="text-brand mx-auto" aria-hidden="true" />
      <h2 className="text-2xl font-bold">Check your email</h2><p role="status">{message}</p>
      <Link href="/list-business/login/" className="primary-action">Continue to sign in <ArrowRight size={18} aria-hidden="true" /></Link>
    </div>
  );
  return (
    <form className="design-panel space-y-5" onSubmit={submit}>
      {error && <p className="form-note" role="alert">{error}</p>}
      <div><label htmlFor="businessName">Business name</label><input id="businessName" name="businessName" required maxLength={150} autoComplete="organization" /></div>
      <div><label htmlFor="contactName">Your name</label><input id="contactName" name="contactName" required maxLength={100} autoComplete="name" /></div>
      <div><label htmlFor="email">Email address</label><input id="email" name="email" type="email" required maxLength={254} autoComplete="email" /></div>
      <div><label htmlFor="phone">Business phone</label><input id="phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" /></div>
      <div>
        <label htmlFor="password">Password</label>
        <div className="relative"><input id="password" name="password" type={showPassword ? "text" : "password"} className="pr-12" minLength={12} maxLength={128} autoComplete="new-password" required aria-describedby="password-help" />
          <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 p-2" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button>
        </div>
        <p id="password-help" className="text-sm text-slate-600 mt-2">Use at least 12 characters and a unique password.</p>
      </div>
      <button type="submit" className="primary-action w-full" disabled={busy}>{busy ? "Creating account…" : "Create account"} <ArrowRight size={19} aria-hidden="true" /></button>
      <p className="text-sm text-slate-600">You will receive an email confirmation before you can access your business account.</p>
    </form>
  );
}
