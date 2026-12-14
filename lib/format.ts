/** "0 cards", "1 card", "12 cards". */
export function cardCountLabel(count: number): string {
  return count === 1 ? "1 card" : `${count} cards`;
}
