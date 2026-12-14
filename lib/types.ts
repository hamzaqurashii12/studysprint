// Shapes the app works with (camelCase). The store maps database rows to these.

export type Deck = {
  id: string;
  name: string;
  createdAt: string;
};

/** A deck as shown in the deck list. */
export type DeckSummary = Deck & {
  cardCount: number;
};
