import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-3 py-10">
      <h1 className="font-display text-3xl font-semibold">Page not found</h1>
      <p className="text-ink-soft">There&apos;s nothing at this address.</p>
      <Link href="/" className="btn btn-primary">
        Back to your decks
      </Link>
    </div>
  );
}
