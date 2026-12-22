import "server-only";
import { NextResponse } from "next/server";

export function apiError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const site = request.headers.get("sec-fetch-site");
  if (site === "cross-site") return false;
  if (!origin) return site === "same-origin";
  try {
    const source = new URL(origin);
    const target = new URL(request.url);
    if (source.origin === target.origin) return true;
    // Next.js can normalize the internal request URL to localhost while the
    // development browser uses 127.0.0.1. Match the incoming Host as well.
    const host = request.headers.get("host");
    if (source.host === host && source.protocol === target.protocol) return true;
    if (process.env.NODE_ENV !== "production") {
      const loopback = new Set(["localhost", "127.0.0.1", "[::1]"]);
      return loopback.has(source.hostname) && loopback.has(target.hostname) &&
        source.protocol === target.protocol && source.port === target.port;
    }
    // Browser fetch metadata distinguishes same-origin requests forwarded
    // through Vercel's HTTPS proxy from external requests.
    return site === "same-origin" && source.protocol === "https:" && source.host === host;
  } catch {
    return false;
  }
}

export function appOrigin(request: Request) {
  const configured = process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL;
  return configured ? new URL(configured).origin : new URL(request.url).origin;
}

export async function jsonBody(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) throw new Error("INVALID_JSON");
  const length = Number(request.headers.get("content-length") || "0");
  if (length > 100000) throw new Error("PAYLOAD_TOO_LARGE");
  const body = await request.text();
  if (body.length > 100000) throw new Error("PAYLOAD_TOO_LARGE");
  return JSON.parse(body);
}

export function unavailable(error: unknown) {
  // Do not put database URLs, auth tokens or personal information into HTTP errors.
  const message = error instanceof Error ? error.message : "";
  if (message === "ACCOUNT_REQUIRES_REVIEW") return apiError("This account needs an administrator to review it. Contact support.", 409);
  if (message === "INVALID_JSON" || message === "PAYLOAD_TOO_LARGE" || error instanceof SyntaxError) return apiError("Invalid request.", 400);
  return apiError("The business service is temporarily unavailable. Please try again later.", 503);
}
