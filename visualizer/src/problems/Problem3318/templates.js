// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sliding window with a frequency count: for each window, keep the top x values by frequency and sum them.

export const template = {
  category: 'Sliding Window',
  pattern: 'Top frequencies in each window',
  templateName: 'window-top-frequency-sum',
  title: 'Find X-sum of all k-long subarrays',
  similarProblems: [
    { number: 239, title: 'Sliding Window Maximum', relation: 'similar_to', pattern: 'slide a fixed-size window and maintain a summary' },
    { number: 347, title: 'Top K Frequent Elements', relation: 'similar_to', pattern: 'rank values by frequency' },
  ],
  code: `from collections import Counter

def x_sums(nums, k, x):
    out = []
    for start in range(len(nums) - k + 1):
        window = nums[start:start + k]
        freq = Counter(window)
        # keep the x most frequent values, ties going to the larger value
        top = sorted(freq.items(), key=lambda p: (-p[1], -p[0]))[:x]
        keep = {v for v, _ in top}
        out.append(sum(v for v in window if v in keep))
    return out
`,
  commonChanges: [
    { name: 'Window size', text: 'Change k; the frequency count per window stays the same.' },
    { name: 'Tie rule', text: 'Change the sort key when ties should go to the smaller value.' },
  ],
  patterns: [
    { name: 'Window frequency', text: 'Update counts as the window slides, then select the top values.' },
  ],
};
