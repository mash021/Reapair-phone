import Link from "next/link";

const links = [
  { href: "/booking", label: "Booking", hint: "Reserve a repair slot" },
  { href: "/services", label: "Services", hint: "Pricing & repair types" },
  { href: "/gallery", label: "Gallery", hint: "Recent work & devices" },
  { href: "/faq", label: "FAQ", hint: "Answers before you visit" },
  { href: "/contact", label: "Contact", hint: "Location & hours" },
  { href: "/admin/login", label: "Admin", hint: "Staff workspace" },
] as const;

export default function Home() {
  return (
    <main className="relative min-h-[calc(100vh-5rem)] overflow-hidden px-5 py-16 text-brand-ink sm:px-8 sm:py-20">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgba(176,228,204,0.55),transparent_55%),radial-gradient(ellipse_80%_50%_at_100%_50%,rgba(64,138,113,0.12),transparent_45%),radial-gradient(ellipse_60%_40%_at_0%_80%,rgba(40,90,72,0.08),transparent_50%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-3xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-brand-deep/75 sm:text-xs">
          Welcome
        </p>
        <h1 className="font-display mt-4 text-[2.35rem] font-semibold leading-[1.08] tracking-tight text-brand-ink sm:text-5xl sm:leading-[1.06]">
          Phone repair, <span className="text-brand">refined.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-deep/90 sm:text-lg">
          Book online, compare services, and browse our gallery—quietly designed so you can focus on getting
          your device back.
        </p>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2">
          {links.map(({ href, label, hint }) => (
            <li key={href}>
              <Link
                href={href}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/70 bg-white/85 p-5 shadow-card ring-1 ring-brand-deep/5 transition duration-300 hover:-translate-y-0.5 hover:border-brand-mint/90 hover:shadow-lift"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="font-display text-lg font-semibold tracking-tight text-brand-ink">{label}</span>
                  <span
                    className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-mint/50 text-brand-deep transition group-hover:bg-brand group-hover:text-white"
                    aria-hidden
                  >
                    <svg className="h-4 w-4 -translate-x-px" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </span>
                <span className="mt-2 text-sm leading-snug text-brand-deep/80">{hint}</span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-16 text-center text-[11px] uppercase tracking-[0.2em] text-brand-deep/55">
          <Link href="/about" className="underline decoration-brand-mint/80 underline-offset-4 transition hover:text-brand-ink">
            About
          </Link>
          <span className="mx-3 text-brand-mint/80">·</span>
          <Link href="/privacy" className="underline decoration-brand-mint/80 underline-offset-4 transition hover:text-brand-ink">
            Privacy
          </Link>
        </p>
      </div>
    </main>
  );
}
