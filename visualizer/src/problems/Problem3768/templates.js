// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template slides a fixed-length window and counts inversions inside each window.

const SIMILAR = [
  { number: 315, title: 'Count of Smaller Numbers After Self', relation: 'similar_to', pattern: 'count smaller values with a Fenwick tree over compressed values' },
  { number: 239, title: 'Sliding Window Maximum', relation: 'similar_to', pattern: 'fixed-length window updated one element at a time' },
];

const CODE = `def min_inversions_fixed_window(nums, k):
    best = float("inf")
    for start in range(len(nums) - k + 1):
        window = nums[start:start + k]
        inv = sum(1 for i in range(k) for j in range(i + 1, k) if window[i] > window[j])
        best = min(best, inv)
    return best
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Fixed window with inversion count',
  templateName: 'fixed-window-inversions',
  title: 'Minimum inversion count in subarrays of fixed length',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window update', text: 'Remove the outgoing value and add the incoming value, updating the count by their smaller and larger neighbours.' },
    { name: 'Counting structure', text: 'A Fenwick tree over compressed values gives each update in logarithmic time.' },
  ],
  patterns: [
    { name: 'Slide the window', text: 'Each slide changes only one value, so the inversion count changes by a local amount.' },
    { name: 'Compress values', text: 'Ranking the values first keeps the Fenwick tree small.' },
  ],
};
