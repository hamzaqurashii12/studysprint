import Link from "next/link";

export default function DeckNotFound() {
  return (
    <div className="flex flex-col items-start gap-3 py-10">
      <h1 className="text-2xl font-semibold">Deck not found</h1>
      <p className="text-black/60">This deck doesn&apos;t exist, or it was deleted.</p>
      <Link href="/" className="font-medium underline underline-offset-4">
        Back to your decks
      </Link>
    </div>
  );
}
