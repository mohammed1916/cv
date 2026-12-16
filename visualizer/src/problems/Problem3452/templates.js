// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a neighbor comparison: an index counts when it beats the values k steps away on each side.

const SIMILAR = [
  { number: 1800, title: 'Maximum Ascending Subarray Sum', relation: 'similar_to', pattern: 'compare each value with its neighbour' },
  { number: 2908, title: 'Minimum Sum of Mountain Triplets I', relation: 'similar_to', pattern: 'check each index against values on both sides' },
];

const CODE = `def sum_good_numbers(nums, k):
    total = 0
    n = len(nums)
    for i in range(n):
        ok = True
        if i - k >= 0 and nums[i - k] >= nums[i]:
            ok = False
        if i + k < n and nums[i + k] >= nums[i]:
            ok = False
        if ok:
            total += nums[i]
    return total
`;

export const template = {
  category: 'Array',
  pattern: 'Compare with fixed-distance neighbours',
  templateName: 'fixed-distance-neighbours',
  title: 'Sum of values that beat their fixed-distance neighbours',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Distance', text: 'Change k to check a wider or narrower neighbourhood.' },
    { name: 'Comparison', text: 'Change the comparison when ties should count or be excluded.' },
    { name: 'Edges', text: 'Missing neighbours are skipped, so the boundary checks decide the result.' },
  ],
  patterns: [
    { name: 'Bounded checks', text: 'Each index checks only the neighbours that exist.' },
    { name: 'One pass', text: 'A single scan with two boundary checks keeps the work linear.' },
  ],
};
