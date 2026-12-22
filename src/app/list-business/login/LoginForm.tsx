"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import { requestBusiness } from "@/lib/businessClient";

export function LoginForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const form = event.currentTarget;
    try {
      await requestBusiness("/api/auth/", { action: "login", ...Object.fromEntries(new FormData(form)) });
      form.reset();
      router.replace("/list-business/dashboard/");
      router.refresh();
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to sign in."); }
    finally { setBusy(false); }
  }
  return (
    <form className="design-panel space-y-5" onSubmit={submit}>
      {error && <p className="form-note" role="alert">{error}</p>}
      <div><label htmlFor="login-email">Email address</label><input id="login-email" name="email" type="email" required autoComplete="email" /></div>
      <div><label htmlFor="login-password">Password</label><div className="relative"><input id="login-password" name="password" type={showPassword ? "text" : "password"} required autoComplete="current-password" /><button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 p-2" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button></div></div>
      <button type="submit" className="primary-action w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"} <ArrowRight size={19} aria-hidden="true" /></button>
      <p><Link href="/list-business/reset/" className="page-text-link">Forgot your password?</Link></p>
      <p className="text-base">Need an account? <Link href="/list-business/" className="page-text-link">Register</Link></p>
    </form>
  );
}
