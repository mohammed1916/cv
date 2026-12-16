// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Keep a max heap per row, then take the largest value from each row in every round.

const CODE = `heaps = [heapify([-x for x in row]) for row in grid]
total = 0
for _ in range(len(grid[0])):
    best = 0
    for h in heaps:
        best = max(best, -heappop(h))
    total += best
return total
`;

const SIMILAR = [
  { number: 2679, title: 'Sum in a Matrix', relation: 'variation_of', pattern: 'remove the largest of each row and score the round maximum' },
  { number: 1046, title: 'Last Stone Weight', relation: 'similar_to', pattern: 'repeated largest picks with a heap' },
];

export const template = {
  category: 'Array',
  pattern: 'Max heaps per row, then column maxima',
  templateName: 'row-heaps-column-max',
  title: 'Delete Greatest Value in Each Row',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Rounds', text: 'Each round removes one value per row.' },
    { name: 'Ties', text: 'Equal maxima in a round count once per the rule.' },
    { name: 'Rectangular grid', text: 'Every row has the same length.' },
  ],
  patterns: [
    { name: 'Max heaps', text: 'Negated values turn Python’s min heap into a max heap.' },
    { name: 'Round maxima', text: 'Each round takes the largest value of every row.' },
    { name: 'Column count', text: 'The number of rounds equals the row length.' },
  ],
};
