import { Suspense } from "react";
import { DeckList } from "@/components/deck-list";
import { NewDeckForm } from "@/components/new-deck-form";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-10">
      <section className="rise flex flex-col gap-3">
        <h1 className="font-display text-4xl leading-tight font-semibold sm:text-5xl">
          Short sprints, <span className="text-accent italic">lasting</span> memory.
        </h1>
        <p className="max-w-xl text-ink-soft">
          Make a deck, add question-and-answer cards, then study. Cards you miss drop back to
          box 1 and come first next time.
        </p>
      </section>

      <section className="paper-card rise p-5 [--i:1] sm:p-6">
        <NewDeckForm />
      </section>

      <section aria-labelledby="decks-heading" className="flex flex-col gap-4">
        <h2 id="decks-heading" className="font-display text-2xl font-semibold">
          Your decks
        </h2>
        <Suspense fallback={<p className="text-ink-soft">Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </div>
  );
}
