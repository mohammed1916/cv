// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template computes the cost of each peak position and takes the cheapest set of K peaks with a greedy choice.

const SIMILAR = [
  { number: 2155, title: 'All Divisions With the Highest Score of a Binary Array', relation: 'similar_to', pattern: 'per-position costs, then choose the cheapest set' },
];

const CODE = `def min_ops_k_peaks(nums, k):
    n = len(nums)
    cost = []
    for i in range(1, n - 1):
        cost.append(max(0, max(nums[i - 1], nums[i + 1]) + 1 - nums[i]))
    cost.sort()
    return sum(cost[:k])
`;

export const template = {
  category: 'Greedy',
  pattern: 'Cheapest K positions',
  templateName: 'cheapest-k-positions',
  title: 'Minimum operations to achieve at least K peaks',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Peak rule', text: 'Change the cost of a peak to the rule in the statement.' },
    { name: 'Adjacent peaks', text: 'If two peaks cannot be adjacent, skip the neighbour of each chosen peak.' },
  ],
  patterns: [
    { name: 'Per-position cost', text: 'Each position has its own cost to become a peak.' },
    { name: 'Sort and take', text: 'The cheapest K costs give the minimum total when positions do not interact.' },
  ],
};
