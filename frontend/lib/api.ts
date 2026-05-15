/**
 * Browser calls use same-origin `/api/...` (see next.config.ts rewrites → Laravel).
 * Server-side callers should use an absolute base (e.g. getServerApiBaseUrl()).
 */
export function getBrowserApiBase(): string {
  return "";
}

export class ApiError extends Error {
  status: number;
  body: unknown;

  constructor(message: string, status: number, body: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

function buildHeaders(init: HeadersInit | undefined, includeJson: boolean): Headers {
  const h = new Headers(init);
  h.set("Accept", "application/json");
  if (includeJson) h.set("Content-Type", "application/json");
  return h;
}

async function parseJsonSafe(res: Response): Promise<unknown> {
  const t = await res.text();
  if (!t) return null;
  try {
    return JSON.parse(t) as unknown;
  } catch {
    return t;
  }
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const base = getBrowserApiBase();
  const url = `${base}${path.startsWith("/") ? path : `/${path}`}`;
  const { body, headers, ...rest } = init;
  const includeJson = body !== undefined;

  const h = buildHeaders(headers, includeJson);
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("admin_token");
    if (token) h.set("Authorization", `Bearer ${token}`);
  }

  let res: Response;
  try {
    res = await fetch(url, {
      ...rest,
      body,
      headers: h,
      cache: "no-store",
    });
  } catch {
    throw new ApiError(
      "Cannot reach the API. Start Docker Desktop, then run: cd ~/phone-repair-booking-platform && docker compose up -d",
      0,
      null,
    );
  }

  const payload = await parseJsonSafe(res);

  if (!res.ok) {
    let msg = "Request failed";
    if (res.status === 404) {
      msg =
        "API route not found. Restart npm run dev (after next.config change) and start Docker on port 8080.";
    } else if (res.status === 502 || res.status === 503 || res.status === 504) {
      msg =
        "Backend is not running. Open Docker Desktop, then: docker compose up -d (in phone-repair-booking-platform).";
    }
    if (typeof payload === "object" && payload !== null) {
      const p = payload as { message?: unknown; errors?: Record<string, string[] | string> };
      if (p.errors && typeof p.errors === "object") {
        const first = Object.values(p.errors)
          .flat()
          .find((x) => typeof x === "string" && x.length > 0);
        if (first) {
          msg = first;
        }
      }
      if (msg === "Request failed" && "message" in p && p.message !== undefined) {
        msg = String(p.message);
      }
    }
    throw new ApiError(msg, res.status, payload);
  }

  return payload as T;
}
