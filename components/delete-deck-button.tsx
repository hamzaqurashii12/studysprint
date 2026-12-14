"use client";

import { useState, useTransition } from "react";
import { deleteDeckAction } from "@/app/actions";
import { cardCountLabel } from "@/lib/format";

/** "Delete deck" with an "Are you sure?" step. On success the server redirects home. */
export function DeleteDeckButton({ deckId, cardCount }: { deckId: string; cardCount: number }) {
  const [confirming, setConfirming] = useState(false);
  const [focusDeleteButton, setFocusDeleteButton] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deleting, startDeleting] = useTransition();

  function confirmDelete() {
    setError(null);
    startDeleting(async () => {
      // On success the action redirects home: Next rejects this promise with a
      // redirect that its RedirectBoundary handles, so only failures resolve here.
      const result = await deleteDeckAction(deckId);
      setError(result.error);
    });
  }

  if (!confirming) {
    return (
      <button
        type="button"
        autoFocus={focusDeleteButton}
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
            setFocusDeleteButton(true); // put focus back where it was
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
