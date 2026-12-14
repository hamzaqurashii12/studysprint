// The Leitner rules, as pure functions (no database, no React), so they are
// easy to test. See "Leitner Rules (exact)" in the PRD.

export const MAX_BOX = 5;

/** Box 1 holds the cards you know least, box 5 the cards you know best. */
export type Box = 1 | 2 | 3 | 4 | 5;

/** Got it: up one box, at most box 5. Missed it: back to box 1. */
export function nextBox(box: Box, correct: boolean): Box {
  if (!correct) return 1;
  return Math.min(box + 1, MAX_BOX) as Box;
}

type Studyable = { id: string; box: number; createdAt: string };

/**
 * The order a study session shows cards in: lowest box first, then oldest
 * first within a box, then by id so the same cards always give the same order.
 */
export function studyOrder<T extends Studyable>(cards: readonly T[]): T[] {
  return [...cards].sort(
    (a, b) =>
      a.box - b.box ||
      Date.parse(a.createdAt) - Date.parse(b.createdAt) ||
      a.id.localeCompare(b.id),
  );
}

/** How many cards sit in each box: [box 1, box 2, box 3, box 4, box 5]. */
export function countByBox(cards: readonly { box: Box }[]): number[] {
  const counts = Array<number>(MAX_BOX).fill(0);
  for (const card of cards) counts[card.box - 1] += 1;
  return counts;
}

/** The card to show next, or null when there are none. */
export function pickNextCard<T extends Studyable>(cards: readonly T[]): T | null {
  return studyOrder(cards)[0] ?? null;
}
