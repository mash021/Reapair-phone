"use client";

import { useEffect, useState } from "react";
import { ApiError, apiRequest } from "@/lib/api";
import { ServicesTable, type ServiceTableRow } from "@/components/ServicesTable";
import { BookingForm } from "./BookingForm";

export function BookingSection() {
  const [rows, setRows] = useState<ServiceTableRow[] | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const json = await apiRequest<{ data: ServiceTableRow[] }>("/api/v1/services");
        if (!cancelled) setRows(json.data ?? []);
      } catch (e) {
        if (!cancelled) {
          setErr(e instanceof ApiError ? e.message : "Failed to load services.");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (err) {
    return (
      <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800">
        <p className="font-semibold">Services could not be loaded</p>
        <p className="mt-2">{err}</p>
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-red-900/90">
          <li>Open Docker Desktop and wait until it is running.</li>
          <li>
            In Terminal:{" "}
            <code className="rounded bg-white/80 px-1.5 py-0.5 text-xs">
              cd ~/phone-repair-booking-platform && docker compose up -d
            </code>
          </li>
          <li>Hard-refresh this page (Cmd+Shift+R).</li>
        </ol>
      </div>
    );
  }
  if (rows === null) {
    return <p className="mt-4 text-sm text-neutral-500">Loading services…</p>;
  }

  return (
    <>
      <ServicesTable rows={rows} limit={8} />
      <BookingForm services={rows} />
    </>
  );
}
