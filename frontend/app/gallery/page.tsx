import type { Metadata } from "next";
import Image from "next/image";
import { getServerApiBaseUrl } from "@/lib/serverApiBase";

export const metadata: Metadata = {
  title: "Gallery",
};

type GalleryItemDto = {
  id: number;
  title: string;
  description: string | null;
  image_url: string;
  category: string;
};

function isSafeImageUrl(url: string): boolean {
  const t = url?.trim();
  if (!t) return false;
  try {
    const u = new URL(t);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

export default async function GalleryPage() {
  const base = getServerApiBaseUrl();

  if (!base) {
    return (
      <div className="mx-auto max-w-3xl p-8">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-brand-ink">Gallery</h1>
        <p className="mt-4 text-sm text-neutral-600">
          Set <code className="rounded bg-neutral-100 px-1">NEXT_PUBLIC_API_URL</code> (and in Docker,{" "}
          <code className="rounded bg-neutral-100 px-1">API_INTERNAL_URL=http://nginx</code> for server fetch).
        </p>
      </div>
    );
  }

  let items: GalleryItemDto[] = [];
  let loadError: string | null = null;

  try {
    const res = await fetch(`${base}/api/v1/gallery`, { cache: "no-store" });
    if (!res.ok) {
      loadError = `API returned ${res.status}`;
    } else {
      const raw = await res.text();
      if (!raw.trim()) {
        items = [];
      } else {
        let json: unknown;
        try {
          json = JSON.parse(raw) as unknown;
        } catch {
          loadError = "API returned invalid JSON";
          json = null;
        }
        if (!loadError && json && typeof json === "object" && "data" in json) {
          items = Array.isArray((json as { data: unknown }).data)
            ? ((json as { data: GalleryItemDto[] }).data as GalleryItemDto[])
            : [];
        } else if (!loadError) {
          loadError = "Unexpected API response shape";
        }
      }
    }
  } catch (e) {
    loadError = e instanceof Error ? e.message : "Request failed";
  }

  if (loadError) {
    return (
      <div className="mx-auto max-w-3xl p-8">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-brand-ink">Gallery</h1>
        <p className="mt-4 text-sm text-red-600">{loadError}</p>
        <p className="mt-2 text-xs text-neutral-500">
          In Docker, server-side fetch should reach Laravel via the Compose network (e.g.{" "}
          <code className="text-neutral-800">API_INTERNAL_URL=http://nginx</code>). If you see 502, wait until{" "}
          <code className="text-neutral-800">backend-php</code> is healthy, then refresh.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl p-8">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-brand-ink">Gallery</h1>
      <p className="mt-2 max-w-2xl text-sm text-neutral-600">
        Recent phone repairs across popular models — screens, batteries, charging ports, cameras, and
        water-damage work.
      </p>

      {items.length === 0 ? (
        <p className="mt-8 text-sm text-neutral-500">No gallery items yet.</p>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {items.map((item) => (
            <li
              key={item.id}
              className="overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm"
            >
              <div className="relative aspect-[3/2] w-full bg-neutral-100">
                {isSafeImageUrl(item.image_url) ? (
                  <Image
                    src={item.image_url.trim()}
                    alt={item.title || "Gallery item"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 50vw"
                    unoptimized
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-neutral-400">
                    Invalid image URL
                  </div>
                )}
              </div>
              <div className="p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-brand">
                  {item.category}
                </p>
                <p className="mt-1 font-medium text-brand-ink">{item.title}</p>
                {item.description ? (
                  <p className="mt-1 text-sm leading-relaxed text-neutral-600">{item.description}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
