import { describe, expect, it } from "vitest";
import { validateDeckName } from "@/lib/validation";

describe("validateDeckName", () => {
  it('rejects an empty name with "Deck name is required"', () => {
    expect(validateDeckName("")).toEqual({
      ok: false,
      errors: { name: "Deck name is required" },
    });
  });

  it("treats a name made only of spaces as empty", () => {
    expect(validateDeckName("    ")).toEqual({
      ok: false,
      errors: { name: "Deck name is required" },
    });
  });

  it("trims spaces around the name", () => {
    expect(validateDeckName("  Biology  ")).toEqual({ ok: true, value: "Biology" });
  });

  it("accepts a name of exactly 80 characters", () => {
    const eighty = "a".repeat(80);
    expect(validateDeckName(eighty)).toEqual({ ok: true, value: eighty });
  });

  it('rejects an 81-character name with "Deck name must be 80 characters or fewer"', () => {
    expect(validateDeckName("a".repeat(81))).toEqual({
      ok: false,
      errors: { name: "Deck name must be 80 characters or fewer" },
    });
  });
});
