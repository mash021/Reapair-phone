"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ApiError, apiRequest } from "@/lib/api";
import { clearAdminToken, getAdminToken } from "@/lib/auth";

type MeResponse = {
  user: { id: number; name: string; email: string };
};

export function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<MeResponse["user"] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!getAdminToken()) {
      router.replace("/admin/login");
      return;
    }

    apiRequest<MeResponse>("/api/v1/admin/me")
      .then((json) => setUser(json.user))
      .catch((err) => {
        if (err instanceof ApiError && err.status === 401) {
          clearAdminToken();
          router.replace("/admin/login");
          return;
        }
        setError("Could not load session. Is the API running on :8080?");
      });
  }, [router]);

  async function logout() {
    try {
      await apiRequest("/api/v1/admin/logout", { method: "POST" });
    } catch {
      // ignore — clear local session either way
    }
    clearAdminToken();
    router.push("/admin/login");
    router.refresh();
  }

  if (!user && !error) {
    return (
      <main className="flex min-h-[calc(100vh-5rem)] items-center justify-center px-4">
        <p className="text-sm text-brand-deep/80">Loading…</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-brand-deep/70">Admin</p>
      <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-brand-ink">Dashboard</h1>
      {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
      {user ? (
        <p className="mt-4 text-brand-deep/90">
          Signed in as <strong>{user.name}</strong> ({user.email})
        </p>
      ) : null}
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="rounded-full border border-brand-deep/20 px-5 py-2.5 text-sm font-medium text-brand-deep hover:bg-brand-mint/30"
        >
          View site
        </Link>
        <button
          type="button"
          onClick={logout}
          className="rounded-full bg-brand-deep px-5 py-2.5 text-sm font-semibold text-white shadow-card hover:bg-brand-ink"
        >
          Sign out
        </button>
      </div>
    </main>
  );
}
