// Shapes the app works with (camelCase). The store maps database rows to these.

import type { Box } from "@/lib/leitner";

export type Deck = {
  id: string;
  name: string;
  createdAt: string;
};

/** A deck as shown in the deck list. */
export type DeckSummary = Deck & {
  cardCount: number;
  /** How many cards are in each box: [box 1, box 2, box 3, box 4, box 5]. */
  boxCounts: number[];
};

export type Card = {
  id: string;
  deckId: string;
  front: string;
  back: string;
  /** Leitner box, 1 (know least) to 5 (know best). New cards start in box 1. */
  box: Box;
  createdAt: string;
};
