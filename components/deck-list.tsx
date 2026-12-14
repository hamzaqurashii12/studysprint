import Link from "next/link";
import { connection } from "next/server";
import { cardCountLabel } from "@/lib/format";
import { listDecks } from "@/lib/store";

/** How many of a deck's cards are in each box, 1 to 5. */
function BoxCounts({ counts }: { counts: number[] }) {
  return (
    <dl className="grid grid-cols-5 gap-1 text-center" aria-label="Cards per box">
      {counts.map((count, i) => (
        <div key={i} className="rounded-md bg-paper px-1 py-1">
          <dt className="text-[0.7rem] font-semibold text-ink-soft">
            <span className="sr-only">Box </span>
            <span aria-hidden="true">B</span>
            {i + 1}
          </dt>
          <dd className="text-sm font-bold">{count}</dd>
        </div>
      ))}
    </dl>
  );
}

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
            <span className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-ink-soft">{cardCountLabel(deck.cardCount)}</span>
              {deck.cardCount > 0 && <BoxCounts counts={deck.boxCounts} />}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
