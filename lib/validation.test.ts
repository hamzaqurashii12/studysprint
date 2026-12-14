import { describe, expect, it } from "vitest";
import { validateCard, validateDeckName } from "@/lib/validation";

describe("validateCard", () => {
  it('rejects a card with an empty front with "Front is required"', () => {
    expect(validateCard({ front: "", back: "Mitochondria" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it("rejects a card with a 201-character back", () => {
    expect(validateCard({ front: "Powerhouse of the cell?", back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });

  it('rejects an empty back with "Back is required"', () => {
    expect(validateCard({ front: "What is ATP?", back: "" })).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("rejects a 201-character front", () => {
    expect(validateCard({ front: "f".repeat(201), back: "Answer" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });

  it("accepts exactly 200 characters on each side", () => {
    const card = { front: "f".repeat(200), back: "b".repeat(200) };
    expect(validateCard(card)).toEqual({ ok: true, value: card });
  });

  it("reports both problems at once when both sides are blank", () => {
    expect(validateCard({ front: "   ", back: "" })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });

  it("trims spaces and line breaks around both sides", () => {
    expect(validateCard({ front: "  What is ATP?  ", back: "\nEnergy currency\n" })).toEqual({
      ok: true,
      value: { front: "What is ATP?", back: "Energy currency" },
    });
  });

  it("counts a line break as one character even when the browser sends it as \\r\\n", () => {
    // Forms submit textarea line breaks as "\r\n"; the on-screen counter sees "\n".
    const front = "a".repeat(198) + "\r\n" + "b"; // 200 characters on screen
    expect(validateCard({ front, back: "ok" })).toEqual({
      ok: true,
      value: { front: "a".repeat(198) + "\n" + "b", back: "ok" },
    });
  });

  it("counts an emoji as one character, like the database does", () => {
    expect(validateCard({ front: "😀".repeat(200), back: "ok" }).ok).toBe(true);
    expect(validateCard({ front: "😀".repeat(201), back: "ok" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });
});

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
