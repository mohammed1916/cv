// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a two-state DP: track the longest non-decreasing subarray that ends with each source choice.

const SIMILAR = [
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'similar_to', pattern: 'DP over the best run ending at each index' },
  { number: 674, title: 'Longest Continuous Increasing Subsequence', relation: 'similar_to', pattern: 'extend a run while order holds' },
];

const CODE = `def max_non_decreasing_length(nums1, nums2):
    best = 1
    take1 = take2 = 1          # best run ending at i that takes from nums1 or nums2
    for i in range(1, len(nums1)):
        new1 = new2 = 1
        if nums1[i] >= nums1[i - 1]:
            new1 = max(new1, take1 + 1)
        if nums1[i] >= nums2[i - 1]:
            new1 = max(new1, take2 + 1)
        if nums2[i] >= nums1[i - 1]:
            new2 = max(new2, take1 + 1)
        if nums2[i] >= nums2[i - 1]:
            new2 = max(new2, take2 + 1)
        take1, take2 = new1, new2
        best = max(best, take1, take2)
    return best
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Two-state run DP',
  templateName: 'two-source-run-dp',
  title: 'Longest non-decreasing subarray from two arrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Sources', text: 'Add more source arrays by adding one state per source.' },
    { name: 'Order rule', text: 'Change the comparison to strictly increasing.' },
  ],
  patterns: [
    { name: 'State per source', text: 'Track the best run for each choice at the current index.' },
    { name: 'Switch sources', text: 'A run may continue from the other source when the values allow.' },
  ],
};
