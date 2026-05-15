import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";

const nav = [
  { href: "/", label: "Home" },
  { href: "/booking", label: "Booking" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-deep/10 bg-white/75 shadow-soft backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 rounded-2xl outline-none ring-brand/30 transition hover:opacity-95 focus-visible:ring-2"
        >
          <span className="shadow-card ring-1 ring-brand-deep/10 transition group-hover:ring-brand/25 rounded-xl">
            <BrandMark className="h-10 w-10 sm:h-11 sm:w-11" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-semibold tracking-tight text-brand-ink sm:text-xl">
              Phone repair
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-brand-deep/70 sm:text-[11px]">
              Studio & service
            </span>
          </span>
        </Link>

        <nav className="flex flex-1 flex-wrap items-center justify-center gap-1 sm:justify-center">
          {nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="rounded-full px-3.5 py-2 text-xs font-medium uppercase tracking-wide text-brand-deep/90 transition hover:bg-brand-mint/45 hover:text-brand-ink sm:text-[13px]"
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link
          href="/admin/login"
          className="shrink-0 self-center rounded-full border border-brand-deep/15 bg-brand-surface/80 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-brand-deep transition hover:border-brand/40 hover:bg-white hover:text-brand-ink sm:self-auto sm:text-[13px]"
        >
          Admin
        </Link>
      </div>
    </header>
  );
}
