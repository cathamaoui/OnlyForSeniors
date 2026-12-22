"use client";

export async function requestBusiness<T = Record<string, unknown>>(url: string, body?: object): Promise<T> {
  const response = await fetch(url, {
    ...(body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {}),
    credentials: "same-origin",
    cache: "no-store",
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Unable to complete the request. Please try again.");
  return data as T;
}
