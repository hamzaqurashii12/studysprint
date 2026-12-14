import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { StudySession } from "@/components/study-session";
import { getDeck, listCards } from "@/lib/store";
import { isUuid } from "@/lib/validation";

/** Loads a deck's cards (per request) and starts a study session. */
export async function StudyLoader({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connection();
  if (!isUuid(id)) notFound();

  const [deck, cards] = await Promise.all([getDeck(id), listCards(id)]);
  if (!deck) notFound();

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

  const studyCards = cards.map(({ id, front, back, box, createdAt }) => ({ id, front, back, box, createdAt }));
  return <StudySession deckId={deck.id} deckName={deck.name} cards={studyCards} />;
}
