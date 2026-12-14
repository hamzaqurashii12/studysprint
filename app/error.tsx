"use client"; // Error boundaries must be Client Components

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <div role="alert" className="flex flex-col items-start gap-3 py-10">
      <h1 className="font-display text-3xl font-semibold">Something went wrong</h1>
      <p className="text-ink-soft">
        We couldn&apos;t load this page. The database may be waking up or out of reach, so try
        again in a moment.
      </p>
      {error.digest && <p className="text-sm text-ink-soft">Reference: {error.digest}</p>}
      <button
        type="button"
        onClick={() => retry()}
        className="btn btn-primary"
      >
        Try again
      </button>
    </div>
  );
}
