/** Inline mark — matches app/icon.svg for tab + header consistency. */
export function BrandMark({ className = "h-10 w-10 shrink-0" }: { className?: string }) {
  return (
    <svg
      className={className}
      width={32}
      height={32}
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={true}
      role="img"
    >
      <rect width="32" height="32" rx="9" fill="#285A48" />
      <rect x="10.5" y="6" width="11" height="20" rx="2.5" fill="#B0E4CC" />
      <rect x="11.5" y="7" width="9" height="18" rx="1.5" fill="#091413" />
      <rect x="13" y="8.25" width="6" height="1.25" rx="0.6" fill="#285A48" />
      <circle cx="16" cy="23.5" r="1.1" fill="#408A71" />
    </svg>
  );
}
