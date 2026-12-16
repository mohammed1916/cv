// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Use prefix counts per value, then the smallest gap is between neighbouring present values.

const SIMILAR = [
  { number: 1200, title: 'Minimum Absolute Difference', relation: 'similar_to', pattern: 'sort then compare neighbours' },
  { number: 530, title: 'Minimum Absolute Difference in BST', relation: 'similar_to', pattern: 'sorted order gives the closest pair' },
  { number: 1984, title: 'Minimum Difference Between Highest and Lowest of K Scores', relation: 'similar_to', pattern: 'sorted neighbours in a window' },
];

const CODE = `prefix[v][i] = how many of the first i numbers equal v
for l, r in queries:
    present = [v for v in values if prefix[v][r + 1] - prefix[v][l] > 0]
    best = min(b - a for a, b in zip(present, present[1:]))
`;

export const template = {
  category: 'Array',
  pattern: 'Prefix counts per value',
  templateName: 'prefix-counts-min-gap',
  title: 'Minimum Absolute Difference Queries',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Value range', text: 'Small value ranges keep the prefix table small.' },
    { name: 'No pair', text: 'A query with one distinct value returns -1 by rule.' },
    { name: 'Query count', text: 'Many queries favour the table; few queries could scan.' },
  ],
  patterns: [
    { name: 'Prefix counts', text: 'Count of a value in any range is a difference of prefix sums.' },
    { name: 'Sorted neighbours', text: 'The smallest gap is always between neighbours in sorted order.' },
    { name: 'Query sweep', text: 'Each query reads only the values it contains.' },
  ],
};
