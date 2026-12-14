import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { countByBox, type Box } from "@/lib/leitner";
import type { Card, Deck, DeckSummary } from "@/lib/types";
import type { CardText } from "@/lib/validation";

// The only module that talks to Supabase. It runs on the server only and uses
// the secret key, which bypasses row level security (the browser gets nothing).

let client: SupabaseClient | undefined;

function db(): SupabaseClient {
  if (!client) {
    const url = process.env.SUPABASE_URL;
    const secretKey = process.env.SUPABASE_SECRET_KEY;
    if (!url || !secretKey) {
      throw new Error(
        "Supabase is not configured: set SUPABASE_URL and SUPABASE_SECRET_KEY (see README).",
      );
    }
    client = createClient(url, secretKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
  }
  return client;
}

/** Turns a Supabase error into a plain Error (never includes keys). */
function throwDbError(doing: string, error: { message: string }): never {
  throw new Error(`Supabase error while ${doing}: ${error.message}`);
}

type DeckRow = { id: string; name: string; created_at: string };

type CardRow = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

const DECK_COLUMNS = "id, name, created_at";
const CARD_COLUMNS = "id, deck_id, front, back, box, created_at";

const toDeck = (row: DeckRow): Deck => ({
  id: row.id,
  name: row.name,
  createdAt: row.created_at,
});

const toCard = (row: CardRow): Card => ({
  id: row.id,
  deckId: row.deck_id,
  front: row.front,
  back: row.back,
  box: row.box as Box, // the database only allows 1 to 5
  createdAt: row.created_at,
});

/** Every deck, newest first, with how many cards it holds in total and per box. */
export async function listDecks(): Promise<DeckSummary[]> {
  const { data, error } = await db()
    .from("decks")
    .select("id, name, created_at, cards(box)")
    .order("created_at", { ascending: false });
  if (error) throwDbError("listing decks", error);

  const rows = data as (DeckRow & { cards: { box: Box }[] })[];
  return rows.map((row) => ({
    ...toDeck(row),
    cardCount: row.cards.length,
    boxCounts: countByBox(row.cards),
  }));
}

/** Deletes a deck; its cards go with it (on delete cascade). False if it didn't exist. */
export async function deleteDeck(id: string): Promise<boolean> {
  const { data, error } = await db().from("decks").delete().eq("id", id).select("id");
  if (error) throwDbError("deleting a deck", error);
  return (data ?? []).length > 0;
}

/** One deck, or null if there's no deck with this id. */
export async function getDeck(id: string): Promise<Deck | null> {
  const { data, error } = await db().from("decks").select(DECK_COLUMNS).eq("id", id).maybeSingle();
  if (error) throwDbError("loading a deck", error);
  return data ? toDeck(data as DeckRow) : null;
}

export async function createDeck(name: string): Promise<Deck> {
  const { data, error } = await db().from("decks").insert({ name }).select(DECK_COLUMNS).single();
  if (error) throwDbError("creating a deck", error);
  return toDeck(data as DeckRow);
}

/** A deck's cards, newest first. */
export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await db()
    .from("cards")
    .select(CARD_COLUMNS)
    .eq("deck_id", deckId)
    .order("created_at", { ascending: false })
    .order("id");
  if (error) throwDbError("listing cards", error);
  return (data as CardRow[]).map(toCard);
}

/** Adds a card. The database puts every new card in box 1. */
export async function createCard(deckId: string, input: CardText): Promise<Card> {
  const { data, error } = await db()
    .from("cards")
    .insert({ deck_id: deckId, front: input.front, back: input.back })
    .select(CARD_COLUMNS)
    .single();
  if (error) throwDbError("adding a card", error);
  return toCard(data as CardRow);
}

/** One card, or null if there's no card with this id. */
export async function getCard(id: string): Promise<Card | null> {
  const { data, error } = await db().from("cards").select(CARD_COLUMNS).eq("id", id).maybeSingle();
  if (error) throwDbError("loading a card", error);
  return data ? toCard(data as CardRow) : null;
}

export async function setCardBox(id: string, box: Box): Promise<void> {
  const { error } = await db().from("cards").update({ box }).eq("id", id);
  if (error) throwDbError("saving a card's box", error);
}
