"use client";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-lg p-8">
      <h2 className="text-lg font-semibold">Something went wrong</h2>
      <p className="mt-3 text-sm text-neutral-600">{error.message}</p>
      <button
        type="button"
        className="mt-6 rounded border border-neutral-300 px-4 py-2 text-sm hover:bg-neutral-50"
        onClick={() => reset()}
      >
        Try again
      </button>
    </div>
  );
}
