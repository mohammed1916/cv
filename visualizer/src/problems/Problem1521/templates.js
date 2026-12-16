// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Answer range AND queries in constant time with a sparse table, then search each left end.

const SIMILAR = [
  { number: 2411, title: 'Smallest Subarrays With Maximum Bitwise OR', relation: 'similar_to', pattern: 'bitwise OR over ranges changes only a few times' },
  { number: 201, title: 'Bitwise AND of Numbers Range', relation: 'similar_to', pattern: 'AND of a range keeps only shared bits' },
  { number: 239, title: 'Sliding Window Maximum', relation: 'similar_to', pattern: 'range queries answered with a monotone structure' },
];

const CODE = `sparse = build_and_table(arr)        # sparse[k][i] = AND of arr[i : i + 2**k]
best = inf
for left in range(len(arr)):
    lo, hi = left, len(arr) - 1          # binary search the right end
    best = min(best, abs(range_and(sparse, left, hi) - target))
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Range AND with a sparse table',
  templateName: 'range-and-sparse-table',
  title: 'Find a Value of a Mysterious Function Closest to Target',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Query count', text: 'Many queries on a static array favour a table built once.' },
    { name: 'Target bounds', text: 'If the target exceeds every value, the answer is the largest AND.' },
    { name: 'Bit width', text: 'Limit the table to the bit width of the values.' },
  ],
  patterns: [
    { name: 'AND only shrinks', text: 'Extending a range can only clear bits, so AND is monotone in the right end.' },
    { name: 'Sparse table', text: 'Any range AND is two overlapping power-of-two blocks.' },
    { name: 'Binary search', text: 'Monotone values let each left end search for the closest right end.' },
  ],
};
