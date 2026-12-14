import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { AddCardForm } from "@/components/add-card-form";
import { CardList } from "@/components/card-list";
import { DeleteDeckButton } from "@/components/delete-deck-button";
import { cardCountLabel } from "@/lib/format";
import { getDeck, listCards } from "@/lib/store";
import { isUuid } from "@/lib/validation";

/** The deck page body: header, add-card form and card list. Read per request. */
export async function DeckView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connection();
  if (!isUuid(id)) notFound();

  const [deck, cards] = await Promise.all([getDeck(id), listCards(id)]);
  if (!deck) notFound();

  return (
    <div className="flex flex-col gap-10">
      <section className="rise flex flex-col gap-4">
        <Link href="/" className="text-sm font-semibold text-ink-soft hover:text-ink">
          ← All decks
        </Link>
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-4xl leading-tight font-semibold break-words">{deck.name}</h1>
          <p className="font-semibold text-ink-soft">{cardCountLabel(cards.length)}</p>
        </div>
        <Link href={`/decks/${deck.id}/study`} className="btn btn-primary self-stretch text-lg sm:self-start">
          Study this deck
        </Link>
      </section>

      <section aria-labelledby="add-card-heading" className="paper-card rise flex flex-col gap-4 p-5 [--i:1] sm:p-6">
        <h2 id="add-card-heading" className="font-display text-2xl font-semibold">
          Add a card
        </h2>
        <AddCardForm deckId={deck.id} />
      </section>

      <section aria-labelledby="cards-heading" className="flex flex-col gap-4">
        <h2 id="cards-heading" className="font-display text-2xl font-semibold">
          Cards
        </h2>
        <CardList cards={cards} />
      </section>

      <section aria-label="Delete this deck" className="flex flex-col gap-3 border-t border-line pt-6">
        <DeleteDeckButton deckId={deck.id} cardCount={cards.length} />
      </section>
    </div>
  );
}
