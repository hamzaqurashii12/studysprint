import type { Card } from "@/lib/types";

/** A deck's cards with their current Leitner box (plain text, line breaks kept). */
export function CardList({ cards }: { cards: Card[] }) {
  if (cards.length === 0) {
    return <p className="text-black/60">No cards yet. Add your first card above.</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {cards.map((card) => (
        <li key={card.id} className="flex flex-col gap-1 rounded-md border border-black/10 bg-white px-4 py-3">
          <div className="flex items-start justify-between gap-3">
            <p className="font-medium break-words whitespace-pre-line">{card.front}</p>
            <span className="shrink-0 rounded-full border border-black/15 px-2 text-sm">
              Box {card.box}
            </span>
          </div>
          <p className="break-words whitespace-pre-line text-black/70">{card.back}</p>
        </li>
      ))}
    </ul>
  );
}
