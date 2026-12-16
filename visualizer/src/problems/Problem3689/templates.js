// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template notes that a subarray's range never exceeds the whole array's range, so the best choice is the largest allowed repeat.

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'a best run over the array, found in one pass' },
  { number: 2081, title: 'Sum of k-Mirror Numbers', relation: 'similar_to', pattern: 'choose the largest candidate under a bound' },
];

const CODE = `def max_total_subarray_value(nums, k):
    # the value of a subarray is at most the range of the whole array,
    # so the best choice takes the full array as many times as allowed
    if not nums:
        return 0
    spread = max(nums) - min(nums)
    return spread * k
`;

export const template = {
  category: 'Math',
  pattern: 'Bound by the whole array',
  templateName: 'bound-by-full-range',
  title: 'Maximum total subarray value I',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Value rule', text: 'Change the value formula when a subarray is scored differently.' },
    { name: 'Count', text: 'Change the number of picks when the limit is a different count.' },
  ],
  patterns: [
    { name: 'Upper bound', text: 'No subarray can beat the full range, so the bound is the answer.' },
    { name: 'Repeat the best', text: 'Repeating the best choice fills the allowed number of picks.' },
  ],
};
