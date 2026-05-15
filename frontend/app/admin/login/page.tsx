import type { Metadata } from "next";
import Link from "next/link";
import { AdminLoginForm } from "./AdminLoginForm";

export const metadata: Metadata = {
  title: "Admin sign in",
};

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-[calc(100vh-5rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-brand-deep/10 bg-white/95 p-8 shadow-card ring-1 ring-white/60">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-brand-deep/70">Staff</p>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-brand-ink">Admin sign in</h1>
        <p className="mt-2 text-sm text-brand-deep/85">Email and password are stored in the database.</p>
        <AdminLoginForm />
        <p className="mt-8 text-center text-sm">
          <Link href="/" className="text-brand-deep underline decoration-brand-mint underline-offset-4 hover:text-brand-ink">
            Back to site
          </Link>
        </p>
      </div>
    </main>
  );
}
