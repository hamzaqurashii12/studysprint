"use client";

import { useActionState } from "react";
import { addCardAction } from "@/app/actions";
import { TextAreaField } from "@/components/text-area-field";
import { initialCardForm } from "@/lib/forms";
import { CARD_TEXT_MAX } from "@/lib/validation";

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(addCardAction, initialCardForm);
  const { errors } = state;

  // After a save, the cursor goes back to Front for the next card.
  // After an error, it goes to the first field that needs fixing.
  const focusFront = state.status === "success" || Boolean(errors.front);
  const focusBack = !errors.front && Boolean(errors.back);

  return (
    // The key changes on every submit, so the form re-mounts showing exactly
    // state.values: blank after a save, what was typed after an error.
    <form key={state.version} action={formAction} noValidate className="flex flex-col gap-3">
      <input type="hidden" name="deckId" value={deckId} />
      <TextAreaField
        id="card-front"
        name="front"
        label="Front (question)"
        placeholder="e.g. What does ATP stand for?"
        defaultValue={state.values.front}
        max={CARD_TEXT_MAX}
        error={errors.front}
        autoFocus={focusFront}
      />
      <TextAreaField
        id="card-back"
        name="back"
        label="Back (answer)"
        placeholder="e.g. Adenosine triphosphate"
        defaultValue={state.values.back}
        max={CARD_TEXT_MAX}
        error={errors.back}
        autoFocus={focusBack}
      />
      {state.message && (
        <p role="alert" className="text-sm text-red-700">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="min-h-11 self-start rounded-md bg-foreground px-5 font-medium text-background disabled:opacity-60"
      >
        {pending ? "Saving…" : "Add card"}
      </button>
    </form>
  );
}
