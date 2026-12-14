"use client";

import { useActionState } from "react";
import { createDeckAction } from "@/app/actions";
import { initialDeckForm } from "@/lib/forms";

export function NewDeckForm() {
  const [state, formAction, pending] = useActionState(createDeckAction, initialDeckForm);
  const error = state.errors.name;

  return (
    // The key changes on every submit, so the form re-mounts showing exactly
    // state.values: blank after a save, what was typed after an error.
    <form key={state.version} action={formAction} noValidate className="flex flex-col gap-2">
      <label htmlFor="deck-name" className="font-semibold">
        New deck
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="deck-name"
          name="name"
          defaultValue={state.values.name}
          placeholder="e.g. Biology, Spanish verbs, Exam 2"
          autoComplete="off"
          autoFocus={state.status !== "idle"}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "deck-name-error" : undefined}
          className="field min-h-11 flex-1"
        />
        <button type="submit" disabled={pending} className="btn btn-primary">
          {pending ? "Saving…" : "Create deck"}
        </button>
      </div>
      {error && (
        <p id="deck-name-error" role="alert" className="text-sm font-semibold text-accent-deep">
          {error}
        </p>
      )}
      {state.message && (
        <p role="alert" className="text-sm font-semibold text-accent-deep">
          {state.message}
        </p>
      )}
    </form>
  );
}
