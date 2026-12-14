import { countByBox, type Box } from "@/lib/leitner";
import type * as RealStore from "@/lib/store";
import type { Card, Deck, DeckSummary } from "@/lib/types";
import type { CardText } from "@/lib/validation";

/**
 * In-memory stand-in for lib/store.ts (the only module that talks to Supabase).
 * Tests swap it in with vi.mock, so server actions run without a database.
 * `satisfies` below makes the build fail if this fake drifts from the real store.
 */
export function createMemoryStore() {
  let decks: Deck[] = [];
  let cards: Card[] = [];
  let clock = 0;

  // Every new row gets a later timestamp than the one before, so
  // "newest first" and "oldest first" orderings are testable.
  const nextTimestamp = () => new Date(Date.UTC(2026, 0, 1, 9, 0, clock++)).toISOString();
  const newestFirst = (a: { createdAt: string }, b: { createdAt: string }) =>
    b.createdAt.localeCompare(a.createdAt);

  const store = {
    async listDecks(): Promise<DeckSummary[]> {
      return [...decks].sort(newestFirst).map((deck) => {
        const deckCards = cards.filter((card) => card.deckId === deck.id);
        return { ...deck, cardCount: deckCards.length, boxCounts: countByBox(deckCards) };
      });
    },

    /** Like the real one: removes the deck and (cascade) its cards. */
    async deleteDeck(id: string): Promise<boolean> {
      const existed = decks.some((deck) => deck.id === id);
      decks = decks.filter((deck) => deck.id !== id);
      cards = cards.filter((card) => card.deckId !== id);
      return existed;
    },

    async getDeck(id: string): Promise<Deck | null> {
      return decks.find((deck) => deck.id === id) ?? null;
    },

    async createDeck(name: string): Promise<Deck> {
      const deck: Deck = { id: crypto.randomUUID(), name, createdAt: nextTimestamp() };
      decks.push(deck);
      return deck;
    },

    async listCards(deckId: string): Promise<Card[]> {
      return cards.filter((card) => card.deckId === deckId).sort(newestFirst);
    },

    async createCard(deckId: string, input: CardText): Promise<Card> {
      const card: Card = { id: crypto.randomUUID(), deckId, ...input, box: 1, createdAt: nextTimestamp() };
      cards.push(card);
      return card;
    },

    async getCard(id: string): Promise<Card | null> {
      return cards.find((card) => card.id === id) ?? null;
    },

    async setCardBox(id: string, box: Box): Promise<void> {
      cards = cards.map((card) => (card.id === id ? { ...card, box } : card));
    },
  } satisfies typeof RealStore;

  return {
    ...store,
    /** Empties the fake between tests. */
    reset() {
      decks = [];
      cards = [];
      clock = 0;
    },
  };
}

export type MemoryStore = ReturnType<typeof createMemoryStore>;
