// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template moves every element toward a common target value and counts the total cost.

const SIMILAR = [
  { number: 453, title: 'Minimum Moves to Equal Array Elements', relation: 'similar_to', pattern: 'equalize values by moving toward a shared target' },
  { number: 462, title: 'Minimum Moves to Equal Array Elements II', relation: 'similar_to', pattern: 'the median minimises total absolute distance' },
];

const CODE = `def min_operations_equalize(nums, target):
    cost = 0
    for x in nums:
        cost += abs(x - target)       # one unit of work per step toward the target
    return cost
`;

export const template = {
  category: 'Greedy',
  pattern: 'Move toward a shared target',
  templateName: 'equalize-to-target',
  title: 'Minimum operations to equalize subarrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target choice', text: 'Use the median when the cost is absolute difference; use the mean style target for squared cost.' },
    { name: 'Subarray scope', text: 'Apply the cost per subarray with a prefix sum for each window.' },
  ],
  patterns: [
    { name: 'Median target', text: 'For absolute differences, the best shared value is a median.' },
    { name: 'Prefix cost', text: 'Prefix sums give the cost of any subarray after one pass.' },
  ],
};
