import { NextResponse } from "next/server";
import { z } from "zod";
import { authConfigured, supabaseAuth } from "@/lib/server/auth";
import { apiError, appOrigin, jsonBody, sameOrigin, unavailable } from "@/lib/server/http";
import { registerSchema } from "@/lib/server/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return apiError("Invalid request origin.", 403);
  if (!authConfigured()) return apiError("Account registration is being configured.", 503);
  try {
    const body = await jsonBody(request);
    const client = await supabaseAuth();
    if (body.action === "register") {
      const parsed = registerSchema.safeParse(body);
      if (!parsed.success) return apiError(parsed.error.issues[0].message);
      const { email, password, contactName, businessName, phone } = parsed.data;
      const { error } = await client.auth.signUp({
        email: email.toLowerCase(), password,
        options: { data: { contactName, businessName, phone }, emailRedirectTo: appOrigin(request) + "/auth/callback/" },
      });
      if (error) return apiError("Registration could not be started. Please check your details and try again.", 400);
      return NextResponse.json({ message: "Check your email for a confirmation link, then sign in to complete your profile." });
    }
    if (body.action === "login") {
      const parsed = z.object({ email: z.string().email().max(254), password: z.string().min(1).max(128) }).safeParse(body);
      if (!parsed.success) return apiError("Enter your email and password.");
      const { error, data } = await client.auth.signInWithPassword({ email: parsed.data.email.toLowerCase(), password: parsed.data.password });
      if (error || !data.user?.email_confirmed_at) return apiError("Could not sign in. Check your details and confirm your email.", 401);
      return NextResponse.json({ ok: true });
    }
    if (body.action === "logout") {
      const { error } = await client.auth.signOut({ scope: "local" });
      if (error) return apiError("Could not sign out. Please try again.", 503);
      return NextResponse.json({ ok: true });
    }
    if (body.action === "reset-request") {
      const parsed = z.string().trim().email().max(254).safeParse(body.email);
      if (!parsed.success) return apiError("Enter a valid email address.");
      await client.auth.resetPasswordForEmail(parsed.data.toLowerCase(), {
        redirectTo: appOrigin(request) + "/auth/callback/?flow=recovery",
      });
      return NextResponse.json({ message: "If an account exists, a password reset link will be sent to that address." });
    }
    if (body.action === "reset-password") {
      const parsed = z.string().min(12).max(128).safeParse(body.password);
      if (!parsed.success) return apiError("Use at least 12 characters.");
      const { data } = await client.auth.getUser();
      if (!data.user) return apiError("Open the reset link from your email first.", 401);
      const { error } = await client.auth.updateUser({ password: parsed.data });
      if (error) return apiError("Password could not be changed. Please request another reset link.", 400);
      await client.auth.signOut({ scope: "global" });
      return NextResponse.json({ ok: true });
    }
    return apiError("Unknown request.");
  } catch (error) {
    return unavailable(error);
  }
}
