// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses a sliding window, since the cost of a window only grows as it extends.

const SIMILAR = [
  { number: 713, title: 'Subarray Product Less Than K', relation: 'similar_to', pattern: 'sliding window that shrinks when the total passes the limit' },
];

const CODE = `def count_cheap_subarrays(costs, k):
    total = 0
    window = 0
    left = 0
    for right, c in enumerate(costs):
        window += c
        while left <= right and window > k:
            window -= costs[left]
            left += 1
        total += right - left + 1      # every start inside the window works
    return total
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Count windows under a limit',
  templateName: 'window-under-limit',
  title: 'Count subarrays with cost less than or equal to K',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cost rule', text: 'Change how the window cost is updated to the statement rule.' },
    { name: 'Inequality', text: 'Change the comparison when the limit is strict.' },
  ],
  patterns: [
    { name: 'Monotone cost', text: 'Costs are non-negative, so shrinking the window never raises the cost.' },
    { name: 'Count by right end', text: 'Each right end adds one valid count for every start in the window.' },
  ],
};
