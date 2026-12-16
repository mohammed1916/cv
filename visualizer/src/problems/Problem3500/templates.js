// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a layered DP over prefixes: layer i holds the best cost of splitting a prefix into i subarrays.

const SIMILAR = [
  { number: 1043, title: 'Partition Array for Maximum Sum', relation: 'similar_to', pattern: 'DP over prefixes with a block limit' },
  { number: 1478, title: 'Allocate Mailboxes', relation: 'similar_to', pattern: 'layered DP over splits of a sorted array' },
];

const CODE = `def min_split_cost(nums, k):
    n = len(nums)
    prefix = [0] * (n + 1)
    for i, x in enumerate(nums):
        prefix[i + 1] = prefix[i] + x
    INF = float("inf")
    # dp[i][j]: best cost to split the first i items into j subarrays
    dp = [[INF] * (n + 1) for _ in range(n + 1)]
    dp[0][0] = 0
    for j in range(1, n + 1):
        for i in range(j, n + 1):
            for start in range(j - 1, i):
                cost = (prefix[i] + k * j) * (prefix[i] - prefix[start])
                dp[i][j] = min(dp[i][j], dp[start][j - 1] + cost)
    return min(dp[n][j] for j in range(1, n + 1))
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Layered DP over prefixes',
  templateName: 'layered-prefix-split',
  title: 'Cheapest split of an array into subarrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cost term', text: 'Change the per-subarray cost when the penalty differs.' },
    { name: 'Subarray count', text: 'Fix the count when the number of pieces is given.' },
    { name: 'Objective', text: 'Use max instead of min when the goal is the largest total.' },
  ],
  patterns: [
    { name: 'Layer by count', text: 'Each layer adds one subarray to the best of the layer before.' },
    { name: 'Prefix totals', text: 'Prefix sums give each subarray total in constant time.' },
  ],
};
