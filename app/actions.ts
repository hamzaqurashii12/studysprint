"use server";

// Server Actions: the only way the browser can change data. Each one checks
// its input on the server, because anyone can call these endpoints directly.

import { revalidatePath } from "next/cache";
import { SAVE_FAILED, type DeckForm } from "@/lib/forms";
import * as store from "@/lib/store";
import { validateDeckName } from "@/lib/validation";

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
