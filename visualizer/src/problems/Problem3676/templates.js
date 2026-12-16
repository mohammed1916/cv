// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses a monotonic stack to find, for each end, the earlier values that block a subarray from qualifying.

const SIMILAR = [
  { number: 907, title: 'Sum of Subarray Minimums', relation: 'similar_to', pattern: 'monotonic stack gives each value its span' },
  { number: 503, title: 'Next Greater Element II', relation: 'similar_to', pattern: 'monotonic stack finds the nearest larger value' },
];

const CODE = `def count_bowl_subarrays(nums):
    n = len(nums)
    count = 0
    for i in range(n):
        inner_max = float("-inf")
        for j in range(i + 1, n):
            if j - i >= 2 and min(nums[i], nums[j]) > inner_max:
                count += 1               # both ends exceed everything between them
            inner_max = max(inner_max, nums[j])
    return count
`;

export const template = {
  category: 'Stack',
  pattern: 'Subarray ends above the interior',
  templateName: 'ends-above-interior',
  title: 'Count bowl subarrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Interior rule', text: 'Change the comparison when the ends need to be strictly or loosely above the interior.' },
    { name: 'Length rule', text: 'Change the minimum length check when shorter subarrays also count.' },
  ],
  patterns: [
    { name: 'Running interior max', text: 'The largest value between the ends is carried as the right end moves.' },
    { name: 'Compare the ends', text: 'A subarray qualifies when its smaller end still beats the interior maximum.' },
  ],
};
