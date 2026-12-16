// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template for the median-by-balance pattern.

const CODE = `def count_median_k(nums, k):
    n = len(nums)
    count = 0
    for left in range(n):
        for right in range(left, n):
            part = sorted(nums[left:right + 1])
            if part[(len(part) - 1) // 2] == k:
                count += 1
    return count
`;

const SIMILAR = [
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'count subarrays by a running balance in a map' },
  { number: 525, title: 'Contiguous Array', relation: 'similar_to', pattern: 'balance of +1 and -1 values over a subarray' },
  { number: 1248, title: 'Count Number of Nice Subarrays', relation: 'similar_to', pattern: 'count windows by a running count of a marked kind' },
];

export const template = {
  category: "Counting",
  pattern: "Count subarrays with a balance condition",
  templateName: "balance-count",
  title: "Count subarrays around a pivot value",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
  {
    "name": "Balance",
    "text": "Track +1 and -1 for values above and below k and count zero balances."
  },
  {
    "name": "Median rule",
    "text": "Use the upper median when the statement asks for it."
  },
  {
    "name": "Window",
    "text": "Limit the window to a fixed length."
  }
],
  patterns: [
    { name: 'Check each window', text: 'Compare the middle of the sorted window with k for every subarray.' },
    { name: 'Balance idea', text: 'A window works only when it contains k and the counts of smaller and larger values nearly balance.' },
  ],
};
