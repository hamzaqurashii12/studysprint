import Link from "next/link";
import { connection } from "next/server";
import { cardCountLabel } from "@/lib/format";
import { listDecks } from "@/lib/store";

/** The deck list. Reads from the database on every request, never at build time. */
export async function DeckList() {
  await connection();
  const decks = await listDecks();

  if (decks.length === 0) {
    return <p className="text-black/60">No decks yet. Create your first one above.</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link
            href={`/decks/${deck.id}`}
            className="flex min-h-11 items-center justify-between gap-4 rounded-md border border-black/10 bg-white px-4 py-3 hover:border-black/30"
          >
            <span className="font-medium break-words">{deck.name}</span>
            <span className="shrink-0 text-sm text-black/60">{cardCountLabel(deck.cardCount)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
