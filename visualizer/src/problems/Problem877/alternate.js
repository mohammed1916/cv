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

export const phases = [
  { id: 'start', label: 'Split', description: 'Two choices cover the row: every even index, or every odd index.' },
  { id: 'sums', label: 'Sum each side', description: 'Add the piles on each side.' },
  { id: 'decide', label: 'Compare', description: 'The total is odd, so the two sums differ; the larger side wins.' },
  { id: 'done', label: 'Answer', description: 'The first player can take the larger side every turn.' },
];

export function trace(piles) {
  const even = piles.filter((_, i) => i % 2 === 0).reduce((a, b) => a + b, 0);
  const odd = piles.filter((_, i) => i % 2 === 1).reduce((a, b) => a + b, 0);
  const result = even > odd || odd > even;
  return {
    result,
    frames: [
      { phase: 'start', message: `${piles.length} piles: even indices and odd indices are the two choices.` },
      { phase: 'sums', even, odd, message: `Even-index sum ${even}, odd-index sum ${odd}.` },
      { phase: 'decide', even, odd, message: even > odd ? 'Even side is larger: take it.' : 'Odd side is larger: take it.' },
      { phase: 'done', result, message: 'The first player wins.' },
    ],
  };
}

export function solveAlternate(piles) {
  return trace(piles).result;
}
