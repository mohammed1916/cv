// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Rewriting the balance rule as nums[i] - i non-decreasing turns the problem into a best-chain dynamic program.

const SIMILAR = [
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'similar_to', pattern: 'best chain ending at each value' },
  { number: 673, title: 'Number of Longest Increasing Subsequence', relation: 'similar_to', pattern: 'best chain per value' },
  { number: 1964, title: 'Find the Longest Valid Obstacle Course at Each Position', relation: 'similar_to', pattern: 'best chain with a sorted structure' },
];

const CODE = `# rewrite the balance rule as nums[i] - i non-decreasing
keys = [nums[i] - i for i in range(n)]
best_at = fenwick_prefix_max(compress(keys))
for i in range(n):
    best = max(nums[i], nums[i] + best_at.query(keys[i]))
    best_at.update(keys[i], best)
return max(best_at.all_values())
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Best chain with a Fenwick tree',
  templateName: 'best-chain-fenwick',
  title: 'Maximum Balanced Subsequence Sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Balance rule', text: 'The rule becomes a comparison on nums[i] - i.' },
    { name: 'Size', text: 'Coordinate compression keeps the tree small.' },
    { name: 'Negative values', text: 'A single negative element can still be the answer.' },
  ],
  patterns: [
    { name: 'Transformed key', text: 'Subtract the index to turn the rule into an order.' },
    { name: 'Best chain', text: 'Each index extends the best earlier chain.' },
    { name: 'Prefix max', text: 'A Fenwick tree answers the prefix maximum.' },
  ],
};
