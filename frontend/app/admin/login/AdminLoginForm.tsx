"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ApiError, apiRequest } from "@/lib/api";
import { setAdminToken } from "@/lib/auth";

type LoginResponse = {
  token: string;
  user: { id: number; name: string; email: string };
};

const fieldClass =
  "mt-1 w-full rounded-xl border border-brand-deep/15 bg-white px-3 py-2.5 text-sm outline-none ring-brand/20 transition focus:border-brand focus:ring-2";

export function AdminLoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);
    const fd = new FormData(e.currentTarget);

    try {
      const json = await apiRequest<LoginResponse>("/api/v1/admin/login", {
        method: "POST",
        body: JSON.stringify({
          email: String(fd.get("email") ?? "").trim(),
          password: String(fd.get("password") ?? ""),
        }),
      });
      setAdminToken(json.token);
      router.push("/admin/dashboard");
      router.refresh();
    } catch (err) {
      if (err instanceof ApiError) {
        const body = err.body as { errors?: Record<string, string[]>; message?: string } | null;
        setError(body?.errors?.email?.[0] ?? body?.message ?? err.message);
      } else {
        setError("Sign in failed. Start Docker (API on :8080) or check NEXT_PUBLIC_API_URL.");
      }
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-5">
      <label className="block">
        <span className="text-xs font-medium uppercase tracking-wide text-brand-deep">Email</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="username"
          defaultValue="admin@phone-repair.local"
          className={fieldClass}
        />
      </label>
      <label className="block">
        <span className="text-xs font-medium uppercase tracking-wide text-brand-deep">Password</span>
        <input name="password" type="password" required autoComplete="current-password" className={fieldClass} />
      </label>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-brand-deep px-6 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-brand-ink disabled:opacity-50"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
      <p className="rounded-xl border border-brand-mint/60 bg-brand-mint/20 px-4 py-3 text-xs text-brand-deep/90">
        DB user after <code className="rounded bg-white/80 px-1">php artisan db:seed</code>:{" "}
        <strong>admin@phone-repair.local</strong> / <strong>admin123</strong>
      </p>
    </form>
  );
}
