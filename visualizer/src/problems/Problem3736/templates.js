// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template raises every value to the largest one: the cost is the total gap between the maximum and each value.

const SIMILAR = [
  { number: 453, title: 'Minimum Moves to Equal Array Elements', relation: 'similar_to', pattern: 'the cost of equalizing is a sum of gaps to a target' },
  { number: 462, title: 'Minimum Moves to Equal Array Elements II', relation: 'similar_to', pattern: 'equalize by the gap to a chosen target value' },
];

const CODE = `def min_moves_to_equal(nums):
    top = max(nums)
    return sum(top - x for x in nums)    # each value pays its gap to the maximum
`;

export const template = {
  category: 'Arrays',
  pattern: 'Gap to the maximum',
  templateName: 'gap-to-maximum-sum',
  title: 'Minimum moves to equal array elements III',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target', text: 'Change the target to the median when moves can go up or down.' },
    { name: 'Weight', text: 'Weight each gap when the moves have different costs.' },
  ],
  patterns: [
    { name: 'Target by extreme', text: 'Choosing the largest value as the target makes every gap non-negative.' },
    { name: 'Sum of gaps', text: 'The total cost is the sum of the gaps, computed in one pass.' },
  ],
};
