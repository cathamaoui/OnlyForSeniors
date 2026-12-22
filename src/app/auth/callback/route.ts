import { NextResponse } from "next/server";
import { supabaseAuth } from "@/lib/server/auth";
import { appOrigin } from "@/lib/server/http";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const destination = new URL("/list-business/login/", appOrigin(request));
  try {
    if (code) {
      const auth = await supabaseAuth();
      const { error } = await auth.auth.exchangeCodeForSession(code);
      if (!error) {
        const next = url.searchParams.get("flow") === "recovery" ? "/list-business/reset/?mode=new" : "/list-business/profile/";
        return NextResponse.redirect(new URL(next, destination.origin));
      }
    }
  } catch {
    // The sign-in page remains a safe recovery path.
  }
  destination.searchParams.set("confirm", "retry");
  return NextResponse.redirect(destination);
}
