import { Suspense } from "react";
import { DeckList } from "@/components/deck-list";
import { NewDeckForm } from "@/components/new-deck-form";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold">Your decks</h1>
        <p className="text-black/60">
          Make a deck, add cards, then study. Cards you miss come back first.
        </p>
      </section>

      <NewDeckForm />

      <section aria-labelledby="decks-heading" className="flex flex-col gap-3">
        <h2 id="decks-heading" className="text-lg font-semibold">
          Decks
        </h2>
        <Suspense fallback={<p className="text-black/60">Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </div>
  );
}
