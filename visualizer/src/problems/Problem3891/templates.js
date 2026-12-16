// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses a DP over positions where each special index adds a cost to make it larger than its neighbours.

const SIMILAR = [
  { number: 2155, title: 'All Divisions With the Highest Score of a Binary Array', relation: 'similar_to', pattern: 'prefix costs over split points, then the cheapest choice' },
];

const CODE = `def min_increase_special(nums):
    n = len(nums)
    best = float("inf")
    for i in range(1, n - 1):
        cost = max(0, max(nums[i - 1], nums[i + 1]) + 1 - nums[i])
        best = min(best, cost)
    return 0 if best == float("inf") else best
`;

export const template = {
  category: 'Greedy',
  pattern: 'Cheapest raise per index',
  templateName: 'cheapest-raise-index',
  title: 'Minimum increase to maximize special indices',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Special rule', text: 'Change the special test to the neighbour rule in the statement.' },
    { name: 'Count', text: 'Choose several indices with a DP when the statement asks for more than one.' },
  ],
  patterns: [
    { name: 'Local cost', text: 'Making one index special costs only the raise it needs.' },
    { name: 'Cheapest index', text: 'The best single choice is the one with the least cost.' },
  ],
};
