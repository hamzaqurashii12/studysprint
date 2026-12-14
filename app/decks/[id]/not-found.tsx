import Link from "next/link";

export default function DeckNotFound() {
  return (
    <div className="flex flex-col items-start gap-3 py-10">
      <h1 className="font-display text-3xl font-semibold">Deck not found</h1>
      <p className="text-ink-soft">This deck doesn&apos;t exist, or it was deleted.</p>
      <Link href="/" className="btn btn-primary">
        Back to your decks
      </Link>
    </div>
  );
}
