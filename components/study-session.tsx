"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { answerCardAction } from "@/app/actions";
import { ANSWER_NOT_SAVED, CARD_GONE, CARD_NOT_FOUND } from "@/lib/forms";
import { BoxPips } from "@/components/box-pips";
import { Flashcard } from "@/components/flashcard";
import {
  currentCard,
  gradeCurrentCard,
  isFinished,
  restartSession,
  revealAnswer,
  startSession,
  type StudyCard,
} from "@/lib/study-session";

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
        setError(result?.error === CARD_NOT_FOUND ? CARD_GONE : ANSWER_NOT_SAVED);
        return;
      }
      // Keep the box the server actually saved (it wins over a local guess).
      setSession((s) => gradeCurrentCard(s, correct, result.box));
    });
  }

  if (!card || isFinished(session)) {
    return (
      <section className="paper-card rise flex flex-col items-start gap-5 p-6 sm:p-10">
        <p className="text-xs font-bold tracking-[0.18em] text-ink-soft uppercase">{deckName}</p>
        <h1 className="font-display text-4xl font-semibold">Session complete</h1>
        <p className="text-lg">
          You got <strong className="text-accent">{session.got}</strong> of {session.got + session.missed}.
          {" "}Missed: <strong>{session.missed}</strong>.
        </p>
        <p className="text-ink-soft">Missed cards are back in box 1, so they come first next time.</p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <button type="button" autoFocus onClick={() => setSession((s) => restartSession(s))} className="btn btn-primary">
            Study again
          </button>
          <Link href={`/decks/${deckId}`} className="btn btn-quiet">
            Back to deck
          </Link>
        </div>
      </section>
    );
  }

  const position = session.position + 1;
  const total = session.order.length;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <Link href={`/decks/${deckId}`} className="min-w-0 truncate font-semibold text-ink-soft hover:text-ink">
            ← {deckName}
          </Link>
          <BoxPips box={card.box} />
        </div>
        <div className="flex items-center gap-3 text-sm text-ink-soft">
          <span className="shrink-0 font-semibold">
            {position} of {total}
          </span>
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-line" aria-hidden="true">
            <span className="block h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${(session.position / total) * 100}%` }} />
          </span>
        </div>
      </div>

      <Flashcard key={card.id} front={card.front} back={card.back} revealed={session.revealed} />

      {/* On phones the buttons sit in a bar at the bottom, within thumb reach. */}
      <div className="sticky bottom-0 -mx-4 flex flex-col gap-2 bg-paper/90 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur sm:static sm:mx-0 sm:bg-transparent sm:p-0">
        {session.revealed ? (
          <div className="grid grid-cols-2 gap-3">
            <button type="button" disabled={saving} onClick={() => grade(false)} className="btn btn-quiet min-h-14 text-lg">
              <span aria-hidden="true">↺</span> Missed it
            </button>
            <button type="button" disabled={saving} onClick={() => grade(true)} className="btn btn-primary min-h-14 text-lg">
              <span aria-hidden="true">✓</span> Got it
            </button>
          </div>
        ) : (
          <button type="button" autoFocus onClick={() => setSession((s) => revealAnswer(s))} className="btn btn-primary min-h-14 text-lg">
            Show answer
          </button>
        )}
        {error && (
          <p role="alert" className="text-center text-sm font-semibold text-accent-deep">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
