"use server";

// Server Actions: the only way the browser can change data. Each one checks
// its input on the server, because anyone can call these endpoints directly.

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  CARD_NOT_FOUND,
  DECK_NOT_FOUND,
  SAVE_FAILED,
  type AnswerResult,
  type CardForm,
  type DeckForm,
} from "@/lib/forms";
import { nextBox, type Box } from "@/lib/leitner";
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

/**
 * Records Got it (correct = true) or Missed it (false) for a card. The browser
 * sends no box number: the server reads the stored box and works out the next one.
 */
export async function answerCardAction(cardId: string, correct: boolean): Promise<AnswerResult> {
  if (typeof cardId !== "string" || !isUuid(cardId) || typeof correct !== "boolean") {
    return { ok: false, error: CARD_NOT_FOUND };
  }

  let deckId: string;
  let box: Box;
  try {
    const card = await store.getCard(cardId);
    if (!card) return { ok: false, error: CARD_NOT_FOUND };
    box = nextBox(card.box, correct);
    await store.setCardBox(card.id, box);
    deckId = card.deckId;
  } catch (error) {
    console.error(error);
    return { ok: false, error: SAVE_FAILED };
  }

  // Refresh the pages that show boxes, but not the study page itself.
  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/");
  return { ok: true, box };
}

/** Deletes a deck and its cards, then goes back to the home page. */
export async function deleteDeckAction(deckId: string): Promise<{ ok: false; error: string }> {
  if (typeof deckId !== "string" || !isUuid(deckId)) {
    return { ok: false, error: DECK_NOT_FOUND };
  }

  try {
    const deleted = await store.deleteDeck(deckId);
    if (!deleted) return { ok: false, error: DECK_NOT_FOUND };
  } catch (error) {
    console.error(error);
    return { ok: false, error: SAVE_FAILED };
  }

  revalidatePath("/");
  redirect("/"); // throws, so nothing after this runs
}
