"use server";

// Server Actions: the only way the browser can change data. Each one checks
// its input on the server, because anyone can call these endpoints directly.

import { revalidatePath } from "next/cache";
import { DECK_NOT_FOUND, SAVE_FAILED, type CardForm, type DeckForm } from "@/lib/forms";
import * as store from "@/lib/store";
import { isUuid, validateCard, validateDeckName } from "@/lib/validation";

/** Reads one text field from a submitted form ("" if it's missing or not text). */
function textField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function createDeckAction(previous: DeckForm, formData: FormData): Promise<DeckForm> {
  const name = textField(formData, "name");
  const version = previous.version + 1;

  const result = validateDeckName(name);
  if (!result.ok) {
    return { status: "error", errors: result.errors, values: { name }, version };
  }

  try {
    await store.createDeck(result.value);
  } catch (error) {
    console.error(error);
    return { status: "error", errors: {}, message: SAVE_FAILED, values: { name }, version };
  }

  revalidatePath("/");
  return { status: "success", errors: {}, values: { name: "" }, version };
}

/** Adds a card to a deck. The deck id comes from a hidden form field. */
export async function addCardAction(previous: CardForm, formData: FormData): Promise<CardForm> {
  const deckId = textField(formData, "deckId");
  const values = { front: textField(formData, "front"), back: textField(formData, "back") };
  const version = previous.version + 1;
  const failed = (message: string): CardForm => ({ status: "error", errors: {}, message, values, version });

  const result = validateCard(values);
  if (!result.ok) {
    return { status: "error", errors: result.errors, values, version };
  }

  try {
    const deck = isUuid(deckId) ? await store.getDeck(deckId) : null;
    if (!deck) return failed(DECK_NOT_FOUND);
    await store.createCard(deck.id, result.value);
  } catch (error) {
    console.error(error);
    return failed(SAVE_FAILED);
  }

  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/");
  return { status: "success", errors: {}, values: { front: "", back: "" }, version };
}
