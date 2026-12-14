import { notFound } from "next/navigation";
import { connection } from "next/server";
import { AddCardForm } from "@/components/add-card-form";
import { CardList } from "@/components/card-list";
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
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-1">
        <h1 className="text-3xl font-semibold break-words">{deck.name}</h1>
        <p className="text-black/60">{cardCountLabel(cards.length)}</p>
      </section>

      <section aria-labelledby="add-card-heading" className="flex flex-col gap-3">
        <h2 id="add-card-heading" className="text-lg font-semibold">
          Add a card
        </h2>
        <AddCardForm deckId={deck.id} />
      </section>

      <section aria-labelledby="cards-heading" className="flex flex-col gap-3">
        <h2 id="cards-heading" className="text-lg font-semibold">
          Cards
        </h2>
        <CardList cards={cards} />
      </section>
    </div>
  );
}
