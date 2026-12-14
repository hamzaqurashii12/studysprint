// Rules for what people type. The server actions run these on every save,
// so the server is the source of truth. The database checks repeat them.

export const DECK_NAME_MAX = 80;
export const CARD_TEXT_MAX = 200;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** True for ids in the form the database creates them (e.g. from a URL or form). */
export function isUuid(value: string): boolean {
  return UUID.test(value);
}

export type FieldErrors<Field extends string> = Partial<Record<Field, string>>;

export type Validated<Value, Field extends string> =
  | { ok: true; value: Value }
  | { ok: false; errors: FieldErrors<Field> };

/**
 * Counts characters the way Postgres `char_length` does (Unicode code points),
 * so "😀" counts as 1, where JavaScript's `.length` would say 2.
 */
export function characterCount(text: string): number {
  return Array.from(text).length;
}

/** A deck name is required (after trimming) and at most 80 characters. */
export function validateDeckName(input: string): Validated<string, "name"> {
  const name = input.trim();
  if (name === "") {
    return { ok: false, errors: { name: "Deck name is required" } };
  }
  if (characterCount(name) > DECK_NAME_MAX) {
    return {
      ok: false,
      errors: { name: `Deck name must be ${DECK_NAME_MAX} characters or fewer` },
    };
  }
  return { ok: true, value: name };
}

/** The two sides of a card, as typed. */
export type CardText = { front: string; back: string };
export type CardSide = keyof CardText;

/** Checks one side of a card; returns its error message, or undefined if it's fine. */
function cardSideError(label: string, text: string): string | undefined {
  if (text === "") return `${label} is required`;
  if (characterCount(text) > CARD_TEXT_MAX) {
    return `${label} must be ${CARD_TEXT_MAX} characters or fewer`;
  }
  return undefined;
}

/**
 * Forms submit textarea line breaks as "\r\n" while the on-screen counter sees
 * "\n". Normalising to "\n" makes the server count (and store) what people see.
 */
function normaliseLineBreaks(text: string): string {
  return text.replace(/\r\n?/g, "\n");
}

/**
 * Front and back are each required (after trimming) and at most 200 characters.
 * Every problem is reported at once, so both fields can be fixed in one go.
 */
export function validateCard(input: CardText): Validated<CardText, CardSide> {
  const front = normaliseLineBreaks(input.front).trim();
  const back = normaliseLineBreaks(input.back).trim();

  const errors: FieldErrors<CardSide> = {};
  const frontError = cardSideError("Front", front);
  const backError = cardSideError("Back", back);
  if (frontError) errors.front = frontError;
  if (backError) errors.back = backError;

  if (frontError || backError) return { ok: false, errors };
  return { ok: true, value: { front, back } };
}
