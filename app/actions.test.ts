import { beforeEach, describe, expect, it, vi } from "vitest";

// The database boundary: swap the Supabase store for the in-memory fake.
vi.mock("@/lib/store", async () => (await import("@/test/memory-store")).createMemoryStore());
// revalidatePath and redirect only work inside a real Next.js request, so stub
// them. Like the real redirect, the stub throws to stop the action there.
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/navigation", () => ({
  redirect: vi.fn(() => {
    throw new Error("NEXT_REDIRECT");
  }),
}));

import { redirect } from "next/navigation";
import * as store from "@/lib/store";
import { addCardAction, answerCardAction, createDeckAction, deleteDeckAction } from "@/app/actions";
import { initialCardForm, initialDeckForm } from "@/lib/forms";
import type { MemoryStore } from "@/test/memory-store";

const memory = store as unknown as MemoryStore;

/** Builds the FormData a browser would send for a form with these fields. */
function formData(fields: Record<string, string>): FormData {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return data;
}

beforeEach(() => {
  memory.reset();
  vi.mocked(redirect).mockClear();
});

describe("createDeckAction", () => {
  it("saves a valid deck with its name trimmed and clears the form", async () => {
    const state = await createDeckAction(initialDeckForm, formData({ name: "  Biology " }));

    expect(state.status).toBe("success");
    expect(state.values.name).toBe("");
    const decks = await store.listDecks();
    expect(decks.map((deck) => deck.name)).toEqual(["Biology"]);
  });

  it('returns "Deck name is required" and saves nothing for a blank name', async () => {
    const state = await createDeckAction(initialDeckForm, formData({ name: "   " }));

    expect(state.status).toBe("error");
    expect(state.errors.name).toBe("Deck name is required");
    expect(await store.listDecks()).toEqual([]);
  });

  it("keeps what was typed when the name is too long", async () => {
    const tooLong = "x".repeat(81);
    const state = await createDeckAction(initialDeckForm, formData({ name: tooLong }));

    expect(state.errors.name).toBe("Deck name must be 80 characters or fewer");
    expect(state.values.name).toBe(tooLong);
    expect(await store.listDecks()).toEqual([]);
  });
});

describe("addCardAction", () => {
  it("saves a valid card with trimmed text and clears the form", async () => {
    const deck = await store.createDeck("Biology");

    const state = await addCardAction(
      initialCardForm,
      formData({ deckId: deck.id, front: " What is ATP? ", back: "Energy currency " }),
    );

    expect(state.status).toBe("success");
    expect(state.values).toEqual({ front: "", back: "" });
    const cards = await store.listCards(deck.id);
    expect(cards.map(({ front, back }) => ({ front, back }))).toEqual([
      { front: "What is ATP?", back: "Energy currency" },
    ]);
  });

  it('rejects an empty front with "Front is required" on the server and saves nothing', async () => {
    const deck = await store.createDeck("Biology");

    const state = await addCardAction(
      initialCardForm,
      formData({ deckId: deck.id, front: "", back: "Energy currency" }),
    );

    expect(state.errors).toEqual({ front: "Front is required" });
    expect(state.values.back).toBe("Energy currency");
    expect(await store.listCards(deck.id)).toEqual([]);
  });

  it.each(["not-a-uuid", "6f1c1f9e-2a7a-4c3e-9b1e-1a2b3c4d5e6f"])(
    'returns "Deck not found" for deck id %s',
    async (deckId) => {
      const state = await addCardAction(initialCardForm, formData({ deckId, front: "Q", back: "A" }));

      expect(state.status).toBe("error");
      expect(state.message).toBe("Deck not found");
    },
  );
});

describe("answerCardAction", () => {
  /** A saved card that currently sits in `box`. */
  async function cardInBox(box: 1 | 2 | 3 | 4 | 5) {
    const deck = await store.createDeck("Biology");
    const card = await store.createCard(deck.id, { front: "What is ATP?", back: "Energy" });
    await store.setCardBox(card.id, box);
    return card;
  }

  it("Got it on a box-2 card stores box 3, worked out on the server", async () => {
    const card = await cardInBox(2);

    const result = await answerCardAction(card.id, true);

    expect(result).toEqual({ ok: true, box: 3 });
    expect((await store.getCard(card.id))?.box).toBe(3);
  });

  it("Missed it on a box-4 card stores box 1", async () => {
    const card = await cardInBox(4);

    await answerCardAction(card.id, false);

    expect((await store.getCard(card.id))?.box).toBe(1);
  });

  it.each(["not-a-uuid", "6f1c1f9e-2a7a-4c3e-9b1e-1a2b3c4d5e6f"])(
    'returns "Card not found" for card id %s',
    async (cardId) => {
      expect(await answerCardAction(cardId, true)).toEqual({ ok: false, error: "Card not found" });
    },
  );
});

describe("deleteDeckAction", () => {
  it("deletes the deck and all its cards, then goes back to the home page", async () => {
    const deck = await store.createDeck("Biology");
    await store.createCard(deck.id, { front: "Q1", back: "A1" });
    await store.createCard(deck.id, { front: "Q2", back: "A2" });
    const other = await store.createDeck("History");

    await expect(deleteDeckAction(deck.id)).rejects.toThrow("NEXT_REDIRECT");

    expect(redirect).toHaveBeenCalledWith("/");
    expect(await store.getDeck(deck.id)).toBeNull();
    expect(await store.listCards(deck.id)).toEqual([]);
    expect((await store.listDecks()).map((d) => d.id)).toEqual([other.id]);
  });

  it.each(["not-a-uuid", "6f1c1f9e-2a7a-4c3e-9b1e-1a2b3c4d5e6f"])(
    'returns "Deck not found" for deck id %s and deletes nothing',
    async (deckId) => {
      const deck = await store.createDeck("Biology");

      expect(await deleteDeckAction(deckId)).toEqual({ ok: false, error: "Deck not found" });
      expect(await store.getDeck(deck.id)).not.toBeNull();
    },
  );
});
