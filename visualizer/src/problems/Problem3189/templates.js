// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sort the rook rows and columns separately; the i-th rook row goes to row i, and the same for columns.

const SIMILAR = [
  { number: 2433, title: 'Find The Original Array of Prefix Xor', relation: 'similar_to', pattern: 'pair values by position' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'match values with a rule' },
  { number: 1561, title: 'Maximum Number of Coins You Can Get', relation: 'similar_to', pattern: 'greedy pairing after sorting' },
];

const CODE = `rows = sorted(r for r, c in rooks)
cols = sorted(c for r, c in rooks)
moves = 0
for i, (r, c) in enumerate(zip(rows, cols)):
    moves += abs(r - i) + abs(c - i)
return moves
`;

export const template = {
  category: 'Array',
  pattern: 'Sort rook rows and columns separately',
  templateName: 'sorted-rook-matching',
  title: 'Minimum Moves to Get a Peaceful Board',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Rook count', text: 'Each rook moves to a target row and column.' },
    { name: 'Already sorted', text: 'Zero moves when positions already match.' },
    { name: 'Separate axes', text: 'Rows and columns are matched independently.' },
  ],
  patterns: [
    { name: 'Sort each axis', text: 'The i-th rook row and column go to the i-th target.' },
    { name: 'Independent moves', text: 'A row move and a column move add up.' },
    { name: 'Matching by rank', text: 'Rank matching is optimal for a sum of distances.' },
  ],
};
