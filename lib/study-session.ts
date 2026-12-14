import { nextBox, studyOrder, type Box } from "@/lib/leitner";
import type { Card } from "@/lib/types";

// One study session as plain data: a single pass over a deck, lowest box first,
// every card shown once. Pure functions, so the study page logic is testable.

/** A card as the study page needs it (the deck id isn't needed there). */
export type StudyCard = Omit<Card, "deckId">;

export type StudySession = {
  /** Every card in the deck, with its latest box. */
  cards: StudyCard[];
  /** Card ids in the order this session shows them, fixed when it starts. */
  order: string[];
  /** Index in `order` of the card on screen (equals order.length when done). */
  position: number;
  /** Whether the answer (back) of the current card is showing. */
  revealed: boolean;
  got: number;
  missed: number;
};

export function startSession(cards: StudyCard[]): StudySession {
  return {
    cards,
    order: studyOrder(cards).map((card) => card.id),
    position: 0,
    revealed: false,
    got: 0,
    missed: 0,
  };
}

export function currentCard(session: StudySession): StudyCard | null {
  const id = session.order[session.position];
  return session.cards.find((card) => card.id === id) ?? null;
}

export function isFinished(session: StudySession): boolean {
  return session.position >= session.order.length;
}

export function revealAnswer(session: StudySession): StudySession {
  return isFinished(session) ? session : { ...session, revealed: true };
}

/**
 * Grades the card on screen and moves on. Ignored until the answer has been
 * revealed, so students see the back before they judge themselves.
 * `savedBox` is the box the server actually stored; it wins over the local guess.
 */
export function gradeCurrentCard(session: StudySession, correct: boolean, savedBox?: Box): StudySession {
  const card = currentCard(session);
  if (!card || !session.revealed) return session;
  const box = savedBox ?? nextBox(card.box, correct);

  return {
    ...session,
    cards: session.cards.map((c) => (c.id === card.id ? { ...c, box } : c)),
    position: session.position + 1,
    revealed: false,
    got: session.got + (correct ? 1 : 0),
    missed: session.missed + (correct ? 0 : 1),
  };
}

/** "Study again": a fresh pass over the same cards, using their updated boxes. */
export function restartSession(session: StudySession): StudySession {
  return startSession(session.cards);
}
