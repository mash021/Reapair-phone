import { getServerApiBaseUrl } from "@/lib/serverApiBase";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
};

type FaqDto = {
  id: number;
  question: string;
  answer: string;
  sort_order?: number;
};

export default async function FaqPage() {
  const base = getServerApiBaseUrl();

  if (!base) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-brand-ink">FAQ</h1>
        <p className="mt-4 text-sm text-neutral-600">
          Configure <code className="rounded bg-neutral-100 px-1">NEXT_PUBLIC_API_URL</code> and in Docker{" "}
          <code className="rounded bg-neutral-100 px-1">API_INTERNAL_URL=http://nginx</code>.
        </p>
      </div>
    );
  }

  let rows: FaqDto[] = [];
  let err: string | null = null;

  try {
    const res = await fetch(`${base}/api/v1/faqs`, { cache: "no-store" });
    if (!res.ok) err = `API returned ${res.status}`;
    else {
      const raw = await res.text();
      if (!raw.trim()) rows = [];
      else {
        try {
          const json = JSON.parse(raw) as { data?: unknown };
          rows = Array.isArray(json.data) ? (json.data as FaqDto[]) : [];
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
        <h1 className="font-display text-3xl font-semibold tracking-tight text-brand-ink">FAQ</h1>
        <p className="mt-4 text-sm text-red-600">{err}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-brand-ink">FAQ</h1>
      {rows.length === 0 ? (
        <p className="mt-8 text-sm text-neutral-500">No FAQs yet.</p>
      ) : (
        <dl className="mt-8 space-y-6">
          {rows.map((f) => (
            <div key={f.id} className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
              <dt className="font-medium text-neutral-900">{f.question}</dt>
              <dd className="mt-2 whitespace-pre-wrap text-sm text-neutral-600">{f.answer}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
