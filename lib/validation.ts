// Rules for what people type. The server actions run these on every save,
// so the server is the source of truth. The database checks repeat them.

export const DECK_NAME_MAX = 80;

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
