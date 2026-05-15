"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="mx-auto max-w-lg p-8 font-sans">
        <h1 className="text-xl font-semibold">Something went wrong</h1>
        <p className="mt-4 text-sm text-neutral-600">{error.message}</p>
        {error.digest ? (
          <p className="mt-2 text-xs text-neutral-400">Digest: {error.digest}</p>
        ) : null}
        <button
          type="button"
          className="mt-6 rounded border border-neutral-300 px-4 py-2 text-sm hover:bg-neutral-50"
          onClick={() => reset()}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
