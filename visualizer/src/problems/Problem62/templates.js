// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the grid-count dynamic programme: each cell's count is the sum of the counts from the cells that can reach it.

const SIMILAR = [
  { number: 63, title: 'Unique Paths II', relation: 'variation_of', pattern: 'the same grid walk, but some cells are blocked and contribute zero routes' },
  { number: 64, title: 'Minimum Path Sum', relation: 'similar_to', pattern: 'the same right-or-down grid walk, with a min over the two predecessors instead of a sum' },
  { number: 118, title: "Pascal's Triangle", relation: 'similar_to', pattern: 'each entry is built from the two entries above it, the same look-back recurrence' },
];

const CODE = `def unique_paths(m, n):
    dp = [1] * n
    for _ in range(1, m):
        for c in range(1, n):
            dp[c] += dp[c - 1]
    return dp[n - 1]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Grid count by summing predecessors',
  templateName: 'grid-path-count-dp',
  title: 'Unique paths',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Blocked cells', text: 'Set a blocked cell to zero before it is read, so no route passes through it and its neighbours inherit nothing from it.' },
    { name: 'Cost instead of count', text: 'Replace the sum with a minimum or maximum over the two predecessors, and add the current cell value, to optimise a path cost.' },
    { name: 'Move set', text: 'Add more allowed directions only when the processing order still guarantees each predecessor is final before it is read.' },
  ],
  patterns: [
    { name: 'Edge cells are base cases', text: 'The first row and first column have exactly one way to reach each cell, so they start from a known value.' },
    { name: 'Read only finished predecessors', text: 'Filling rows top to bottom and columns left to right means the cell above and the cell to the left are already final when used.' },
    { name: 'Keep one row when possible', text: 'Each row depends only on the row above, so a single array updated in place saves memory without changing the result.' },
  ],
};
