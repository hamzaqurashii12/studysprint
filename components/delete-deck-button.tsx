"use client";

import { useState, useTransition } from "react";
import { deleteDeckAction } from "@/app/actions";
import { cardCountLabel } from "@/lib/format";
import { SAVE_FAILED } from "@/lib/forms";

/** "Delete deck" with an "Are you sure?" step. On success the server redirects home. */
export function DeleteDeckButton({ deckId, cardCount }: { deckId: string; cardCount: number }) {
  const [confirming, setConfirming] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deleting, startDeleting] = useTransition();

  function confirmDelete() {
    setError(null);
    startDeleting(async () => {
      // On success the server redirects to the home page, so only failures come back.
      const result = await deleteDeckAction(deckId).catch(() => ({ ok: false as const, error: SAVE_FAILED }));
      if (result && !result.ok) setError(result.error);
    });
  }

  if (!confirming) {
    return (
      <button
        type="button"
        autoFocus={cancelled}
        onClick={() => setConfirming(true)}
        className="btn btn-quiet self-start text-accent-deep"
      >
        Delete deck
      </button>
    );
  }

  return (
    <div role="group" aria-labelledby="delete-question" className="paper-card flex flex-col gap-3 border-accent p-5">
      <p id="delete-question" className="font-semibold">
        Are you sure? This deletes the deck and its {cardCountLabel(cardCount)}.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" disabled={deleting} onClick={confirmDelete} className="btn btn-primary">
          {deleting ? "Deleting…" : "Yes, delete deck"}
        </button>
        <button
          type="button"
          autoFocus
          disabled={deleting}
          onClick={() => {
            setConfirming(false);
            setCancelled(true);
          }}
          className="btn btn-quiet"
        >
          Cancel
        </button>
      </div>
      {error && (
        <p role="alert" className="text-sm font-semibold text-accent-deep">
          {error}
        </p>
      )}
    </div>
  );
}
