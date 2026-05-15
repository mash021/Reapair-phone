import { existsSync } from "node:fs";

function runningInsideDocker(): boolean {
  try {
    return existsSync("/.dockerenv");
  } catch {
    return false;
  }
}

function pointsToLoopback(url: string): boolean {
  try {
    const { hostname } = new URL(url);
    return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
  } catch {
    return url.includes("localhost") || url.includes("127.0.0.1");
  }
}

/** Base URL for server-side fetch (RSC). */
export function getServerApiBaseUrl(): string | null {
  const explicit = process.env.API_INTERNAL_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/$/, "");
  }

  const pub = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (!pub) {
    return null;
  }

  const normalized = pub.replace(/\/$/, "");

  if (runningInsideDocker() && pointsToLoopback(normalized)) {
    return "http://nginx";
  }

  return normalized;
}
