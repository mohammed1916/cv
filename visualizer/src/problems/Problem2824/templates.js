// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sorted two-pointer count: after sorting, each left index counts the right indices that keep the sum below target.

const SIMILAR = [
  { number: 1099, title: 'Two Sum Less Than K', relation: 'variation_of', pattern: 'sort, then move two pointers to count sums under a limit' },
  { number: 167, title: 'Two Sum II - Input Array Is Sorted', relation: 'similar_to', pattern: 'two pointers on a sorted array' },
];

const CODE = `def count_pairs(nums, target):
    nums = sorted(nums)
    lo, hi = 0, len(nums) - 1
    count = 0
    while lo < hi:
        if nums[lo] + nums[hi] < target:
            count += hi - lo          # every index between lo and hi pairs with lo
            lo += 1
        else:
            hi -= 1
    return count
`;

export const template = {
  category: 'Two Pointers',
  pattern: 'Sorted pair count',
  templateName: 'sorted-two-pointer-count',
  title: 'Count pairs whose sum is less than target',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Comparison', text: 'Change the comparison to greater than or equal to a target.' },
    { name: 'Distinct pairs', text: 'Skip equal values when the pairs must be distinct values.' },
  ],
  patterns: [
    { name: 'Sort then move pointers', text: 'Sorting lets one step decide many pairs at once.' },
    { name: 'Count in bulk', text: 'When a pair works, all indices between the pointers also work.' },
  ],
};
