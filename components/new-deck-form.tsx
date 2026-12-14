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
      <label htmlFor="deck-name" className="font-medium">
        New deck
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="deck-name"
          name="name"
          defaultValue={state.values.name}
          placeholder="e.g. Biology"
          autoComplete="off"
          autoFocus={state.status !== "idle"}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "deck-name-error" : undefined}
          className="min-h-11 flex-1 rounded-md border border-black/20 bg-white px-3"
        />
        <button
          type="submit"
          disabled={pending}
          className="min-h-11 rounded-md bg-foreground px-5 font-medium text-background disabled:opacity-60"
        >
          {pending ? "Saving…" : "Create deck"}
        </button>
      </div>
      {error && (
        <p id="deck-name-error" role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      {state.message && (
        <p role="alert" className="text-sm text-red-700">
          {state.message}
        </p>
      )}
    </form>
  );
}
