"use client";

import { useState } from "react";
import { ApiError, apiRequest } from "@/lib/api";
import type { ServiceTableRow } from "@/components/ServicesTable";

type BookingResponse = {
  message: string;
  booking: {
    id: number;
    customer_name: string;
    email: string;
    status: string;
    created_at: string | null;
  };
};

type Props = {
  services: ServiceTableRow[];
};

const timeSlots = [
  { value: "", label: "No preference" },
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "evening", label: "Evening" },
];

export function BookingForm({ services }: Props) {
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setFieldErrors({});
    const form = e.currentTarget;
    const fd = new FormData(form);

    const serviceRaw = fd.get("service_id");
    const serviceId =
      typeof serviceRaw === "string" && serviceRaw.trim() !== "" ? Number(serviceRaw) : null;

    const payload = {
      customer_name: String(fd.get("customer_name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim() || null,
      device_model: String(fd.get("device_model") ?? "").trim() || null,
      device_brand: String(fd.get("device_brand") ?? "").trim() || null,
      issue_description: String(fd.get("issue_description") ?? "").trim(),
      preferred_date: String(fd.get("preferred_date") ?? "").trim() || null,
      preferred_time_slot: String(fd.get("preferred_time_slot") ?? "").trim() || null,
      service_id: Number.isFinite(serviceId as number) ? serviceId : null,
    };

    setPending(true);
    try {
      const json = await apiRequest<BookingResponse>("/api/v1/bookings", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setSuccess(json.message);
      form.reset();
    } catch (err) {
      if (err instanceof ApiError) {
        const body = err.body as { errors?: Record<string, string[] | string> } | null;
        if (body?.errors && typeof body.errors === "object") {
          const next: Record<string, string> = {};
          for (const [key, val] of Object.entries(body.errors)) {
            next[key] = Array.isArray(val) ? val[0] ?? "" : String(val);
          }
          setFieldErrors(next);
        }
        setError(err.message);
      } else {
        setError("Something went wrong.");
      }
    } finally {
      setPending(false);
    }
  }

  const fe = (name: string) => fieldErrors[name];

  return (
    <section className="mt-12 border-t border-brand-deep/10 pt-12">
      <h2 className="font-display text-xl font-semibold tracking-tight text-brand-ink">Request a repair</h2>
      <p className="mt-1 text-sm text-brand-deep/85">
        Submit this form — your request is stored in our system. We will reply by email.
      </p>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block sm:col-span-2">
            <span className="text-xs font-medium text-brand-deep">Service (optional)</span>
            <select
              name="service_id"
              className="mt-1 w-full rounded-xl border border-brand-deep/15 bg-white px-3 py-2.5 text-sm outline-none ring-brand/20 transition focus:border-brand focus:ring-2"
              defaultValue=""
            >
              <option value="">Not sure / general inquiry</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
            {fe("service_id") ? <p className="mt-1 text-xs text-red-600">{fe("service_id")}</p> : null}
          </label>

          <label className="block">
            <span className="text-xs font-medium text-brand-deep">Your name *</span>
            <input
              name="customer_name"
              required
              maxLength={120}
              autoComplete="name"
              className="mt-1 w-full rounded-xl border border-brand-deep/15 bg-white px-3 py-2.5 text-sm outline-none ring-brand/20 transition focus:border-brand focus:ring-2"
            />
            {fe("customer_name") ? <p className="mt-1 text-xs text-red-600">{fe("customer_name")}</p> : null}
          </label>

          <label className="block">
            <span className="text-xs font-medium text-brand-deep">Email *</span>
            <input
              name="email"
              type="email"
              required
              maxLength={190}
              autoComplete="email"
              className="mt-1 w-full rounded-xl border border-brand-deep/15 bg-white px-3 py-2.5 text-sm outline-none ring-brand/20 transition focus:border-brand focus:ring-2"
            />
            {fe("email") ? <p className="mt-1 text-xs text-red-600">{fe("email")}</p> : null}
          </label>

          <label className="block">
            <span className="text-xs font-medium text-brand-deep">Phone</span>
            <input
              name="phone"
              type="tel"
              maxLength={40}
              autoComplete="tel"
              className="mt-1 w-full rounded-xl border border-brand-deep/15 bg-white px-3 py-2.5 text-sm outline-none ring-brand/20 transition focus:border-brand focus:ring-2"
            />
            {fe("phone") ? <p className="mt-1 text-xs text-red-600">{fe("phone")}</p> : null}
          </label>

          <label className="block">
            <span className="text-xs font-medium text-brand-deep">Device brand</span>
            <input
              name="device_brand"
              maxLength={120}
              placeholder="e.g. Apple, Samsung, Google"
              className="mt-1 w-full rounded-xl border border-brand-deep/15 bg-white px-3 py-2.5 text-sm outline-none ring-brand/20 transition focus:border-brand focus:ring-2"
            />
            <span className="mt-0.5 block text-xs text-brand-deep/70">Optional — if empty we store &quot;Not specified&quot; when required by the server.</span>
            {fe("device_brand") ? <p className="mt-1 text-xs text-red-600">{fe("device_brand")}</p> : null}
          </label>

          <label className="block">
            <span className="text-xs font-medium text-brand-deep">Device model</span>
            <input
              name="device_model"
              maxLength={120}
              placeholder="e.g. iPhone 14, Galaxy S23"
              className="mt-1 w-full rounded-xl border border-brand-deep/15 bg-white px-3 py-2.5 text-sm outline-none ring-brand/20 transition focus:border-brand focus:ring-2"
            />
            {fe("device_model") ? <p className="mt-1 text-xs text-red-600">{fe("device_model")}</p> : null}
          </label>

          <label className="block">
            <span className="text-xs font-medium text-brand-deep">Preferred date</span>
            <input
              name="preferred_date"
              type="date"
              className="mt-1 w-full rounded-xl border border-brand-deep/15 bg-white px-3 py-2.5 text-sm outline-none ring-brand/20 transition focus:border-brand focus:ring-2"
            />
            {fe("preferred_date") ? <p className="mt-1 text-xs text-red-600">{fe("preferred_date")}</p> : null}
          </label>

          <label className="block">
            <span className="text-xs font-medium text-brand-deep">Preferred time</span>
            <select
              name="preferred_time_slot"
              className="mt-1 w-full rounded-xl border border-brand-deep/15 bg-white px-3 py-2.5 text-sm outline-none ring-brand/20 transition focus:border-brand focus:ring-2"
              defaultValue=""
            >
              {timeSlots.map((t) => (
                <option key={t.value || "none"} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
            {fe("preferred_time_slot") ? (
              <p className="mt-1 text-xs text-red-600">{fe("preferred_time_slot")}</p>
            ) : null}
          </label>

          <label className="block sm:col-span-2">
            <span className="text-xs font-medium text-brand-deep">Describe the problem *</span>
            <textarea
              name="issue_description"
              required
              rows={4}
              maxLength={5000}
              placeholder="What is broken, when it started, any error messages…"
              className="mt-1 w-full resize-y rounded-xl border border-brand-deep/15 bg-white px-3 py-2.5 text-sm outline-none ring-brand/20 transition focus:border-brand focus:ring-2"
            />
            {fe("issue_description") ? (
              <p className="mt-1 text-xs text-red-600">{fe("issue_description")}</p>
            ) : null}
          </label>
        </div>

        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        {success ? <p className="text-sm font-medium text-brand-deep">{success}</p> : null}

        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-brand-deep px-8 py-3 text-sm font-semibold tracking-wide text-white shadow-card transition hover:bg-brand-ink hover:shadow-lift disabled:opacity-50"
        >
          {pending ? "Sending…" : "Submit booking"}
        </button>
      </form>
    </section>
  );
}
