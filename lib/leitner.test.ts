import { describe, expect, it } from "vitest";
import { countByBox, nextBox, pickNextCard, studyOrder, type Box } from "@/lib/leitner";

/** A card created `minute` minutes after 09:00 on 1 Jan 2026. */
const card = (id: string, box: Box, minute = 0) => ({
  id,
  box,
  createdAt: `2026-01-01T09:${String(minute).padStart(2, "0")}:00.000Z`,
});

describe("nextBox", () => {
  it("A card in box 2 answered correctly moves to box 3", () => {
    expect(nextBox(2, true)).toBe(3);
  });

  it("A card in box 5 answered correctly stays in box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it("A card in box 4 answered wrong goes to box 1", () => {
    expect(nextBox(4, false)).toBe(1);
  });

  it.each([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 5],
  ] as const)("Got it on box %i gives box %i", (box, expected) => {
    expect(nextBox(box, true)).toBe(expected);
  });

  it.each([1, 2, 3, 4, 5] as const)("Missed it on box %i gives box 1", (box) => {
    expect(nextBox(box, false)).toBe(1);
  });
});

describe("pickNextCard", () => {
  it("Given cards in boxes 3, 1, 2, the next card is the box-1 card", () => {
    const cards = [card("in-box-3", 3), card("in-box-1", 1), card("in-box-2", 2)];
    expect(pickNextCard(cards)?.id).toBe("in-box-1");
  });

  it("picks the oldest card when several share the lowest box", () => {
    const cards = [card("newer", 1, 30), card("older", 1, 5), card("box-2", 2, 0)];
    expect(pickNextCard(cards)?.id).toBe("older");
  });

  it("returns null when there are no cards", () => {
    expect(pickNextCard([])).toBeNull();
  });
});

describe("countByBox", () => {
  it("counts how many cards sit in each of boxes 1 to 5", () => {
    const boxes: Box[] = [1, 1, 3, 5, 2, 1];
    expect(countByBox(boxes.map((box) => ({ box })))).toEqual([3, 1, 1, 0, 1]);
  });

  it("gives five zeros for a deck with no cards", () => {
    expect(countByBox([])).toEqual([0, 0, 0, 0, 0]);
  });
});

describe("studyOrder", () => {
  it("orders lowest box first, then oldest first within a box", () => {
    const cards = [card("b3", 3, 0), card("b1-new", 1, 9), card("b2", 2, 1), card("b1-old", 1, 2)];
    expect(studyOrder(cards).map((c) => c.id)).toEqual(["b1-old", "b1-new", "b2", "b3"]);
  });
});
