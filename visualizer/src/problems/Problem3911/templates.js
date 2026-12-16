// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps the even values of the subarray in a sorted list and reads the k-th one for each query.

const SIMILAR = [
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'select the k-th value from a sorted collection' },
];

const CODE = `def kth_smallest_even(nums, lo, hi, k):
    evens = sorted(x for x in nums[lo:hi + 1] if x % 2 == 0)
    if k < 1 or k > len(evens):
        return -1
    return evens[k - 1]
`;

export const template = {
  category: 'Sorting',
  pattern: 'k-th value in a range',
  templateName: 'range-kth-select',
  title: 'K-th smallest remaining even integer in subarray queries',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Remaining rule', text: 'Change the filter to the values that remain after the statement operations.' },
    { name: 'Queries', text: 'For many queries, keep a sorted structure and update it as the range changes.' },
  ],
  patterns: [
    { name: 'Filter then sort', text: 'Keep the qualifying values, then read the k-th in sorted order.' },
    { name: 'Range query', text: 'The query window selects which values take part.' },
  ],
};
