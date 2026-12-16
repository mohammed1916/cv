// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template picks the median of the values as the shared level and sums the distances to it.

const SIMILAR = [
  { number: 462, title: 'Minimum Moves to Equal Array Elements II', relation: 'similar_to', pattern: 'move every value to the median with absolute distance' },
  { number: 2448, title: 'Minimum Cost to Make Array Equal', relation: 'similar_to', pattern: 'pick the target that minimises total movement' },
];

const CODE = `def min_moves_balance(nums):
    s = sorted(nums)
    mid = s[len(s) // 2]              # median minimises total absolute distance
    return sum(abs(x - mid) for x in s)
`;

export const template = {
  category: 'Greedy',
  pattern: 'Median target',
  templateName: 'median-target-cost',
  title: 'Minimum moves to balance a circular array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Circular flow', text: 'On a circle, use prefix sums of flows and choose the offset that minimises the total.' },
    { name: 'Cost type', text: 'Squared cost needs the mean instead of the median.' },
  ],
  patterns: [
    { name: 'Median minimises', text: 'Total absolute distance is smallest at a median value.' },
    { name: 'Offset search', text: 'On a circle, try each starting offset with prefix sums.' },
  ],
};
