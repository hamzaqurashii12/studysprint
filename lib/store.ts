import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Deck, DeckSummary } from "@/lib/types";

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
function fail(doing: string, error: { message: string }): never {
  throw new Error(`Supabase error while ${doing}: ${error.message}`);
}

type DeckRow = { id: string; name: string; created_at: string };

const toDeck = (row: DeckRow): Deck => ({
  id: row.id,
  name: row.name,
  createdAt: row.created_at,
});

/** Every deck, newest first, with how many cards it holds. */
export async function listDecks(): Promise<DeckSummary[]> {
  const { data, error } = await db()
    .from("decks")
    .select("id, name, created_at, cards(count)")
    .order("created_at", { ascending: false });
  if (error) fail("listing decks", error);

  const rows = data as (DeckRow & { cards: { count: number }[] })[];
  return rows.map((row) => ({ ...toDeck(row), cardCount: row.cards[0]?.count ?? 0 }));
}

export async function createDeck(name: string): Promise<Deck> {
  const { data, error } = await db()
    .from("decks")
    .insert({ name })
    .select("id, name, created_at")
    .single();
  if (error) fail("creating a deck", error);
  return toDeck(data as DeckRow);
}
