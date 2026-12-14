import { beforeEach, describe, expect, it, vi } from "vitest";

// The database boundary: swap the Supabase store for the in-memory fake.
vi.mock("@/lib/store", async () => (await import("@/test/memory-store")).createMemoryStore());
// revalidatePath only works inside a real Next.js request, so stub it.
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

import * as store from "@/lib/store";
import { createDeckAction } from "@/app/actions";
import { initialDeckForm } from "@/lib/forms";
import type { MemoryStore } from "@/test/memory-store";

const memory = store as unknown as MemoryStore;

/** Builds the FormData a browser would send for a form with these fields. */
function formData(fields: Record<string, string>): FormData {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return data;
}

beforeEach(() => memory.reset());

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
