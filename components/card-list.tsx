import { BoxPips } from "@/components/box-pips";
import type { Card } from "@/lib/types";

/** A deck's cards with their current Leitner box (plain text, line breaks kept). */
export function CardList({ cards }: { cards: Card[] }) {
  if (cards.length === 0) {
    return (
      <p className="rounded-2xl border-2 border-dashed border-line px-5 py-8 text-center text-ink-soft">
        No cards yet. Add your first card above.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {cards.map((card) => (
        <li key={card.id} className="paper-card flex flex-col gap-2 px-5 py-4">
          <div className="flex items-start justify-between gap-3">
            <p className="font-display text-lg leading-snug font-semibold break-words whitespace-pre-line">
              {card.front}
            </p>
            <BoxPips box={card.box} />
          </div>
          <p className="break-words whitespace-pre-line text-ink-soft">{card.back}</p>
        </li>
      ))}
    </ul>
  );
}
