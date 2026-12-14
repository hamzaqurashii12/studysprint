"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { answerCardAction } from "@/app/actions";
import {
  currentCard,
  gradeCurrentCard,
  isFinished,
  restartSession,
  revealAnswer,
  startSession,
  type StudyCard,
} from "@/lib/study-session";

const SAVE_ERROR = "Couldn't save your answer. Try again.";

type Props = { deckId: string; deckName: string; cards: StudyCard[] };

export function StudySession({ deckId, deckName, cards }: Props) {
  const [session, setSession] = useState(() => startSession(cards));
  const [error, setError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();
  const card = currentCard(session);

  function grade(correct: boolean) {
    if (!card) return;
    setError(null);
    startSaving(async () => {
      // The server works out and saves the new box; only then do we move on.
      const result = await answerCardAction(card.id, correct).catch(() => null);
      if (!result?.ok) {
        setError(SAVE_ERROR);
        return;
      }
      setSession((s) => gradeCurrentCard(s, correct));
    });
  }

  if (!card || isFinished(session)) {
    const total = session.got + session.missed;
    return (
      <div className="flex flex-col items-start gap-3 py-6">
        <h1 className="text-2xl font-semibold">Session complete</h1>
        <p>
          You got {session.got} of {total}. Missed: {session.missed}.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            autoFocus
            onClick={() => setSession((s) => restartSession(s))}
            className="min-h-11 rounded-md bg-foreground px-5 font-medium text-background"
          >
            Study again
          </button>
          <Link href={`/decks/${deckId}`} className="flex min-h-11 items-center rounded-md border px-5 font-medium">
            Back to deck
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3 text-sm text-black/60">
        <span className="break-words">{deckName}</span>
        <span className="shrink-0">
          {session.position + 1} of {session.order.length} · Box {card.box}
        </span>
      </div>

      <div className="flex min-h-48 flex-col gap-3 rounded-lg border border-black/10 bg-white p-6">
        <p className="text-sm text-black/50">Question</p>
        <p className="text-xl break-words whitespace-pre-line">{card.front}</p>
        {session.revealed && (
          <div className="flex flex-col gap-1 border-t border-black/10 pt-3">
            <p className="text-sm text-black/50">Answer</p>
            <p className="text-xl break-words whitespace-pre-line">{card.back}</p>
          </div>
        )}
      </div>

      {session.revealed ? (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={saving}
            onClick={() => grade(false)}
            className="min-h-11 rounded-md border border-black/30 font-medium disabled:opacity-60"
          >
            Missed it
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => grade(true)}
            className="min-h-11 rounded-md bg-foreground font-medium text-background disabled:opacity-60"
          >
            Got it
          </button>
        </div>
      ) : (
        <button
          type="button"
          autoFocus
          onClick={() => setSession((s) => revealAnswer(s))}
          className="min-h-11 rounded-md bg-foreground font-medium text-background"
        >
          Show answer
        </button>
      )}

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
