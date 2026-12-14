import { describe, expect, it } from "vitest";
import { cardCountLabel } from "@/lib/format";

describe("cardCountLabel", () => {
  it.each([
    [0, "0 cards"],
    [1, "1 card"],
    [12, "12 cards"],
  ])("shows %i as %s", (count, label) => {
    expect(cardCountLabel(count)).toBe(label);
  });
});
