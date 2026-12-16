// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sliding window of fixed length: track the smallest window sum that stays positive.

export const template = {
  category: 'Sliding Window',
  pattern: 'Smallest positive window sum',
  templateName: 'window-min-positive-sum',
  title: 'Minimum positive sum subarray',
  similarProblems: [
    { number: 209, title: 'Minimum Size Subarray Sum', relation: 'similar_to', pattern: 'shrink a window while the sum meets a bound' },
    { number: 643, title: 'Maximum Average Subarray I', relation: 'similar_to', pattern: 'a fixed-length window over the array' },
  ],
  code: `def min_positive_sum(nums, lo, hi):
    best = None
    for length in range(lo, hi + 1):
        for start in range(len(nums) - length + 1):
            s = sum(nums[start:start + length])
            if s > 0 and (best is None or s < best):
                best = s
    return best if best is not None else -1
`,
  commonChanges: [
    { name: 'Length range', text: 'Change the allowed lengths; the window sum test stays.' },
  ],
  patterns: [
    { name: 'Window sums', text: 'Compare each allowed window sum against the best positive value.' },
  ],
};
