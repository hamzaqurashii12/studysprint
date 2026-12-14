import type * as RealStore from "@/lib/store";
import type { Deck, DeckSummary } from "@/lib/types";

/**
 * In-memory stand-in for lib/store.ts (the only module that talks to Supabase).
 * Tests swap it in with vi.mock, so server actions run without a database.
 * `satisfies` below makes the build fail if this fake drifts from the real store.
 */
export function createMemoryStore() {
  let decks: Deck[] = [];
  let clock = 0;

  // Every new row gets a later timestamp than the one before, so
  // "newest first" and "oldest first" orderings are testable.
  const nextTimestamp = () => new Date(Date.UTC(2026, 0, 1, 9, 0, clock++)).toISOString();

  const store = {
    async listDecks(): Promise<DeckSummary[]> {
      return [...decks]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .map((deck) => ({ ...deck, cardCount: 0 }));
    },

    async createDeck(name: string): Promise<Deck> {
      const deck: Deck = { id: crypto.randomUUID(), name, createdAt: nextTimestamp() };
      decks.push(deck);
      return deck;
    },
  } satisfies typeof RealStore;

  return {
    ...store,
    /** Empties the fake between tests. */
    reset() {
      decks = [];
      clock = 0;
    },
  };
}

export type MemoryStore = ReturnType<typeof createMemoryStore>;
