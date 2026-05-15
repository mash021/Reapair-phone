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
    return <p className="mt-4 text-sm text-red-600">{err}</p>;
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
