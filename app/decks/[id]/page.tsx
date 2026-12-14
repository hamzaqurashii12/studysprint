import { Suspense } from "react";
import { DeckView } from "@/components/deck-view";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <Suspense fallback={<p className="text-ink-soft">Loading deck…</p>}>
      <DeckView params={params} />
    </Suspense>
  );
}
