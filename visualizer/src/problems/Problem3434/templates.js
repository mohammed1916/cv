// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a Kadane-style scan that tracks the best gain for each target value.

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'variation_of', pattern: 'keep the best running gain that ends at each position' },
  { number: 2402, title: 'Meeting Rooms III', relation: 'similar_to', pattern: 'track the best running value per state over a sweep' },
];

const CODE = `def max_frequency_after_one_add(nums, k):
    # Adding x to a block turns each v in it into k when x = k - v.
    best = 0
    for v in set(nums):
        if v == k:
            continue
        gain = 0
        cur = 0
        for val in nums:
            step = 1 if val == v else (-1 if val == k else 0)
            cur = max(step, cur + step)     # best block of gain ending here
            gain = max(gain, cur)
        best = max(best, nums.count(k) + gain)
    return best
`;

export const template = {
  category: 'Array',
  pattern: 'Best block with a running gain',
  templateName: 'kadane-block-gain',
  title: 'Maximum frequency after one block change',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target', text: 'Change the target value and rebuild the per-value gain.' },
    { name: 'Gain rule', text: 'Change the step values when a different value counts as a gain.' },
    { name: 'Block count', text: 'Allow more blocks by tracking a count of blocks in the scan.' },
  ],
  patterns: [
    { name: 'Running best block', text: 'Kadane keeps the best block that ends at each index.' },
    { name: 'Per-value pass', text: 'Each candidate value gets its own pass, which keeps the rule simple.' },
  ],
};
