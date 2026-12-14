import type { Box } from "@/lib/leitner";
import type { FieldErrors } from "@/lib/validation";

/** What a form's server action sends back to the browser after each submit. */
export type FormState<Field extends string> = {
  status: "idle" | "success" | "error";
  /** One message per invalid field, all shown at once. */
  errors: FieldErrors<Field>;
  /** What the form should show: the typed text after an error, blank after success. */
  values: Record<Field, string>;
  /** A problem with the whole form, e.g. the database couldn't be reached. */
  message?: string;
  /** Goes up on every submit. The form uses it as a React key to reset itself. */
  version: number;
};

export type DeckForm = FormState<"name">;

export const initialDeckForm: DeckForm = {
  status: "idle",
  errors: {},
  values: { name: "" },
  version: 0,
};

export type CardForm = FormState<"front" | "back">;

export const initialCardForm: CardForm = {
  status: "idle",
  errors: {},
  values: { front: "", back: "" },
  version: 0,
};

/** What the study page gets back after grading a card. */
export type AnswerResult = { ok: true; box: Box } | { ok: false; error: string };

export const SAVE_FAILED = "Something went wrong. Try again.";
export const DECK_NOT_FOUND = "Deck not found";
export const CARD_NOT_FOUND = "Card not found";
export const ANSWER_NOT_SAVED = "Couldn't save your answer. Try again.";
export const CARD_GONE = "This card no longer exists (it may have been deleted). Go back to the deck.";
