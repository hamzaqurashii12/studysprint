import Link from "next/link";
import { connection } from "next/server";
import { cardCountLabel } from "@/lib/format";
import { listDecks } from "@/lib/store";

/** The deck list. Reads from the database on every request, never at build time. */
export async function DeckList() {
  await connection();
  const decks = await listDecks();

  if (decks.length === 0) {
    return (
      <p className="rounded-2xl border-2 border-dashed border-line px-5 py-8 text-center text-ink-soft">
        No decks yet. Create your first one above.
      </p>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {decks.map((deck, i) => (
        <li key={deck.id} className="rise" style={{ "--i": Math.min(i, 8) } as React.CSSProperties}>
          <Link
            href={`/decks/${deck.id}`}
            className="paper-card group flex min-h-28 flex-col justify-between gap-4 p-5 transition-transform hover:-translate-y-0.5"
          >
            <span className="font-display text-xl leading-snug font-semibold break-words group-hover:text-accent">
              {deck.name}
            </span>
            <span className="text-sm font-semibold text-ink-soft">{cardCountLabel(deck.cardCount)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
