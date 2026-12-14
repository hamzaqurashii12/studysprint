import "server-only";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getDeck, listCards } from "@/lib/store";
import { isUuid } from "@/lib/validation";

/**
 * Loads a deck and its cards for a page, on every request (never at build time).
 * An unknown or malformed id shows the "Deck not found" page.
 */
export async function loadDeckWithCards(params: Promise<{ id: string }>) {
  const { id } = await params;
  await connection();
  if (!isUuid(id)) notFound();

  const [deck, cards] = await Promise.all([getDeck(id), listCards(id)]);
  if (!deck) notFound();
  return { deck, cards };
}
