import { getServerApiBaseUrl } from "@/lib/serverApiBase";
import { ServicesTable } from "@/components/ServicesTable";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
};

type ServiceDto = {
  id: number;
  title: string;
  description: string | null;
  price_estimate: string | null;
  category: string;
  is_active: boolean;
};

export default async function ServicesPage() {
  const base = getServerApiBaseUrl();

  if (!base) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-brand-ink">Services</h1>
        <p className="mt-4 text-sm text-neutral-600">
          Configure <code className="rounded bg-neutral-100 px-1">NEXT_PUBLIC_API_URL</code> and in Docker{" "}
          <code className="rounded bg-neutral-100 px-1">API_INTERNAL_URL=http://nginx</code>.
        </p>
      </div>
    );
  }

  let rows: ServiceDto[] = [];
  let err: string | null = null;

  try {
    const res = await fetch(`${base}/api/v1/services`, { cache: "no-store" });
    if (!res.ok) err = `API returned ${res.status}`;
    else {
      const raw = await res.text();
      if (!raw.trim()) rows = [];
      else {
        try {
          const json = JSON.parse(raw) as { data?: unknown };
          rows = Array.isArray(json.data) ? (json.data as ServiceDto[]) : [];
        } catch {
          err = "Invalid JSON from API";
        }
      }
    }
  } catch (e) {
    err = e instanceof Error ? e.message : "Request failed";
  }

  if (err) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-brand-ink">Services</h1>
        <p className="mt-4 text-sm text-red-600">{err}</p>
        <p className="mt-2 text-xs text-neutral-500">
          Open the app on <strong className="font-medium">port 3000</strong>. API is on port 8080. In Docker, ensure{" "}
          <code className="text-neutral-800">backend-php</code> is healthy.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-brand-ink">Services</h1>
      <p className="mt-2 text-sm text-neutral-600">Loaded from the API.</p>
      {rows.length === 0 ? (
        <p className="mt-8 text-sm text-neutral-500">No services returned.</p>
      ) : (
        <ServicesTable rows={rows} />
      )}
    </div>
  );
}
