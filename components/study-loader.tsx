import Link from "next/link";
import { StudySession } from "@/components/study-session";
import { loadDeckWithCards } from "@/lib/load-deck";

/** Loads a deck's cards (per request) and starts a study session. */
export async function StudyLoader({ params }: { params: Promise<{ id: string }> }) {
  const { deck, cards } = await loadDeckWithCards(params);

  if (cards.length === 0) {
    return (
      <div className="paper-card flex flex-col items-start gap-3 p-6 sm:p-10">
        <h1 className="font-display text-3xl font-semibold break-words">{deck.name}</h1>
        <p className="text-ink-soft">No cards to study yet.</p>
        <Link href={`/decks/${deck.id}`} className="btn btn-primary">
          Add cards to this deck
        </Link>
      </div>
    );
  }

  return <StudySession deckId={deck.id} deckName={deck.name} cards={cards} />;
}
