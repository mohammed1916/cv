// Alternate method: parity argument. With an even number of piles, the piles at even indices and
// the piles at odd indices are two complete choices for the first player. The total is odd, so the
// two sums differ, and the first player takes the larger side.
export const alternate = {
  id: 'parity',
  method: 'Parity argument',
  time: 'O(n)',
  space: 'O(1)',
  summary: 'Sum the even-indexed piles and the odd-indexed piles. The total is odd, so one side is strictly larger. Alice can take that side every turn, so she always wins.',
  python: `def stone_game(piles):
    even = sum(piles[0::2])
    odd = sum(piles[1::2])
    return even > odd or odd > even`,
};

export function solveAlternate(piles) {
  const even = piles.filter((_, i) => i % 2 === 0).reduce((a, b) => a + b, 0);
  const odd = piles.filter((_, i) => i % 2 === 1).reduce((a, b) => a + b, 0);
  return even > odd || odd > even;
}
