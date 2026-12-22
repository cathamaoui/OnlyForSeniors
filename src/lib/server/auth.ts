import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { prisma } from "@/lib/db";

export function authConfigured() {
  return Boolean(
    (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_POSTGRES_SUPABASE_URL) &&
    (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_POSTGRES_SUPABASE_ANON_KEY)
  );
}

export async function supabaseAuth() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_POSTGRES_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_POSTGRES_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("AUTH_NOT_CONFIGURED");
  const jar = await cookies();
  return createServerClient(url, key, {
    cookieOptions: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    },
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (items) => {
        for (const { name, value, options } of items) {
          jar.set(name, value, { ...options, httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" });
        }
      },
    },
  });
}

export async function authenticatedAccount() {
  if (!authConfigured()) return null;
  const auth = await supabaseAuth();
  const { data, error } = await auth.auth.getUser();
  const identity = data.user;
  if (error || !identity || !identity.email || !identity.email_confirmed_at) return null;
  const email = identity.email.toLowerCase();
  const existing = await prisma.user.findUnique({ where: { authId: identity.id } });
  if (existing) return existing;
  // A legacy local account is never silently connected to an external identity.
  const collision = await prisma.user.findUnique({ where: { email } });
  if (collision) throw new Error("ACCOUNT_REQUIRES_REVIEW");
  const info = identity.user_metadata ?? {};
  return prisma.user.upsert({
    where: { authId: identity.id },
    create: {
      authId: identity.id, email, name: String(info.contactName || email).slice(0, 100),
      businessName: String(info.businessName || "").slice(0, 150),
      phone: String(info.phone || "").slice(0, 30),
      role: "BUSINESS",
    },
    update: {},
  });
}
