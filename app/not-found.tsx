import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-3 py-10">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-black/60">There&apos;s nothing at this address.</p>
      <Link href="/" className="font-medium underline underline-offset-4">
        Back to your decks
      </Link>
    </div>
  );
}
