// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sorted adjacent gap: after sorting, the smallest partition value is the least gap between neighbours.

const SIMILAR = [
  { number: 910, title: 'Smallest Range II', relation: 'similar_to', pattern: 'sort, then compare neighbouring gaps' },
  { number: 532, title: 'K-diff Pairs in an Array', relation: 'similar_to', pattern: 'sorted neighbours give the closest pairs' },
];

const CODE = `def find_value_of_partition(nums):
    nums = sorted(nums)
    best = float("inf")
    for i in range(1, len(nums)):
        best = min(best, nums[i] - nums[i - 1])   # a split between neighbours costs their gap
    return best
`;

export const template = {
  category: 'Sorting',
  pattern: 'Smallest adjacent gap',
  templateName: 'sorted-adjacent-gap',
  title: 'Find the value of the partition',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cost', text: 'Change the cost of a split when it is not the gap.' },
    { name: 'Groups', text: 'Split into more groups by checking a wider window.' },
  ],
  patterns: [
    { name: 'Sort first', text: 'After sorting, the closest pair is always neighbours.' },
    { name: 'Compare neighbours', text: 'One pass over adjacent pairs finds the best split.' },
  ],
};
