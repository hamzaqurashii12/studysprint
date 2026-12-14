import { describe, expect, it } from "vitest";
import type { Box } from "@/lib/leitner";
import {
  currentCard,
  gradeCurrentCard,
  isFinished,
  restartSession,
  revealAnswer,
  startSession,
  type StudyCard,
} from "@/lib/study-session";

/** A card created `minute` minutes after 09:00 on 1 Jan 2026. */
const card = (id: string, box: Box, minute: number): StudyCard => ({
  id,
  front: `Question ${id}`,
  back: `Answer ${id}`,
  box,
  createdAt: `2026-01-01T09:${String(minute).padStart(2, "0")}:00.000Z`,
});

describe("study session", () => {
  it("starts with the lowest-box card, showing only its front", () => {
    const session = startSession([card("c3", 3, 0), card("c1", 1, 1), card("c2", 2, 2)]);

    expect(currentCard(session)?.id).toBe("c1");
    expect(session.revealed).toBe(false);
  });

  it("ignores a grade until the answer has been revealed", () => {
    const session = startSession([card("a", 1, 0)]);

    expect(gradeCurrentCard(session, true)).toBe(session);
  });

  it("shows every card once, then finishes with how many were got and missed", () => {
    let session = startSession([card("a", 1, 0), card("b", 1, 1), card("c", 2, 2)]);
    const shown: string[] = [];

    for (const correct of [true, false, true]) {
      shown.push(currentCard(session)?.id ?? "none");
      session = gradeCurrentCard(revealAnswer(session), correct);
    }

    expect(shown).toEqual(["a", "b", "c"]);
    expect(isFinished(session)).toBe(true);
    expect(currentCard(session)).toBeNull();
    expect({ got: session.got, missed: session.missed }).toEqual({ got: 2, missed: 1 });
  });

  it("keeps the box the server saved, even if it differs from the local guess", () => {
    // e.g. another tab already moved this card: the server's answer wins.
    let session = startSession([card("a", 2, 0)]);
    session = gradeCurrentCard(revealAnswer(session), true, 4);

    expect(session.cards[0].box).toBe(4);
  });

  it("studies again with the updated boxes, so a missed card comes first", () => {
    let session = startSession([card("a", 1, 0), card("b", 2, 1)]);
    session = gradeCurrentCard(revealAnswer(session), true); // a: box 1 -> 2
    session = gradeCurrentCard(revealAnswer(session), false); // b: box 2 -> 1

    const again = restartSession(session);

    expect(currentCard(again)?.id).toBe("b");
    expect(again.cards.map((c) => [c.id, c.box])).toEqual([
      ["a", 2],
      ["b", 1],
    ]);
    expect({ got: again.got, missed: again.missed }).toEqual({ got: 0, missed: 0 });
  });
});
